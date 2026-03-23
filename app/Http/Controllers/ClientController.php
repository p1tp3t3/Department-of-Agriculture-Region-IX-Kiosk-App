<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\Building;
use App\Models\Contact;
use App\Models\Employee;
use App\Models\Event;
use App\Models\Facility;
use App\Models\FAQ;
use App\Models\Floor;
use App\Models\News;
use App\Models\OrganizationalChart;
use App\Models\OrganizationInfo;
use App\Models\Service;
use Carbon\Carbon;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index() {
        return Inertia::render('client/home');
    }
    public function dashboard_index() {
        $buildings = Building::with('floor.facility')->get()->map(function($d) {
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
        $orgInfo = OrganizationInfo::first();
        $services = Service::with('facility')
                            ->where(DB::raw("DATE_FORMAT(created_at, '%Y-%m-%d')"), DB::raw("DATE_FORMAT(NOW(), '%Y-%m-%d')"))
                            ->latest('created_at')
                            ->get()
                            ->map(fn($d) => [
                                'id' => $d->id,
                                'name' => $d->name,
                                'department' => $d->facility->name,
                                'description' => $d->description,
                                'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
                            ]);
        $info = [
            'vision' => null,
            'mission' => null,
            'mandate' => null,
        ];

        return Inertia::render('client/dashboard', [
            'building_list' => $buildings,
            'org_info' => $orgInfo,
            'latest_service_list' => $services,
            'info' => $info
        ]);
    }

    public function basic_info_index() {
        $orgInfo = OrganizationInfo::first();

        return Inertia::render('client/basic-info', [
            'org_info' => $orgInfo
        ]);
    }
    public function building_index() { 
        $buildings = Building::with('floor.facility')->get()->map(function($d) {
            return [
                'id' => Crypt::encrypt($d->id),
                'name' => $d->name,
                'picture' => $d->picture,
                'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
                'floor_count' => Floor::where('building_id', $d->id)->count(),
                'floor' => $d->floor->sortByDesc('name')->values()->map(function($f) {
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
        return Inertia::render('client/building', [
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


        return Inertia::render('client/floor-directory', [
            'building' => $building[0],
        ]);
    }
    public function facility_index($b_id, $f_id) {
        $buildingId = Crypt::decrypt($b_id);
        $facilityId = Crypt::decrypt($f_id);
        $facility = Facility::with('employee.position', 'building', 'floor', 'service', 'employee.facility')->where('id', $facilityId)->get()->map(function($d) {
            return [
                'name' => $d->name,
                'building_name' => $d->building->name,
                'floor_name' => $d->floor->name,
                'picture' => $d->picture,
                'description' => $d->description,
                'employees' => $d->employee->map(function ($e) {
                    return [
                        'id_number' => $e->id_number,
                        'first_name' => $e->first_name,
                        'middle_name' => $e->middle_name,
                        'last_name' => $e->last_name,
                        'profile_picture' => $e->profile_picture,
                        'position' => $e->position->name,
                        'position_id' => $e->position->id,
                        'department' => $e->facility->name,
                        'department_id' => $e->facility->id,
                    ];     
                }),
                'services' => $d->service->map(fn($f) => [
                    'id' => $f->id,
                    'name' => $f->name,
                    'description' => $f->description,
                    'created_at' => Carbon::parse($f->created_at)->format('M d, Y (h:i A)'),
                ]),
                'location' => $d->location
            ];
        });

        return Inertia::render('client/facility', [
            'facility' => $facility[0],
        ]);
    }
    public function service_index() {
        $departments = Facility::all(['id', 'name']);
        $services = Service::with('facility')->get()->map(fn($d) => [
            'id' => $d->id,
            'name' => $d->name,
            'department_id' => $d->facility->id,
            'department' => $d->facility->name,
            'description' => $d->description,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
        ]);
        return Inertia::render('client/service', [
            'department_list' => $departments,
            'service_list' => $services
        ]);
    }
    public function organizational_chart_index() {
        $orgCharts = OrganizationalChart::latest('created_at')->get();

        return Inertia::render('client/organizational-chart', [
            'org_chart_list' => $orgCharts
        ]);
    }
    public function employees_index() {
        $employees = Employee::with(['position', 'facility'])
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
                                     'department' => $d->facility->name,
                                     'department_id' => $d->facility->id,
                                 ];     
                             });
        $departments = Facility::get()
                               ->map(function ($d) {
                                    return [
                                        'id' => $d->id,
                                        'name' => $d->name
                                    ];
                               });
        return Inertia::render('client/employees', [
            'employee_list' => $employees,
            'department_list' => $departments
        ]);
    }
    public function news_announcement_index() {
        $news = News::latest('created_at')->get()->map(fn($d) => [
            'id' => $d->id,
            'title' => $d->title,
            'picture' => $d->picture,
            'short_description' => $d->short_description,
            'url' => $d->url,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
        ]);
        $announcements = Announcement::latest('created_at')->get()->map(fn($d) => [
            'title' => $d->title,
            'description' => $d->description,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
        ]);

        return Inertia::render('client/news-announcement', [
            'news_list' => $news,
            'announcement_list' => $announcements,
        ]);
    }
    public function event_index() {
        $events = Event::where('date_time_start', '>=', now())
                       ->orderBy('date_time_start', 'asc')
                       ->get()->map(function ($d, $i) {
            return [
                'title'       => $d->title,
                'date_start'  => Carbon::parse($d->date_time_start)->format('M d, Y'),
                'time_start'  => Carbon::parse($d->date_time_start)->format('h:i A'),
                'date_end'    => Carbon::parse($d->date_time_end)->format('M d, Y'),
                'time_end'    => Carbon::parse($d->date_time_end)->format('h:i A'),
                'content'     => $d->content,
                'latest'      => $i === 0, // true only for the first (newest) event
            ];
        });


        return Inertia::render('client/event', [
            'event_list' => $events
        ]);
    }
    public function faq_index() {
        return Inertia::render('client/faq', [
            'faq_list' => FAQ::get_faq()
        ]);
    }
    
    public function survey_index() {
        $link = OrganizationInfo::find(1)->first()->client_satisfaction_link;

        return Inertia::render('client/survey', [
            'link' => $link
        ]);
    }

    public function contact_index() {
        $contacts = Contact::get();

        return Inertia::render('client/contact', [
            'contact_list' => $contacts
        ]);
    }
}
