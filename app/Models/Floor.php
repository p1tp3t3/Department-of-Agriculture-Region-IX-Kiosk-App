<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Floor extends Model
{
    public $table=  'floor',
           $fillable = ['building_id', 'name'];

    public function building() {
        return $this->belongsTo(Building::class, 'building_id', 'id');
    }
    public function facility() {
        return $this->hasMany(Facility::class, 'facility_id', 'id');
    }
}
