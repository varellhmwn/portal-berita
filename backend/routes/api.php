<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\Admin\ArticleController as AdminArticleController;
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
Route::get('/articles/{article}', [ArticleController::class, 'show']);


// Rute Khusus Admin (memerlukan login DAN peran admin)
Route::middleware(['auth:sanctum', 'is.admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        // Menggunakan apiResource secara otomatis membuat rute untuk:
        // GET /articles -> index()
        // POST /articles -> store()
        // GET /articles/{article} -> show()
        // PUT/PATCH /articles/{article} -> update()
        // DELETE /articles/{article} -> destroy()
        Route::apiResource('articles', AdminArticleController::class);
    });


// Rute yang Hanya Memerlukan Login (untuk semua peran)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    // Tambahkan rute lain untuk pengguna yang sudah login di sini (misal: komentar)
});
