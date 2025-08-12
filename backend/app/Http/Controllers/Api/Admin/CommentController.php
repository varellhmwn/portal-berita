<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CommentController extends Controller
{
    /**
     * Menampilkan semua komentar dengan pagination dan filter
     */
    public function index(Request $request)
    {
        $query = Comment::with(['user:id,name', 'article:id,title']);

        // Filter berdasarkan status approval
        if ($request->has('status')) {
            if ($request->status === 'pending') {
                $query->where('is_approved', false);
            } elseif ($request->status === 'approved') {
                $query->where('is_approved', true);
            }
        }

        // Filter berdasarkan artikel
        if ($request->has('article_id')) {
            $query->where('article_id', $request->article_id);
        }

        // Filter berdasarkan user
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Search berdasarkan konten
        if ($request->has('search')) {
            $query->where('content', 'like', '%' . $request->search . '%');
        }

        $comments = $query->latest()->paginate(15);

        return response()->json($comments);
    }

    /**
     * Menampilkan detail komentar
     */
    public function show(Comment $comment)
    {
        $comment->load(['user:id,name,email', 'article:id,title', 'replies.user:id,name']);
        
        return response()->json($comment);
    }

    /**
     * Approve komentar
     */
    public function approve(Comment $comment)
    {
        $comment->update(['is_approved' => true]);

        return response()->json([
            'message' => 'Komentar berhasil disetujui',
            'comment' => $comment->load('user:id,name')
        ]);
    }

    /**
     * Reject komentar
     */
    public function reject(Comment $comment)
    {
        $comment->update(['is_approved' => false]);

        return response()->json([
            'message' => 'Komentar berhasil ditolak',
            'comment' => $comment->load('user:id,name')
        ]);
    }

    /**
     * Bulk approve komentar
     */
    public function bulkApprove(Request $request)
    {
        $request->validate([
            'comment_ids' => 'required|array',
            'comment_ids.*' => 'exists:comments,id'
        ]);

        Comment::whereIn('id', $request->comment_ids)->update(['is_approved' => true]);

        return response()->json([
            'message' => count($request->comment_ids) . ' komentar berhasil disetujui'
        ]);
    }

    /**
     * Bulk reject komentar
     */
    public function bulkReject(Request $request)
    {
        $request->validate([
            'comment_ids' => 'required|array',
            'comment_ids.*' => 'exists:comments,id'
        ]);

        Comment::whereIn('id', $request->comment_ids)->update(['is_approved' => false]);

        return response()->json([
            'message' => count($request->comment_ids) . ' komentar berhasil ditolak'
        ]);
    }

    /**
     * Menghapus komentar
     */
    public function destroy(Comment $comment)
    {
        $comment->delete();

        return response()->json([
            'message' => 'Komentar berhasil dihapus'
        ]);
    }

    /**
     * Bulk delete komentar
     */
    public function bulkDelete(Request $request)
    {
        $request->validate([
            'comment_ids' => 'required|array',
            'comment_ids.*' => 'exists:comments,id'
        ]);

        Comment::whereIn('id', $request->comment_ids)->delete();

        return response()->json([
            'message' => count($request->comment_ids) . ' komentar berhasil dihapus'
        ]);
    }

    /**
     * Statistik komentar
     */
    public function stats()
    {
        $stats = [
            'total_comments' => Comment::count(),
            'approved_comments' => Comment::where('is_approved', true)->count(),
            'pending_comments' => Comment::where('is_approved', false)->count(),
            'comments_today' => Comment::whereDate('created_at', today())->count(),
            'comments_this_week' => Comment::whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])->count(),
            'comments_this_month' => Comment::whereMonth('created_at', now()->month)->count(),
        ];

        // Komentar per bulan (6 bulan terakhir)
        $monthlyComments = Comment::select(
            DB::raw('MONTH(created_at) as month'),
            DB::raw('YEAR(created_at) as year'),
            DB::raw('count(*) as total')
        )
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy('year', 'month')
            ->orderBy('year', 'desc')
            ->orderBy('month', 'desc')
            ->get();

        return response()->json([
            'stats' => $stats,
            'monthlyComments' => $monthlyComments,
        ]);
    }
}
