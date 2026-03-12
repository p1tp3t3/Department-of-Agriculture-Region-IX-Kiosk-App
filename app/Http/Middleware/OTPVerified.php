<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class OTPVerified
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $email = User::first(['email'])->email;
        $email = 'peterjustin05@gmail.com';
        $verified = cache($email . '_otp_verified');

        if(!$verified) return Inertia::location('/login');
        return $next($request);
    }
}
