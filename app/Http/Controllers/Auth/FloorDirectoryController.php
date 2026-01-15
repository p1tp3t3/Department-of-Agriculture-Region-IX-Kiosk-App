<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Building;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\Floor;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class FloorDirectoryController extends Controller
{
    public function index($b_id, $f_id) {
        $buildingId = Crypt::decrypt($b_id);
        $floorId = Crypt::decrypt($f_id);
        $buildingName = Building::where('id', $buildingId)->first(['name'])->name;
        $floorName = Floor::where('id', $floorId)->first(['name'])->name;

        return Inertia::render('admin/floor-directory', [
            'title' => "$buildingName Floor Directory ($floorName)",
            'building_id' => $buildingId,
            'floor_id'  => $floorId,
            'building' => self::get_building()->map(function($d) {
                return [ 'id' => $d->id, 'name' => $d->name ];
            }),
            'floor' => self::get_floor()->map(function($d) {
                return [ 'id' => $d->id, 'name' => $d->name, 'building' => $d->building_id ];
            }),
            'building_floor' => Floor::where('building_id', $buildingId)->get(['id', 'name']),
            'facility' => self::get_facility($buildingId, $floorId)->map(function ($d) {
                return [ 'name' => $d->name, 'building' => $d->building->name, 'floor' => $d->floor->name, 'description' => $d->description, 'count' => sizeof($d->employee) ];
            })
        ]);
    }
    public function store_facility(Request $request) {
        DB::beginTransaction();
        try {
            $name = ucwords($request->name);
            $building = $request->building_id;
            $floor = $request->floor_id;
            $department = $request->boolean('is_department') ? 1 : 0;
            $picture = $request->file('picture');
            $picFileName = $picture->getClientOriginalName();
            $description = $request->description;

            $request->validate([
                'name' => 'required',
                'building_id' => 'required|numeric',
                'floor_id' => 'required|numeric',
                'picture' => 'required',
            ]);

            File::put(public_path("images/facility/{$picFileName}"), $picture->getContent());
            Facility::create([
                'name' => $name,
                'building_id' => $building,
                'floor_id' => $floor,
                'is_department' => $department,
                'picture' => $picture->getClientOriginalName(),
                'description' => $description
            ]);

            DB::commit();
            return response()->json('New Facility Has Been Successfully Created');
        }catch(Exception $x) {
            DB::rollBack();
            File::delete(public_path("images/facility/{$picFileName}"));
            return response()->json('There Was An Error In Creating New Facility', 400);
        }
    }
    public function store(Request $request) {
        DB::beginTransaction();
        try {
            $name = ucwords($request->name);
            $buildingId = $request->building_id;
            $floorPlan = $request->file('floor_plan');

            // Create floor first
            $floor = Floor::create([
                'name' => $name,
                'building_id' => $buildingId,
                'floor_plan' => null,
            ]);

            // Handle file upload (if exists)
            if ($floorPlan) {
                $extension = $floorPlan->getClientOriginalExtension();
                $fileName = "floor-{$buildingId}-{$floor->id}.{$extension}";
                $path = public_path("images/floor");

                // Ensure directory exists
                if (!File::exists($path)) {
                    File::makeDirectory($path, 0755, true);
                }

                $floorPlan->move($path, $fileName);

                // Update floor with file name
                $floor->update([
                    'floor_plan' => $fileName,
                ]);
            }
            DB::commit();
            return response()->json('New Facility Has Been Successfully Created');
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json('There Was An Error In Creating New Facility', 400);
        }
    }

    public function update_facility(Request $request) {

    }
    public function update(Request $request) {

    }

    public function destroy_facility(Request $request) {
        $facility = Facility::where('id', $request->id);

        self::delete_employee_profile($request->id, 'facility');
        File::delete(public_path("images/facility/{$facility->first()->picture}"));
        $facility->delete();
        return response()->json('Selected Facility Deleted Successfully');
    }
    public function destroy(Request $request) {

    }

    
    private function delete_facility_picture($id, $relation) {
        $facility = Facility::with($relation)
                             ->whereHas($relation, function($q) use($id) {
                                $q->where('id', $id);
                             })->get()->map(function($d) {
                                return [ 'picture' => $d->picture ];
                            });

        foreach($facility as $p)
            File::delete(public_path("images/facility/{$p['picture']}"));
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


    public function get_building() {
        return Building::get();
    }
    public function get_floor() {
        return Floor::latest('id')->get();
    }
    public function get_facility($b_id, $f_id) {
        return Facility::with(['building', 'floor', 'employee'])
                       ->whereHas('building', function($q) use($b_id) {
                            $q->where('id', $b_id);
                       })
                       ->whereHas('floor', function($q) use($f_id) {
                            $q->where('id', $f_id);
                       })
                       ->latest('created_at')->get();
    }
    public function get_department() {
        return Facility::where('is_department', 1)->latest('created_at')->get();
    }
}
