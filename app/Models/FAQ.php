<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FAQ extends Model
{
    public $table = 'faq',
           $fillable = ['question', 'answer'];

    public function url() {
        return $this->hasMany(URL::class, 'faq_id', 'id');
    }
}
