<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrganizationalChart extends Model
{
    public $fillable = ['name', 'picture'],
           $table = 'organizational_chart';
}
