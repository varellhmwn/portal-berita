<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Admin\CommentController as AdminCommentController;
use App\Models\User; // Pastikan Anda mengimpor model User

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Di sini Anda mendaftarkan semua rute API untuk aplikasi Anda.
|
*/
Route::get('/test-db', function () {
    try {
        // Coba ambil satu user dari database
        $user = User::first(); 
        if ($user) {
            return response()->json([
                'status' => 'SUCCESS',
                'message' => 'Koneksi database dari web server BERHASIL!',
                'user_ditemukan' => $user
            ]);
        } else {
            return response()->json([
                'status' => 'SUCCESS',
                'message' => 'Koneksi berhasil, tapi tabel user kosong.'
            ]);
        }
    } catch (\Exception $e) {
        // Jika gagal, tangkap errornya
        return response()->json([
            'status' => 'FAILED',
            'message' => 'Koneksi database dari web server GAGAL!',
            'error' => $e->getMessage() // Ini akan memberi tahu kita penyebabnya
        ], 500);
    }
});
// Rute Publik (tidak perlu login)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/trending', [ArticleController::class, 'trending']);
Route::get('/articles/{article}', [ArticleController::class, 'show']);

// Rute komentar publik (hanya untuk melihat)
Route::get('/articles/{article}/comments', [CommentController::class, 'index']);

// Rute Khusus Admin (memerlukan login DAN peran admin)
Route::middleware(['auth:sanctum', 'is.admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        // Dashboard
        Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
        Route::get('/dashboard/charts', [DashboardController::class, 'charts']);
        
        // Article Management
        Route::apiResource('articles', AdminArticleController::class);
        Route::post('/articles/bulk-delete', [AdminArticleController::class, 'bulkDelete']);
        Route::post('/articles/bulk-publish', [AdminArticleController::class, 'bulkPublish']);
        Route::post('/articles/bulk-unpublish', [AdminArticleController::class, 'bulkUnpublish']);
        
        // User Management
        Route::prefix('users')->group(function () {
            Route::get('/', [UserController::class, 'index']);
            Route::get('/stats', [UserController::class, 'stats']);
            Route::get('/export', [UserController::class, 'export']);
            Route::get('/{user}', [UserController::class, 'show']);
            Route::put('/{user}', [UserController::class, 'update']);
            Route::put('/{user}/password', [UserController::class, 'updatePassword']);
            Route::delete('/{user}', [UserController::class, 'destroy']);
            Route::post('/bulk-delete', [UserController::class, 'bulkDelete']);
            Route::post('/bulk-update-roles', [UserController::class, 'bulkUpdateRoles']);
        });
        
        // Comment Management
        Route::prefix('comments')->group(function () {
            Route::get('/', [AdminCommentController::class, 'index']);
            Route::get('/stats', [AdminCommentController::class, 'stats']);
            Route::get('/{comment}', [AdminCommentController::class, 'show']);
            Route::post('/{comment}/approve', [AdminCommentController::class, 'approve']);
            Route::post('/{comment}/reject', [AdminCommentController::class, 'reject']);
            Route::delete('/{comment}', [AdminCommentController::class, 'destroy']);
            Route::post('/bulk-approve', [AdminCommentController::class, 'bulkApprove']);
            Route::post('/bulk-reject', [AdminCommentController::class, 'bulkReject']);
            Route::post('/bulk-delete', [AdminCommentController::class, 'bulkDelete']);
        });
    });


// Rute yang Hanya Memerlukan Login (untuk semua peran)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    // Rute komentar yang memerlukan login
    Route::post('/articles/{article}/comments', [CommentController::class, 'store']);
    Route::put('/comments/{comment}', [CommentController::class, 'update']);
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy']);
});
