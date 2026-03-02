<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Employee extends Model
{
    /** @use HasFactory<\Database\Factories\EmployeeFactory> */
    use HasFactory;

    public $table = 'employee',
           $fillable = [
                'id_number', 
                'first_name', 
                'middle_name', 
                'last_name', 
                'profile_picture', 
                'position_id',
                'facility_id'
           ];

    public function position() {
        return $this->hasOne(Position::class, 'id', 'position_id');
    }
    public function floor() {
        return $this->belongsTo(Floor::class, 'floor_id', 'id');
    }
    public function department() {
        return $this->hasOne(Facility::class, 'id', 'facility_id');
    }
}
