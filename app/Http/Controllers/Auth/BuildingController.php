<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Building;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\Floor;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class BuildingController extends Controller
{
    public function index() {
        $buildings = Building::with('floor')->latest('created_at')->get()->map(function($d) {
            return [
                'id' => Crypt::encrypt($d->id),
                'name' => $d->name,
                'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
                'floor' => $d->floor->map(function($f) {
                    return [
                        'id' => Crypt::encrypt($f->id),
                        'name' => $f->name,
                        'floor_plan' => $f->floor_plan,
                        'count' => Facility::where('floor_id', $f->id)->count()
                    ];
                })
            ];
        });


        return Inertia::render('admin/building', [ 'building_list' => $buildings ]);
    }
    
    public function store(Request $request)
    {
        DB::beginTransaction();

        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'floor_list' => 'nullable|array',
                'floor_list.*.name' => 'required|string|max:255',
                'floor_list.*.file' => 'required|file|max:10240',
            ]);

            // Create building
            $building = Building::create([
                'name' => ucwords($request->name),
            ]);

            // Save floors
            if ($request->has('floor_list')) {
                $i = 1;
                foreach ($request->floor_list as $floor) {
                    $fileName = 'floor-plan-' . $building->id . '-' . $i .'.'. $floor['file']->getClientOriginalExtension();

                    $floor['file']->move(
                        public_path("images/floor-plan"),
                        $fileName 
                    );

                    Floor::insert([
                        'building_id' => $building->id,
                        'name' => ucwords($floor['name']),
                        'floor_plan' => $fileName, // nullable
                    ]);
                    $i++;
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'New Building Has Been Successfully Created',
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

    }

    public function destroy(Request $request) {
        $building = Building::where('id', $request->id);

        self::delete_facility_picture($request->id, 'building');
        self::delete_employee_profile($request->id, 'building');
        $building->delete();
        return response()->json('Selected Building Deleted Successfully');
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
}
