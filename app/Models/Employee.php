<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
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
    public function department() {
        return $this->hasOne(Facility::class, 'id', 'facility_id');
    }
}
