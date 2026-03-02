<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Building extends Model
{
    public $table = 'building',
           $fillable = ['name', 'picture'];

    public function floor() {
        return $this->hasMany(Floor::class, 'building_id', 'id');
    }

    public function get_floor_facility() {
        return $this->with('floor.facility')->get();
    }
}
