<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{
    /**
     * Menampilkan semua komentar untuk artikel tertentu
     */
    public function index(Article $article)
    {
        $comments = $article->comments()
            ->approved()
            ->with('user:id,name')
            ->with('replies.user:id,name')
            ->whereNull('parent_id') // Only top-level comments
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($comments);
    }

    /**
     * Menyimpan komentar baru
     */
    public function store(Request $request, Article $article)
    {
        $request->validate([
            'content' => 'required|string|max:1000',
            'parent_id' => 'nullable|exists:comments,id'
        ]);

        $comment = Comment::create([
            'content' => $request->content,
            'user_id' => Auth::id(),
            'article_id' => $article->id,
            'parent_id' => $request->parent_id,
            'is_approved' => true // Auto-approve for now, can be changed to false for moderation
        ]);

        // Load the user relationship for the response
        $comment->load('user:id,name');

        return response()->json([
            'message' => 'Komentar berhasil ditambahkan',
            'comment' => $comment
        ], 201);
    }

    /**
     * Menghapus komentar (hanya pemilik komentar atau admin)
     */
    public function destroy(Comment $comment)
    {
        // Check if user owns the comment or is admin
        if (Auth::id() !== $comment->user_id && Auth::user()->role !== 'admin') {
            return response()->json(['message' => 'Tidak memiliki izin untuk menghapus komentar ini'], 403);
        }

        $comment->delete();

        return response()->json(['message' => 'Komentar berhasil dihapus']);
    }

    /**
     * Update komentar (hanya pemilik komentar)
     */
    public function update(Request $request, Comment $comment)
    {
        // Check if user owns the comment
        if (Auth::id() !== $comment->user_id) {
            return response()->json(['message' => 'Tidak memiliki izin untuk mengedit komentar ini'], 403);
        }

        $request->validate([
            'content' => 'required|string|max:1000'
        ]);

        $comment->update([
            'content' => $request->content
        ]);

        $comment->load('user:id,name');

        return response()->json([
            'message' => 'Komentar berhasil diperbarui',
            'comment' => $comment
        ]);
    }
}
