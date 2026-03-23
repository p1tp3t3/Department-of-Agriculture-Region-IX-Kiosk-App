<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Building;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\Floor;
use App\Models\Service;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class BuildingController extends Controller
{
    public function index() {
        $buildings = self::get_building();

        return Inertia::render('admin/building', [ 'building_list' => $buildings ]);
    }
    
    public function store(Request $request)
    {
        DB::beginTransaction();

        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'picture' => 'required',
                'floor_list' => 'nullable|array',
                'floor_list.*' => 'required|string|max:255',
            ]);


            // Create building
            $building = Building::create([
                'name' => ucwords($request->name),
                'picture' => 'p'
            ]);
            $buildingFileName = "building_" . uniqid() . '.' . $request->file('picture')->getClientOriginalExtension();

            Building::where('id', $building->id)->update([
                'picture' => $buildingFileName
            ]);
            $request->file('picture')->move(public_path('images/building'), $buildingFileName);


            // Save floors
            if ($request->has('floor_list')) {
                foreach ($request->floor_list as $floor) {

                    Floor::insert([
                        'building_id' => $building->id,
                        'name' => ucwords($floor),
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'New Building Has Been Successfully Created',
                'list' => self::get_building(),
                'building_id' => $building->id
            ], 201);

        } catch (\Throwable $e) {
            DB::rollBack();

            return response()->json([
                'message' => 'There Was An Error In Creating New Building',
                'error' => $e->getMessage()
            ], 400);
        }
    }

    public function update(Request $request) {
        $request->validate([
            'file' => 'required',
            'id' => 'required'
        ]);
        $file = $request->file('file');
        $id = Crypt::decrypt($request->id);
        $fileName = "building_" . uniqid() . "." . $file->getClientOriginalExtension();
        $building = Building::where('id', $id);
        $oldPic = $building->first()->picture;

        File::delete(public_path("images/building/$oldPic"));
        $building->update([ 'picture' => $fileName ]);
        File::put(public_path("images/building/$fileName"), $file->getContent());

        return response()->json([
            'message' => 'Selected Building Picture Has Been Updated Successfully',
            'list' => self::get_building()
        ]);
    }

    public function destroy(Request $request) {
        $buildingId = Crypt::decrypt($request->id);
        $building = Building::where('id', $buildingId);

        self::delete_facility_picture($buildingId, 'building');
        $building->delete();
        return response()->json([
            'message' => 'Selected Building Deleted Successfully',
            'list' => self::get_building()
        ]);
    }

    private function delete_facility_picture($id, $relation) {
        $facility = Facility::with($relation)
                             ->whereHas($relation, function($q) use($id) {
                                $q->where('id', $id);
                             })->get()->map(function($d) {
                                return [ 'picture' => $d->picture, 'id' => $d->id, 'location' => $d->location ];
                            });

        foreach($facility as $p) {
            $location = $p['location'];
            $location = !is_null($location) ? json_decode($location, true) : null;

            self::delete_services_file($p['id']);
            self::delete_employee_profile($p['id'], 'facility');
            File::delete(public_path("images/facility/{$p['picture']}"));
            if(!is_null($location)) {
                foreach($location as $l)
                    File::delete(public_path("images/facility-location/$l"));
            }
        }

    }
    private function delete_employee_profile($id, $relation) {
        $employees = Employee::with($relation)
                             ->whereHas($relation, function($q) use($id) {
                                $q->where('id', $id);
                             })->get()->map(function($d) {
                                return [ 'profile_picture' => $d->profile_picture ];
                            });

        foreach($employees as $p)
            File::delete(public_path("images/profile-pic/{$p['profile_picture']}"));
    }
    private function delete_services_file($id) {
        $services = Service::where('facility_id', $id)->get()->toArray();
        foreach($services as $s)
            File::delete(public_path("services/{$s['pdf_file']}"));
    }
    public function get_building() {
        return Building::with('floor')->get()->map(function($d) {
            return [
                'id' => Crypt::encrypt($d->id),
                'name' => $d->name,
                'picture' => $d->picture,
                'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
                'floor' => $d->floor->sortByDesc('name')->values()->map(function($f) {
                    return [
                        'id' => Crypt::encrypt($f->id),
                        'name' => $f->name,
                        'count' => Facility::where('floor_id', $f->id)->count()
                    ];
                })
            ];
        });
    }
}
