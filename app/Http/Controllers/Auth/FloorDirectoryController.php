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
use Illuminate\Support\Facades\Http;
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
            'floor' => Floor::with(['building', 'facility'])->where('id', $floorId)->get()->map(function($d) {
                return [ 'id' => $d->id, 'name' => $d->name, 'building' => $d->building_id ];
            }),
            'building_floor' => Floor::where('building_id', $buildingId)->get(['id', 'name']),
            'facility' => self::get_facility($buildingId, $floorId)->map(function ($d) {
                return [ 'name' => $d->name, 'picture' => $d->picture, 'building' => $d->building->name, 'floor' => $d->floor->name, 'description' => $d->description, 'count' => sizeof($d->employee) ];
            })
        ]);
    }

    public function store(Request $request) {
        DB::beginTransaction();
        try {
            $name = ucwords($request->name);
            $buildingId = Crypt::decrypt($request->building_id);

            // Create floor first
            Floor::insert([
                'name' => $name,
                'building_id' => $buildingId,
            ]);
            DB::commit();
            return response()->json([
                'message' =>'New Floor Has Been Successfully Created',
                'list' => self::get_floor($buildingId)
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json([
                'message' => 'There Was An Error In Creating New Floor',
                'error' => $x->getMessage()
            ], 400);
        }
    }

    public function store_facility(Request $request) {
        DB::beginTransaction();
        try {
            $name = ucwords($request->name);
            $building = $request->building_id;
            $floor = $request->floor_id;

            $picture = $request->file('picture');
            $orgChartPicture = $request->file('org_chart_picture');
            $picFileName = "facility_" . uniqid() . '.' . $picture->getClientOriginalExtension();
            $orgChartPicFileName = "org_chart_facility_" . uniqid() . '.' . $orgChartPicture->getClientOriginalExtension();
            
            $description = $request->description;

            $request->validate([
                'name' => 'required',
                'building_id' => 'required|numeric',
                'floor_id' => 'required|numeric',
                'picture' => 'required',
                'org_chart_picture' => 'required',
            ]);

            File::put(public_path("images/facility/{$picFileName}"), $picture->getContent());
            File::put(public_path("images/org-chart/{$orgChartPicFileName}"), $orgChartPicture->getContent());
            Facility::create([
                'name' => $name,
                'building_id' => $building,
                'floor_id' => $floor,
                'picture' => $picFileName,
                'org_chart_picture' => $orgChartPicFileName,
                'description' => $description
            ]);

            DB::commit();
            return response()->json('New Facility Has Been Successfully Created');
        }catch(Exception $x) {
            DB::rollBack();
            File::delete(public_path("images/facility/{$picFileName}"));
            File::delete(public_path("images/org-chart/{$orgChartPicFileName}"));
            return response()->json('There Was An Error In Creating New Facility', 400);
        }
    }

    public function update(Request $request) {
        DB::beginTransaction();
        try {
            $name = ucwords($request->name);

            // Create floor first
            Floor::where('id', Crypt::decrypt($request->id))->update([
                'name' => $name,
            ]);
            DB::commit();
            return response()->json('Selected Floor Has Been Successfully Updated');
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json('There Was An Error In Updating Selected Facility', 400);
        }
    }

    public function update_facility(Request $request) {

    }

    public function destroy(Request $request) {
        $buildingId = Crypt::decrypt($request->building_id);
        $floorId = Crypt::decrypt($request->id);

        self::delete_employee_profile($floorId, 'department.floor');
        self::delete_facility_picture($floorId, 'floor');
        Floor::where('id', $floorId)->delete();
        return response()->json([
            'message' => 'Selected Floor Deleted Successfully',
            'list' => self::get_floor($buildingId)
        ]);
    }

    public function destroy_facility(Request $request) {
        $facility = Facility::where('id', $request->id);

        self::delete_employee_profile($request->id, 'facility');
        File::delete(public_path("images/facility/{$facility->first()->picture}"));
        $facility->delete();
        return response()->json([
            'message' => 'Selected Facility Deleted Successfully',
            'list' => []
        ]);
    }
    
    private function delete_facility_picture($id, $relation) {
        $facility = Facility::with($relation)
                             ->whereHas($relation, function($q) use($id) {
                                $q->where('id', $id);
                             })->get(['picture'])
                            ->toArray();

        foreach($facility as $p)
            File::delete(public_path("images/facility/{$p['picture']}"));
    }

    private function delete_employee_profile($id, $relation) {
        $employees = Employee::with($relation)
                             ->whereHas($relation, function($q) use($id) {
                                $q->where('id', $id);
                             })->get(['profile_picture'])
                             ->toArray();

        foreach($employees as $p)
            File::delete(public_path("images/profile-pic/{$p['profile_picture']}"));
    }

    public function generate_facility_picture() {
        $key = 'tXInTzEb1j3w0U1sEosQn6vWS7wfFmW53IihHaZ2jL2GkNYpKDKRZqKf'; // safer than hardcoding

        $api = Http::withoutVerifying()
            ->withHeaders(['Authorization' => $key])
            ->get('https://api.pexels.com/v1/search', [
                'query' => "picture of a company's department",
                'per_page' => 15,
                'page' => 1
            ])
            ->throw()
            ->json();

        $photo = $api['photos'][random_int(0, 14)] ?? null;

        if (!$photo) {
            return response()->json(['message' => 'No photo found'], 404);
        }

        $imageUrl = $photo['src']['original'];

        $folderPath = public_path('images/facility');
        if (!File::exists($folderPath)) {
            File::makeDirectory($folderPath, 0755, true);
        }

        $fileName = 'facility_' . uniqid() . '.jpg';
        $fullPath = $folderPath . DIRECTORY_SEPARATOR . $fileName;

        // ✅ Correct usage: sink() BEFORE get()
        Http::withoutVerifying()
            ->sink($fullPath)
            ->get($imageUrl)
            ->throw();

        return $fileName;
    }
    public function get_building() {
        return Building::get();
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
        return Facility::latest('created_at')->get();
    }
    public function get_floor($f_id) {
        return Floor::with(['building', 'facility'])->where('id', Crypt::decrypt($f_id))->get()->map(function($f) {
            return [
                'id' => Crypt::encrypt($f->id),
                'name' => $f->name,
                'count' => Facility::where('floor_id', $f->id)->count(),
                'building' => $f->building,
                'facility' => $f->facility->map(function($e) {
                    return [
                        'id' => Crypt::encrypt($e->id),
                        'name' => $e->name
                    ];
                })
            ];
        })[0];
    }
}
