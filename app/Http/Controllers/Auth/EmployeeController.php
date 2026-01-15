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
use Inertia\Inertia;

class EmployeeController extends Controller
{
    public function index() {
        $employees = Employee::with(['position', 'department'])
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
        $positions = Position::orderBy('name', 'asc')
                             ->get()
                             ->map(function ($d) {
                                   return [
                                      'id' => $d->id,
                                      'name' => $d->name
                                   ];
                                });
        $departments = Facility::where('is_department', 1)
                               ->get()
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
            return response()->json('New Employee Has Been Created Successfully');
        }catch(Exception $x) {
            DB::rollBack();
            File::delete($pictureFilePath);
            return response()->json('There Was An Error While Creating New Employee', 400);
        }
    }

    public function update(Request $request) {

    }

    public function destroy(Request $request) {

    }
}
