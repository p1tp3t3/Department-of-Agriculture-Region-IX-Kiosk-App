<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Referral extends Model
{
    public $table = 'referral',
           $fillable = ['faculty_id', 'referred_student_id', 'reason_description'],
           $timestamps = false;

    public function user() {
        return $this->belongsTo(User::class, 'faculty_id', 'user_id');
    }
    public function referredStudent() {
        return $this->belongsTo(User::class, 'student_id', 'user_id');
    }
}
