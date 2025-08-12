# 👑 Activity Diagram - Admin

## 🔄 **Main Admin Flow**

```mermaid
graph TD
    A[Admin Login] --> B{Authentication}
    B -->|Berhasil| C[Admin Dashboard]
    B -->|Gagal| D[Error Message]
    D --> A
    
    C --> E[Admin Menu Options]
    E --> F[Article Management]
    E --> G[Comment Management]
    E --> H[User Management]
    E --> I[Dashboard Statistics]
    E --> J[Logout]
    
    F --> K[Article CRUD Operations]
    K --> L[Create New Article]
    K --> M[View All Articles]
    K --> N[Edit Article]
    K --> O[Delete Article]
    K --> P[Bulk Operations]
    
    L --> Q[Article Form]
    Q --> R[Input Title, Content, Category]
    Q --> S[Upload Image]
    Q --> T[Set Publish Status]
    Q --> U[Save Article]
    
    M --> V[Article List View]
    V --> W[Filter by Category]
    V --> X[Filter by Status]
    V --> Y[Search by Title]
    V --> Z[View Article Details]
    
    P --> AA[Bulk Actions]
    AA --> BB[Bulk Publish]
    AA --> CC[Bulk Unpublish]
    AA --> DD[Bulk Delete]
    
    G --> EE[Comment Moderation]
    EE --> FF[View All Comments]
    EE --> GG[Approve Comment]
    EE --> HH[Reject Comment]
    EE --> II[Delete Comment]
    EE --> JJ[Bulk Comment Actions]
    
    H --> KK[User Management]
    KK --> LL[View All Users]
    KK --> MM[Edit User Role]
    KK --> NN[Delete User]
    KK --> OO[Bulk User Actions]
    
    I --> PP[Dashboard Stats]
    PP --> QQ[Total Articles]
    PP --> RR[Total Users]
    PP --> SS[Total Comments]
    PP --> TT[View Counts]
    
    J --> UU[Return to Public Site]
```

## 📋 **Detailed Admin Activities**

### **📰 Article Management**
1. **Create Article**
   - Input judul berita
   - Tulis konten lengkap
   - Pilih kategori (Politik, Olahraga, dll)
   - Upload gambar berita
   - Set status publish/draft
   - Set tanggal publikasi
   - Save artikel

2. **Edit Article**
   - Pilih artikel yang akan diedit
   - Update judul, konten, kategori
   - Ganti gambar berita
   - Toggle publish status
   - Update tanggal publikasi
   - Save perubahan

3. **Delete Article**
   - Pilih artikel yang akan dihapus
   - Konfirmasi penghapusan
   - Soft delete atau hard delete
   - Update related comments

4. **Bulk Operations**
   - Select multiple articles
   - Bulk publish/unpublish
   - Bulk delete
   - Bulk category change

### **💬 Comment Moderation**
1. **View Comments**
   - Lihat semua komentar (approved/pending)
   - Filter by article
   - Filter by user
   - Filter by status
   - Search komentar

2. **Moderate Comments**
   - Approve komentar yang sesuai
   - Reject komentar yang tidak sesuai
   - Delete komentar spam/offensive
   - Edit komentar jika perlu
   - Reply sebagai admin

3. **Bulk Comment Actions**
   - Select multiple comments
   - Bulk approve/reject
   - Bulk delete
   - Export comment data

### **👥 User Management**
1. **View Users**
   - Lihat semua user terdaftar
   - Filter by role (user/admin)
   - Filter by status (active/inactive)
   - Search by name/email

2. **Manage User Roles**
   - Promote user jadi admin
   - Demote admin jadi user
   - Set special permissions
   - Manage user access

3. **User Actions**
   - Suspend user account
   - Delete user account
   - Reset user password
   - View user activity

### **📊 Dashboard Statistics**
1. **Content Metrics**
   - Total articles published
   - Total articles draft
   - Articles by category
   - View count trends

2. **User Metrics**
   - Total registered users
   - Active users today/week/month
   - New user registrations
   - User engagement rate

3. **Comment Metrics**
   - Total comments
   - Pending approvals
   - Comment engagement
   - Spam detection rate

## 🎨 **Admin UI Features**

### **Dashboard Layout**
- **Sidebar Navigation**: Quick access to all admin functions
- **Statistics Cards**: Real-time numbers and charts
- **Recent Activity**: Latest actions and updates
- **Quick Actions**: Common admin tasks

### **Article Management Interface**
- **Data Table**: Sortable columns, pagination, search
- **Inline Editing**: Quick edit without page reload
- **Bulk Selection**: Checkbox selection for multiple items
- **Status Indicators**: Visual status (published/draft)
- **Action Buttons**: Edit, delete, publish/unpublish

### **Comment Moderation Panel**
- **Comment Preview**: See comment content and context
- **User Information**: Commenter details and history
- **Moderation Actions**: Approve, reject, delete buttons
- **Filter Options**: Status, date, article filters

## 🔒 **Admin Security & Permissions**

### **Authentication Required**
- ✅ Login dengan admin credentials
- ✅ Session management
- ✅ CSRF protection
- ✅ Rate limiting

### **Role-Based Access**
- ✅ Full access to all admin functions
- ✅ Article CRUD operations
- ✅ Comment moderation
- ✅ User management
- ✅ System settings

### **Data Protection**
- ✅ Secure API endpoints
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ XSS protection

## 📱 **Admin Experience**

### **Desktop Interface**
- **Full-featured**: Complete admin functionality
- **Keyboard shortcuts**: Quick navigation
- **Bulk operations**: Efficient management
- **Advanced filters**: Detailed search and filtering

### **Mobile Responsiveness**
- **Touch-friendly**: Mobile-optimized controls
- **Responsive tables**: Adapt to screen size
- **Quick actions**: Essential functions accessible
- **Offline capability**: Basic functions without internet

## 🚀 **Admin Workflow Examples**

### **Scenario 1: Daily Content Management**
1. Login admin dashboard
2. Check pending comments (approve/reject)
3. Review draft articles
4. Publish approved articles
5. Monitor view counts
6. Logout

### **Scenario 2: Content Creation**
1. Login admin dashboard
2. Create new article
3. Write content and upload image
4. Set category and publish status
5. Preview article
6. Publish or save as draft

### **Scenario 3: User Management**
1. Login admin dashboard
2. Check new user registrations
3. Review user roles and permissions
4. Handle user reports/issues
5. Update user status
6. Monitor user activity

### **Scenario 4: System Maintenance**
1. Login admin dashboard
2. Check system statistics
3. Review performance metrics
4. Clean up old data
5. Update system settings
6. Backup important data
