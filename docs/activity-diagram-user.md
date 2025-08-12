# 📱 Activity Diagram - User (Non-Admin)

## 🔄 **Main User Flow**

```mermaid
graph TD
    A[User Buka Website] --> B{Login/Register?}
    
    B -->|Belum Login| C[Lihat Berita Publik]
    B -->|Sudah Login| D[Login dengan Email/Password]
    
    C --> E[Browse Berita]
    E --> F[Klik Berita]
    F --> G[Baca Konten Berita]
    G --> H[Lihat View Count]
    G --> I[Lihat Komentar]
    
    D --> J{Login Berhasil?}
    J -->|Ya| K[Access User Dashboard]
    J -->|Tidak| L[Error Message]
    L --> D
    
    K --> M[User Menu Options]
    M --> N[Lihat Berita Lengkap]
    M --> O[Komentar di Berita]
    M --> P[Logout]
    
    N --> G
    O --> Q[Input Komentar]
    Q --> R[Submit Komentar]
    R --> S{Komentar Approved?}
    S -->|Ya| T[Komentar Muncul]
    S -->|Tidak| U[Komentar Pending]
    
    P --> V[Kembali ke Homepage]
    V --> C
```

## 📋 **Detailed User Activities**

### **🔍 Browse & Read News**
1. **Homepage Access**
   - Lihat headline slider (auto-play)
   - Lihat trending articles
   - Lihat latest news
   - Lihat view count (1.2k, 5.1k, dll)

2. **Article Navigation**
   - Klik kategori (Politik, Olahraga, Edukasi, dll)
   - Search berita dengan keyword
   - Pagination untuk berita lama

3. **Article Detail**
   - Baca konten lengkap
   - Lihat gambar berita
   - Lihat tanggal publikasi
   - Lihat author/tim redaksi
   - Lihat view count real-time

### **💬 Comment System**
1. **View Comments**
   - Lihat komentar yang approved
   - Lihat reply komentar
   - Lihat jumlah komentar

2. **Add Comment**
   - Input komentar text
   - Submit komentar
   - Tunggu approval admin
   - Edit komentar sendiri
   - Delete komentar sendiri

### **👤 User Account**
1. **Authentication**
   - Login dengan email/password
   - Register akun baru
   - Forgot password
   - Logout

2. **Profile Management**
   - Lihat profile info
   - Update email/password
   - Lihat history komentar

## 🎨 **UI/UX Elements**

### **Homepage Features**
- **Headline Slider**: Auto-play, manual navigation, clickable articles
- **Trending Sidebar**: Most viewed articles
- **Category Navigation**: Politik, Olahraga, Edukasi, Lifestyle, Properti, Travel
- **Search Bar**: Real-time search functionality
- **Responsive Design**: Mobile-first approach

### **Article Display**
- **Card Layout**: Modern card design dengan shadow
- **Image Handling**: Placeholder + real images
- **View Counter**: Real-time dengan format k/M
- **Date Format**: Indonesian locale (dd MMMM yyyy)

## 🔒 **Security & Permissions**

### **Public Access**
- ✅ Lihat semua berita published
- ✅ Lihat komentar approved
- ✅ Search dan filter berita
- ✅ Browse kategori

### **Authenticated User**
- ✅ Tambah komentar
- ✅ Edit/delete komentar sendiri
- ✅ Lihat profile
- ❌ Tidak bisa edit berita
- ❌ Tidak bisa moderate komentar

## 📱 **Mobile Experience**
- **Touch-friendly**: Swipe untuk headline slider
- **Responsive**: Adaptif untuk semua ukuran screen
- **Fast Loading**: Optimized images dan lazy loading
- **Intuitive Navigation**: Clear menu structure

## 🚀 **User Journey Examples**

### **Scenario 1: Casual Reader**
1. Buka website → Lihat homepage
2. Scroll lihat trending news
3. Klik berita yang menarik
4. Baca konten → Lihat komentar
5. Close tab

### **Scenario 2: Engaged User**
1. Buka website → Login
2. Browse kategori favorit
3. Baca berita detail
4. Tambah komentar
5. Reply komentar lain
6. Logout

### **Scenario 3: Returning User**
1. Buka website → Auto-login
2. Lihat notifikasi komentar baru
3. Check berita favorit
4. Update profile
5. Logout
