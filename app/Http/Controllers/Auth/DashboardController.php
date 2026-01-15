<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\User;

class DashboardController extends Controller
{
    public function index() {
        return Inertia::render('admin/dashboard', []);
    }
}
