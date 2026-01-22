<?php

namespace App\Http\Controllers;

use App\Models\Building;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\FAQ;
use App\Models\Floor;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index() {
        return Inertia::render('client/home', []);
    }
    public function service_index($type) {

        return Inertia::render('client/service/' . $type, [
            'type' => $type,
            'faq_list' => ($type == 'faq' ? FAQ::get_faq() : null)
        ]);
    }
    public function basic_info_index() {
        return Inertia::render('client/overview/basic-info', []);
    }
    public function building_index() { 
        $buildings = Building::with('floor.facility')->latest('created_at')->get()->map(function($d) {
            return [
                'id' => Crypt::encrypt($d->id),
                'name' => $d->name,
                'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
                'floor_count' => Floor::where('building_id', $d->id)->count(),
                'floor' => $d->floor->map(function($f) {
                    return [
                        'id' => Crypt::encrypt($f->id),
                        'name' => $f->name,
                        'floor_plan' => $f->floor_plan,
                        'count' => Facility::where('floor_id', $f->id)->count(),
                        'facility' => $f->facility->map(function($g) {
                            return [
                                'id' => Crypt::encrypt($g->id),
                                'name' => $g->name
                            ];
                        })
                    ];
                })
            ];
        });
        return Inertia::render('client/overview/building', [
            'building_list' => $buildings
        ]);
    }
    public function floor_directory_index($b_id) {
        $buildingId = Crypt::decrypt($b_id);
        $building = Building::with('floor')->where('id', $buildingId)->get()->map(function($d) {
            return [
                'id' => $d->id,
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


        return Inertia::render('client/overview/floor-directory', [
            'building' => $building[0],
        ]);
    }
    public function facility_index($b_id, $f_id) {
        $buildingId = Crypt::decrypt($b_id);
        $facilityId = Crypt::decrypt($f_id);
        $facility = Facility::with('employee.position', 'employee.department')->where('id', $facilityId)->get()->map(function($d) {
            return [
                'name' => $d->name,
                'employees' => $d->employee->map(function ($e) {
                    return [
                        'id_number' => $e->id_number,
                        'first_name' => $e->first_name,
                        'middle_name' => $e->middle_name,
                        'last_name' => $e->last_name,
                        'profile_picture' => $e->profile_picture,
                        'position' => $e->position->name,
                        'position_id' => $e->position->id,
                        'department' => $e->department->name,
                        'department_id' => $e->department->id,
                    ];     
                })
            ];
        });

        return Inertia::render('client/overview/facility', [
            'facility' => $facility[0]
        ]);
    }
    public function external_service_index() {
        return Inertia::render('client/overview/external-service', []);
    }
    public function organizational_chart_index() {
        return Inertia::render('client/overview/organizational-chart', []);
    }
    public function employees_index() {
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
        $departments = Facility::where('is_department', 1)
                               ->get()
                               ->map(function ($d) {
                                    return [
                                        'id' => $d->id,
                                        'name' => $d->name
                                    ];
                               });
        return Inertia::render('client/overview/employees', [
            'employee_list' => $employees,
            'department_list' => $departments
        ]);
    }
    public function news_announcement_index() {
        return Inertia::render('client/overview/news-announcement', []);
    }
    public function event_index() {
        return Inertia::render('client/overview/event', []);
    }
    public function faq_index() {
        return Inertia::render('client/overview/faq', [
            'faq_list' => FAQ::get_faq()
        ]);
    }
    public function contact_index() {
        return Inertia::render('client/overview/contact', []);
    }
}
