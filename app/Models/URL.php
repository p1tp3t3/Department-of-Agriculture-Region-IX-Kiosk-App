<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class URL extends Model
{
    public $table = 'url',
           $fillable = ['faq_id', 'name', 'url'];
}
