<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrganizationInfo extends Model
{
    public $fillable = ['about', 'vision_picture', 'mission_picture', 'mandate_picture'],
           $table = 'organization_info';
}
