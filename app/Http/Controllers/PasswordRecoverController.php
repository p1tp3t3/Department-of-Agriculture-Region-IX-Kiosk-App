<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PasswordRecoverController extends Controller
{
    public function index() {
        return Inertia::render('admin/password-recovery');
    }
    public function update(Request $request) {
        $email = User::first(['email']);
        $verified = cache($email . '_otp_verified');
        $newPass = $request->new_password;
        $confirmPass = $request->confirm_password;

        if(!$verified) return response()->json(['message' => 'OTP Is Not Verified']);
        if($newPass != $confirmPass) return response()->json(['message' => 'Password is Not Match']);

        User::where('email', $email)->update([
            'password' => $newPass
        ]);
    }
}
