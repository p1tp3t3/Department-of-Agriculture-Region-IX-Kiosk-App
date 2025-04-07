<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReferralController extends Controller
{
    public function index() {
        $isPrefect = self::isPrefect() ? 'prefect' : 'other';
        $props = [
            'user' => auth()->user(),
            'students' => User::with(['student' => function($q) {
                                $q->with('program')
                                ->get();
                            }])
                            ->where('user_type', 'student')
                            ->where('user_id', '!=', auth()->user()->user_id)
                            ->get(),
            'referral' => self::getAllReferral()
        ];
        
        return Inertia::render("$isPrefect/referral", $props);
    }
    public function store(Request $request) {
        $field = [
            'faculty_id' => $request->referrer_id,
            'referred_student_id' => $request->referred_student_id,
            'reason_description' => $request->referral_reason
        ];
        Referral::create($field);
    }
    public function getAllReferral() {
        return Referral::with('user')
                       ->latest('created_at')
                       ->get();
    }
    public function get($id) {
        return User::with('referral')
                   ->where('id', $id)
                   ->first();
    }
    private function isPrefect() {
        return auth()->user()->user_type == 'prefect';
    }
}
