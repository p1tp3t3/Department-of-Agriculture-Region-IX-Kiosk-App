<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    public $table = 'appointment',
           $fillable = ['user_id', 'date_time_appoint', 'description', 'canceled_at'],
           $timestamps = false;
           
    protected $casts = [
        'date_to_appoint' => 'datetime',
    ];

    public function appointmentRequest() {
        return $this->hasMany(AppointmentRequest::class, 'appointment_id', 'id');
    }
    public function user() {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }
}
