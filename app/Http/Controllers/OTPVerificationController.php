<?php

namespace App\Http\Controllers;

use App\Mail\OTPMail;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class OTPVerificationController extends Controller
{
    public function index() {
        $email = User::first(['email'])->email;
        self::send_otp();

        return Inertia::render('admin/otp', [
            'email' => $email
        ]);
    }
    public function verify(Request $request) {
        $email = User::first(['email'])->email;        
        $email = 'peterjustin05@gmail.com';
        $otpPass = Cache::get($email . '_otp_password');

        if(!Hash::check($request->pin, $otpPass))
            return response()->json([
                'message' => 'Your P.I.N Is Not Matched. Please Try Again'
            ], 500);
        Cache::put($email . '_otp_verified', true, 30);
        Cache::forget($email . '_otp_password');
        

        return Inertia::location('/password-recovery');
    }
    
    public function send_otp() {
        $email = User::first(['email'])->email;
        $email = 'peterjustin05@gmail.com';
        $pin = random_int(100000, 999999);

        Cache::put($email . '_otp_password', Hash::make($pin), 60);
        Mail::to($email)
            ->send(new OTPMail($pin));
    }
}
