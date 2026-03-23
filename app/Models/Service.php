<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    /** @use HasFactory<\Database\Factories\ServiceFactory> */
    use HasFactory;

    public $fillable = ['name', 'category', 'facility_id', 'description', 'pdf_file'],
           $table = 'services';

    public function facility() {
        return $this->belongsTo(Facility::class, 'facility_id', 'id');
    }
}
