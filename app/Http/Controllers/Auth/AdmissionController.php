<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\AdmisionReason;
use App\Models\Admission;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdmissionController extends Controller
{
    public function index() {
        $isPrefect = self::isPrefect() ? 'prefect' : 'student';
        $props = [
            'user' => auth()->user()
        ];
        if(self::isPrefect()) {
            $props = array_merge($props, [
                'admission_request_list' => Admission::with('user') 
                                                     ->where('confirmed', NULL)
                                                     ->get()
            ]);
        } 

        return Inertia::render("$isPrefect/admission", $props);
    }
    public function store(Request $request) {
        $reason = $request->admission_reason;
        $admissionField = [
            'student_id' => $request->student_id,
            'confirmed' => NULL
        ];
        array_push($reason, $request->other_reason);
        $lastIndex = Admission::insertGetId($admissionField);
        if(isset($reason)) {
            foreach($reason as $r) {
                AdmisionReason::create([
                    'admission_id' => $lastIndex,
                    'reason' => $r
                ]);
            }
        }
    }
    public function confirmAdmission($id) {
        Admission::where('id', $id)->update([
            'confirmed' => TRUE
        ]);
        return response()->json([
            'admission_request_list' => self::getAllAdmissionRequest()
                                            ->toArray(),
            'admission_list' => self::getAllAdmission()
                                    ->toArray()
        ]);
    }
    public function getAllAdmissionRequest() {
        return Admission::with(['user', 'admissionReason'])
                        ->where('confirmed', NULL)
                        ->latest('created_at')
                        ->get();
    }
    public function getAllAdmission() {
        return Admission::with(['user', 'admissionReason'])
                        ->latest('created_at')
                        ->get();
    }
    public function get($id) {
        return Admission::with(['user' => function($q) {
            $q->with(['student' => function($p) {
                $p->with('program');
            }]);
        }, 'admissionReason'])
                        ->where('id', $id)
                        ->first();
    }
    public function rejectAdmission($id) {
        Admission::where('id', $id)
                 ->delete();
    }
    private function isPrefect() {
        return auth()->user()->user_type == 'prefect';
    }
}
