<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NewsAnnouncementsController extends Controller
{
    public function index() {
        return Inertia::render('admin/news-announcements', []);
    }

    public function store_news(Request $request) { }

    public function update_news(Request $request) { }

    public function destroy_news(Request $request) { }

    public function store_announcements(Request $request) { }

    public function update_announcements(Request $request) { }

    public function destroy_announcements(Request $request) { }
}
