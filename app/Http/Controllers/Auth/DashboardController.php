<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Building;
use App\Models\Contact;
use App\Models\Employee;
use App\Models\Event;
use App\Models\FAQ;
use App\Models\News;
use App\Models\OrganizationalChart;
use App\Models\Service;
use Inertia\Inertia;
use App\Models\User;

class DashboardController extends Controller
{
    public function index() {
        return Inertia::render('admin/dashboard', [
            'buildings' => Building::count(),
            'employees' => Employee::count(),
            'org_charts' => OrganizationalChart::count(),
            'services' => Service::count(),
            'news' => News::count(),
            'announcements' => Announcement::count(),
            'events' => Event::count(),
            'faqs' => FAQ::count(),
            'contacts' => Contact::count(),
        ]);
    }
}
