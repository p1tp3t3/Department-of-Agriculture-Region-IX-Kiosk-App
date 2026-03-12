<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Building;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\Floor;
use App\Models\Service;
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
            'floor' => Floor::with(['building', 'facility'])
                            ->where('id', $floorId)
                            ->get()
                            ->map(function($d) {
                                return [ 
                                    'id' => $d->id, 
                                    'name' => $d->name, 
                                    'building' => $d->building_id 
                                ];
                            }),
            'building_floor' => Floor::where('building_id', $buildingId)->get(['id', 'name']),
            'floor_list' => Floor::get()->map(fn($d) => [
                'id' => $d->id, 
                'name' => $d->name, 
                'building' => $d->building_id 
            ]),
            'facility' => self::get_facility($buildingId, $floorId)->map(function ($d) use($buildingId) {
                return [ 
                    'name' => $d->name, 
                    'picture' => $d->picture, 
                    'building' => $d->building->name, 
                    'floor' => $d->floor->name, 
                    'description' => $d->description, 
                    'count' => sizeof($d->employee), 
                    'building_id' => $buildingId, 
                    'floor_id' => $d->floor->id, 
                    'facility_id' => $d->id, 
                ];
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
            $picFileName = "facility_" . uniqid() . '.' . $picture->getClientOriginalExtension();
            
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
                'picture' => $picFileName,
                'description' => $description
            ]);

            DB::commit();
            return response()->json([
                'message' => 'New Facility Has Been Successfully Created',
                'list' => self::get_facility($building, $floor)->map(function ($d) use($building) {
                    return [ 
                        'name' => $d->name, 
                        'picture' => $d->picture, 
                        'building' => $d->building->name, 
                        'floor' => $d->floor->name, 
                        'description' => $d->description, 
                        'count' => sizeof($d->employee), 
                        'building_id' => $building, 
                        'facility_id' => $d->id,
                        'floor_id' => $d->floor->id, 
                    ];
                })]);
        }catch(Exception $x) {
            DB::rollBack();
            File::delete(public_path("images/facility/{$picFileName}"));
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
        DB::beginTransaction();
        try {
            $building = $request->building;
            $floor = $request->floor;
            $description = $request->description;

            $request->validate([
                'building' => 'required|numeric',
                'floor' => 'required|numeric',
                'description' => 'required'
            ]);

            $facility = Facility::where('id', $request->id);
            $picture = $request->has('picture');
            $picFileName = '';
            $data = [
                'building_id' => $building,
                'floor_id' => $floor,
                'description' => $description
            ];
            
            if($picture) {
                global $picFileName;
                $picture = $request->file('picture');
                $oldPicFile = $facility->first()->picture;
                $picFileName = "facility_" . uniqid() . '.' . $picture->getClientOriginalExtension();

                File::delete(public_path("images/facility/$oldPicFile"));
                File::put(public_path("images/facility/$picFileName"), $picture->getContent());
                $data = array_merge($data, ['picture' => $picFileName]);
            }
            $facility->update($data);

            DB::commit();
            return response()->json([
                'message' => 'New Facility Has Been Successfully Created',
                'list' => self::get_facility($building, $floor)->map(function ($d) use($building) {
                    return [ 
                        'name' => $d->name, 
                        'picture' => $d->picture, 
                        'building' => $d->building->name, 
                        'floor' => $d->floor->name, 
                        'description' => $d->description, 
                        'count' => sizeof($d->employee), 
                        'building_id' => $building, 
                        'facility_id' => $d->id,
                        'floor_id' => $d->floor->id, 
                    ];
                })]);
        }catch(Exception $x) {
            global $picFileName;

            DB::rollBack();
            File::delete(public_path("images/facility/{$picFileName}"));
            return response()->json([
                'message' => 'There Was An Error Updating Selected Facility',
                'error' => $x->getMessage()
            ], 500);
        }
    }

    public function destroy(Request $request) {
        $buildingId = Crypt::decrypt($request->building_id);
        $floorId = Crypt::decrypt($request->id);
        $facility = Facility::where('floor_id', $floorId)->get()->toArray();

        
        self::delete_employee_profile($floorId, 'facility.floor');
        self::delete_facility_picture($floorId, 'floor');
        foreach($facility as $f)
            self::delete_services_file($f['id']);
        Floor::where('id', $floorId)->delete();
        return response()->json([
            'message' => 'Selected Floor Deleted Successfully',
            'list' => self::get_building_floor($buildingId),
        ]);
    }

    public function destroy_facility(Request $request) {
        $buildingId = $request->building_id;
        $floorId = $request->floor_id;
        $facilityId = $request->facility_id;
        $facility = Facility::where('id', $facilityId);
        $facilityPic = $facility->first()->picture;

        self::delete_employee_profile($facilityId, 'facility');
        self::delete_services_file($facilityId);
        File::delete(public_path("images/facility/$facilityPic"));
        $facility->delete();
        return response()->json([
            'message' => 'Selected Facility Deleted Successfully',
            'list' => self::get_facility($buildingId, $floorId)->map(function ($d) use($buildingId) {
                return [ 
                    'name' => $d->name, 
                    'picture' => $d->picture, 
                    'building' => $d->building->name, 
                    'floor' => $d->floor->name, 
                    'floor_id' => $d->floor->id, 
                    'description' => $d->description, 
                    'count' => sizeof($d->employee), 
                    'building_id' => $buildingId, 
                    'facility_id' => $d->id 
                ];
            })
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
    private function delete_services_file($id) {
        $services = Service::where('facility_id', $id)->get()->toArray();
        foreach($services as $s)
            File::delete(public_path("services/{$s['pdf_file']}"));
    }

    public function generate_facility_picture() {
        $key = env('PEXELS_API_KEY'); // safer than hardcoding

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
    public function get_building_floor($b_id) {
        return Floor::with(['building', 'facility'])->where('building_id', $b_id)->orderBy('name', 'desc')->get()->map(function($f) {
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
        });
    }
    public function get_floor($f_id) {
        return Floor::with(['building', 'facility'])->where('id', Crypt::decrypt($f_id))->orderBy('name', 'desc')->get()->map(function($f) {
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
        });
    }
}
