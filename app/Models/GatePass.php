<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GatePass extends Model
{
    public $table = 'gate_pass',
           $fillable = ['user_id', 'confirmed', 'qrcode_source_code', 'date_time_expiration'],
           $timestamps = false;
    
    public function user() {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }
    public function gatepassReason() {
        return $this->hasMany(GatePassReason::class, 'gatepass_id', 'id');
    }
}
