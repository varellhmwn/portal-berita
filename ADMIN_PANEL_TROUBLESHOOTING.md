# Admin Panel Users Section - Troubleshooting Guide

## Masalah
Admin panel bagian "Users" menampilkan error "Gagal memuat data users" dengan status 500 Internal Server Error.

## Penyebab
Error ini terjadi karena beberapa kemungkinan:

1. **User belum login sebagai admin** - Frontend mencoba mengakses API admin tanpa autentikasi yang tepat
2. **Token autentikasi tidak valid atau expired**
3. **User yang login bukan admin** - Middleware IsAdmin menolak akses

## Solusi

### 1. Login sebagai Admin
Gunakan kredensial admin yang sudah tersedia:

```
Email: admin@gmail.com
Password: admin123
```

### 2. Langkah-langkah Login
1. Buka aplikasi di browser (http://localhost:3000)
2. Klik "Login" di navbar
3. Masukkan kredensial admin:
   - Email: `admin@gmail.com`
   - Password: `admin123`
4. Klik "Login"
5. Setelah berhasil login, akses admin panel di: http://localhost:3000/admin/dashboard

### 3. Verifikasi Status Login
Pastikan:
- User yang login memiliki role "admin"
- Token tersimpan di localStorage dengan key "authToken"
- Header Authorization terkirim dengan format: `Bearer {token}`

### 4. Debugging
Jika masih error, cek:

#### Backend Logs
```bash
cd backend
type storage\logs\laravel.log | Select-Object -Last 50
```

#### Frontend Console
1. Buka Developer Tools (F12)
2. Lihat tab Console untuk error details
3. Lihat tab Network untuk melihat request/response

#### Test API Manual
```bash
# Test login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"admin123"}'

# Test admin users API (dengan token yang didapat)
curl -X GET http://localhost:8000/api/admin/users \
  -H "Authorization: Bearer {TOKEN}" \
  -H "Accept: application/json"
```

## Perbaikan yang Sudah Dilakukan

### Backend
1. **Fixed UserController stats method** - Mengganti `DB::raw()` dengan query yang kompatibel SQLite/MySQL
2. **Added error handling** - Menambahkan try-catch di method index dan stats
3. **Fixed User model relations** - Memperbaiki relasi articles dengan foreign key `author_id`

### Frontend
1. **Axios configuration** - Sudah dikonfigurasi dengan benar untuk mengirim token
2. **AuthContext** - Sudah menangani token storage dan validation

## Status API
- ✅ `/api/admin/users` - Berfungsi normal
- ✅ `/api/admin/users/stats` - Berfungsi normal
- ✅ Middleware IsAdmin - Berfungsi normal
- ✅ Database connections - Berfungsi normal

## Kesimpulan
Masalah utama adalah **user belum login sebagai admin**. Setelah login dengan kredensial admin yang benar, admin panel users section akan berfungsi normal.

