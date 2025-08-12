<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = [
        'content',
        'user_id',
        'article_id',
        'parent_id', // For nested comments (replies)
        'is_approved'
    ];

    protected $casts = [
        'is_approved' => 'boolean',
    ];

    // Relationship with User (commenter)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relationship with Article
    public function article()
    {
        return $this->belongsTo(Article::class);
    }

    // Self-referencing relationship for nested comments
    public function parent()
    {
        return $this->belongsTo(Comment::class, 'parent_id');
    }

    public function replies()
    {
        return $this->hasMany(Comment::class, 'parent_id');
    }

    // Scope for approved comments
    public function scopeApproved($query)
    {
        return $query->where('is_approved', true);
    }
}
