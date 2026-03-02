<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    public $fillable = ['label', 'icon', 'info', 'link'],
           $table = 'contacts';
}
