<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class URL extends Model
{
    /** @use HasFactory<\Database\Factories\URLFactory> */
    use HasFactory;
    public $table = 'url',
           $fillable = ['faq_id', 'name', 'url'],
           $timestamps = false;
}
