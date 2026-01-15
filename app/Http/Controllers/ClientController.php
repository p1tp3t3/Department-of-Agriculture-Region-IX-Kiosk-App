<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index() {
        return Inertia::render('client/home', []);
    }
    public function news_index() { 
        return Inertia::render('client/news', []);
    }
    public function department_index() {
        return Inertia::render('client/department', []);
    }
    public function services_index() {
        return Inertia::render('client/service', []);
    }
    public function faq_index() {
        return Inertia::render('client/faq', []);
    }
    public function about_index() {
        return Inertia::render('client/about', []);
    }
}
