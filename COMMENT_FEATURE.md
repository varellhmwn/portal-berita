# Fitur Komentar - Portal Berita

## Overview
Fitur komentar telah berhasil diimplementasikan untuk portal berita. Pengguna dapat menambahkan komentar pada artikel, membalas komentar lain, mengedit, dan menghapus komentar mereka sendiri.

## Fitur yang Tersedia

### 1. Menampilkan Komentar
- Komentar ditampilkan di halaman detail artikel
- Menampilkan nama pengguna, waktu posting, dan konten komentar
- Mendukung komentar bersarang (replies)
- Hanya komentar yang disetujui yang ditampilkan

### 2. Menambah Komentar
- Pengguna harus login untuk menambahkan komentar
- Form komentar tersedia di bawah artikel
- Validasi konten (maksimal 1000 karakter)
- Auto-approve komentar (dapat diubah untuk moderasi)

### 3. Membalas Komentar
- Pengguna dapat membalas komentar lain
- Replies ditampilkan dengan indentasi dan border khusus
- Mendukung multiple levels of replies

### 4. Mengedit Komentar
- Hanya pemilik komentar yang dapat mengedit
- Admin dapat mengedit semua komentar
- Form edit inline dengan tombol simpan/batal

### 5. Menghapus Komentar
- Hanya pemilik komentar atau admin yang dapat menghapus
- Konfirmasi sebelum penghapusan
- Cascade delete untuk replies

## Struktur Database

### Tabel `comments`
```sql
- id (primary key)
- content (text) - isi komentar
- user_id (foreign key) - ID pengguna yang berkomentar
- article_id (foreign key) - ID artikel
- parent_id (foreign key, nullable) - ID komentar parent (untuk replies)
- is_approved (boolean) - status persetujuan komentar
- created_at, updated_at (timestamps)
```

## API Endpoints

### Public Endpoints (tidak perlu login)
```
GET /api/articles/{article}/comments - Mendapatkan semua komentar artikel
```

### Protected Endpoints (perlu login)
```
POST /api/articles/{article}/comments - Menambah komentar baru
PUT /api/comments/{comment} - Mengupdate komentar
DELETE /api/comments/{comment} - Menghapus komentar
```

## Frontend Components

### CommentSection.jsx
Komponen utama yang menangani:
- Menampilkan daftar komentar
- Form untuk menambah komentar
- Form untuk membalas komentar
- Edit dan delete komentar
- Loading states dan error handling

### Integration dengan ArticleDetailPage
- Menggunakan AuthContext untuk mendapatkan user info
- Menampilkan CommentSection di bawah konten artikel
- Conditional rendering berdasarkan status login

## Cara Penggunaan

### Untuk Pengguna
1. Buka halaman detail artikel
2. Scroll ke bagian komentar
3. Login jika belum login
4. Tulis komentar di textarea
5. Klik "Kirim Komentar"
6. Untuk membalas, klik tombol "Balas" pada komentar yang ingin dibalas

### Untuk Admin
1. Login sebagai admin
2. Akses halaman detail artikel
3. Dapat mengedit/menghapus semua komentar
4. Lihat semua komentar termasuk yang belum disetujui

## Keamanan

### Backend Security
- Validasi input untuk semua komentar
- Authorization checks untuk edit/delete
- CSRF protection melalui Laravel Sanctum
- Rate limiting dapat ditambahkan

### Frontend Security
- Sanitasi input sebelum dikirim ke API
- Authorization checks di frontend
- Error handling yang aman

## Customization

### Moderasi Komentar
Untuk mengaktifkan moderasi komentar:
1. Ubah `is_approved` default ke `false` di CommentController
2. Buat halaman admin untuk moderasi komentar
3. Tambahkan notifikasi untuk komentar yang menunggu persetujuan

### Rate Limiting
Tambahkan rate limiting untuk mencegah spam:
```php
// Di routes/api.php
Route::middleware(['auth:sanctum', 'throttle:5,1'])->group(function () {
    Route::post('/articles/{article}/comments', [CommentController::class, 'store']);
});
```

### Notifikasi
Implementasi notifikasi untuk:
- Komentar baru pada artikel
- Replies pada komentar
- Moderasi komentar

## Troubleshooting

### Database Migration
Jika ada error saat migration:
```bash
cd backend
php artisan migrate:rollback
php artisan migrate
```

### API Issues
- Pastikan Laravel server berjalan di port 8000
- Cek koneksi database
- Verifikasi token authentication

### Frontend Issues
- Pastikan React server berjalan
- Cek console browser untuk error
- Verifikasi API endpoint configuration

## Future Enhancements

1. **Rich Text Editor** - WYSIWYG editor untuk komentar
2. **File Upload** - Upload gambar dalam komentar
3. **Voting System** - Like/dislike komentar
4. **Report System** - Report komentar yang tidak pantas
5. **Email Notifications** - Notifikasi email untuk replies
6. **Comment Analytics** - Statistik komentar per artikel
7. **Spam Protection** - CAPTCHA atau AI-based spam detection
