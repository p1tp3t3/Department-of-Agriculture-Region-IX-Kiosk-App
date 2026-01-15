<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index() {
        return Inertia::render('admin/event', []);
    }

    public function store(Request $request) { }

    public function update(Request $request) { }

    public function destroy(Request $request) { }

}
