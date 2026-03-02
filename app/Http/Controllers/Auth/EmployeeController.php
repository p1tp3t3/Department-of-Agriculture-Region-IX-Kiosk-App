<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\Position;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class EmployeeController extends Controller
{
    public function index() {
        $employees = self::get_employees();
        $positions = Position::orderBy('name', 'asc')
                             ->get()
                             ->map(function ($d) {
                                   return [
                                      'id' => $d->id,
                                      'name' => $d->name
                                   ];
                                });
        $departments = Facility::get()
                               ->map(function ($d) {
                                    return [
                                        'id' => $d->id,
                                        'name' => $d->name
                                    ];
                               });


        return Inertia::render('admin/employee', [ 
            'employee_list' => $employees, 
            'position_list' => $positions, 
            'department_list' => $departments 
        ]);
    }

    public function store(Request $request) {
        DB::beginTransaction();
        try {
            $profilePictureFolder = public_path('images/profile-pic');
            $picture = $request->file('profile_picture');
            $pictureName = 'profile_' . uniqid() . '.jpg';
            $pictureFilePath = "$profilePictureFolder/$pictureName";
            $data = [
                'id_number' => $request->id_number,
                'first_name' => $request->first_name,
                'middle_name' => $request->middle_name,
                'last_name' => $request->last_name,
                'profile_picture' => $pictureName,
                'position_id' => $request->position,
                'facility_id' => $request->department
            ];

            File::put($pictureFilePath, $picture->getContent());
            Employee::create($data);
            DB::commit();
            return response()->json([
                'message' => 'New Employee Has Been Created Successfully',
                'list' => self::get_employees()
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            File::delete($pictureFilePath);
            return response()->json('There Was An Error While Creating New Employee', 400);
        }
    }

    public function update(Request $request) {

    }

    public function destroy(Request $request) {
        $employee = Employee::where('id_number', $request->id);
        File::delete(public_path("images/profile-pic/{$employee->first()->profile_picture}"));
        $employee->delete();

        return response()->json([
            'message' => 'Selected Employee Has Been Deleted Successfully',
            'list' => self::get_employees()
        ]);
    }
    public function generate_profile_picture($sex) {
        $key = 'tXInTzEb1j3w0U1sEosQn6vWS7wfFmW53IihHaZ2jL2GkNYpKDKRZqKf'; // safer than hardcoding

        $api = Http::withoutVerifying()
            ->withHeaders(['Authorization' => $key])
            ->get('https://api.pexels.com/v1/search', [
                'query' => "{$sex} cool profile picture",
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

        $folderPath = public_path('images/profile-pic');
        if (!File::exists($folderPath)) {
            File::makeDirectory($folderPath, 0755, true);
        }

        $fileName = 'profile_' . uniqid() . '.jpg';
        $fullPath = $folderPath . DIRECTORY_SEPARATOR . $fileName;

        // ✅ Correct usage: sink() BEFORE get()
        Http::withoutVerifying()
            ->sink($fullPath)
            ->get($imageUrl)
            ->throw();

        return $fileName;
    }
    public function get_employees() {
        return Employee::with(['position', 'department'])
                             ->latest('created_at')
                             ->get()
                             ->map(function ($d) {
                                 return [
                                     'id_number' => $d->id_number,
                                     'first_name' => $d->first_name,
                                     'middle_name' => $d->middle_name,
                                     'last_name' => $d->last_name,
                                     'profile_picture' => $d->profile_picture,
                                     'position' => $d->position->name,
                                     'position_id' => $d->position->id,
                                     'department' => $d->department->name,
                                     'department_id' => $d->department->id,
                                 ];     
                             });
    }
}
