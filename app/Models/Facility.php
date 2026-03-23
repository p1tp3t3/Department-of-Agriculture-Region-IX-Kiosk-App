<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Facility extends Model
{
    /** @use HasFactory<\Database\Factories\FacilityFactory> */
    use HasFactory;

    public $table = 'facility',
           $fillable = ['name', 'building_id', 'floor_id', 'picture', 'description', 'location'];

    public function building() {
        return $this->belongsTo(Building::class, 'building_id', 'id');
    }
    public function floor() {
        return $this->belongsTo(Floor::class, 'floor_id', 'id');
    }
    public function employee() {
        return $this->hasMany(Employee::class, 'facility_id', 'id');
    }
    public function service() {
        return $this->hasMany(Service::class, 'facility_id', 'id');
    }
}
