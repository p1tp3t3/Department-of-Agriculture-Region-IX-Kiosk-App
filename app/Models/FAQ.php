<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FAQ extends Model
{
    /** @use HasFactory<\Database\Factories\FAQFactory> */
    use HasFactory;
    public $table = 'faq',
           $fillable = ['category', 'question', 'answer'];

    public function url() {
        return $this->hasMany(URL::class, 'faq_id', 'id');
    }

    public static function get_faq() {
        return self::with('url')->latest('created_at')->get()->map(function($d) {
            return [
                'id' => $d->id,
                'category' => ucwords($d->category),
                'question' => $d->question,
                'answer' => $d->answer,
                'created_at' => $d->created_at->format('F d, Y (h:i A)'),
                'url' => $d->url->map(function($u) {
                    return [
                        'name' => $u->name,
                        'url' => $u->url
                    ];
                })
            ];
        });
    }
}
