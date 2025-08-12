<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'content',
        'image_url',
        'category',
        'is_published',
        'view_count',
        'author_id',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'view_count' => 'integer',
        'published_at' => 'datetime',
    ];

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function comments()
    {
        return $this->hasMany(Comment::class);
    }

    /**
     * Increment the view count for this article
     */
    public function incrementViewCount()
    {
        $this->increment('view_count');
        return $this->fresh();
    }

    /**
     * Get formatted view count
     */
    public function getFormattedViewCountAttribute()
    {
        if ($this->view_count >= 1000000) {
            return round($this->view_count / 1000000, 1) . 'M';
        } elseif ($this->view_count >= 1000) {
            return round($this->view_count / 1000, 1) . 'k';
        }
        return $this->view_count;
    }
}