<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    public $fillable = ['title', 'date_time_start', 'date_time_end', 'content'],
           $table = 'event';
}
