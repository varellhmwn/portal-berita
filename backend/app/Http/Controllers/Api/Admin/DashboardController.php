<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Comment;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Mendapatkan statistik dashboard admin
     */
    public function stats()
    {
        $stats = [
            'total_articles' => Article::count(),
            'published_articles' => Article::where('is_published', true)->count(),
            'draft_articles' => Article::where('is_published', false)->count(),
            'total_comments' => Comment::count(),
            'pending_comments' => Comment::where('is_approved', false)->count(),
            'total_users' => User::count(),
            'admin_users' => User::where('role', 'admin')->count(),
            'regular_users' => User::where('role', 'user')->count(),
        ];

        // Statistik artikel per kategori
        $articlesByCategory = Article::select('category', DB::raw('count(*) as total'))
            ->groupBy('category')
            ->orderBy('total', 'desc')
            ->get();

        // Artikel terbaru
        $recentArticles = Article::with('author')
            ->latest()
            ->take(5)
            ->get();

        // Komentar terbaru
        $recentComments = Comment::with(['user', 'article'])
            ->latest()
            ->take(5)
            ->get();

        // Statistik per bulan (6 bulan terakhir)
        $monthlyStats = Article::select(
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
            'articlesByCategory' => $articlesByCategory,
            'recentArticles' => $recentArticles,
            'recentComments' => $recentComments,
            'monthlyStats' => $monthlyStats,
        ]);
    }

    /**
     * Mendapatkan data untuk chart dashboard
     */
    public function charts()
    {
        // Data untuk chart artikel per kategori
        $categoryChart = Article::select('category', DB::raw('count(*) as total'))
            ->groupBy('category')
            ->get();

        // Data untuk chart komentar per bulan
        $commentChart = Comment::select(
            DB::raw('MONTH(created_at) as month'),
            DB::raw('YEAR(created_at) as year'),
            DB::raw('count(*) as total')
        )
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy('year', 'month')
            ->orderBy('year', 'asc')
            ->orderBy('month', 'asc')
            ->get();

        return response()->json([
            'categoryChart' => $categoryChart,
            'commentChart' => $commentChart,
        ]);
    }
}
