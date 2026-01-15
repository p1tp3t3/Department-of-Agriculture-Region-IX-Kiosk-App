<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Settings extends Model
{
    public $table = 'settings',
           $fillable = [
            'about', 
            'vision', 
            'mission', 
            'mandate', 
            'functional_org_chart', 
            'member_org_chart'
           ];
}
