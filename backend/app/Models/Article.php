<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'category',
        'content',
        'image_url', 
        'image_path',
        'user_id',
        'is_published',
        'published_at'
    ];

    /**
     * Relasi ke model User (penulis artikel)
     */
    public function author()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}