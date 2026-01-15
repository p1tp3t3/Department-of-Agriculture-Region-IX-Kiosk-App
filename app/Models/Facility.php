<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Facility extends Model
{
    public $table = 'facility',
           $fillable = ['name', 'building_id', 'floor_id', 'picture', 'description', 'is_department'];

    public function building() {
        return $this->belongsTo(Building::class, 'building_id', 'id');
    }
    public function floor() {
        return $this->belongsTo(Floor::class, 'floor_id', 'id');
    }
    public function employee() {
        return $this->hasMany(Employee::class, 'facility_id', 'id');
    }
}
