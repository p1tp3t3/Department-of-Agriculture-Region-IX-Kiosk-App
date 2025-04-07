<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\ComplaintViolation;
use App\Models\User;
use App\Models\Violation;
use Illuminate\Http\Request;

class ViolationController extends Controller
{
    public function store(Request $request) {
        ComplaintViolation::create($request->data);
    }
    public function getStudentViolation($id) {
        return ComplaintViolation::with(['user', 'complaint', 'violation'])
                                 ->where('complaint_id', $id)
                                 ->get();
    }
}
