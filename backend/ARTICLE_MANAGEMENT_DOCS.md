# Article Management Documentation

## Overview
The article management system provides comprehensive functionality for admins to manage articles in the news portal. This includes creating, editing, deleting, publishing, and organizing articles with advanced filtering and bulk operations.

## Backend Implementation

### Controllers
- **File**: `backend/app/Http/Controllers/Api/Admin/ArticleController.php`
- **Purpose**: Handles all article management operations for admins

### API Endpoints

#### 1. List Articles
```
GET /api/admin/articles
```
**Query Parameters:**
- `category` - Filter by category (e.g., 'Politik', 'Edukasi')
- `status` - Filter by status ('published', 'draft')
- `search` - Search by article title

**Response:**
```json
[
  {
    "id": 1,
    "title": "Judul Artikel",
    "content": "Konten artikel...",
    "category": "Politik",
    "image_url": "https://example.com/image.jpg",
    "is_published": true,
    "published_at": "2024-01-01T00:00:00.000000Z",
    "created_at": "2024-01-01T00:00:00.000000Z",
    "updated_at": "2024-01-01T00:00:00.000000Z",
    "user": {
      "id": 1,
      "name": "Admin Name"
    }
  }
]
```

#### 2. Create Article
```
POST /api/admin/articles
```
**Request Body:**
```json
{
  "title": "Judul Artikel Baru",
  "content": "Konten artikel...",
  "category": "Politik",
  "image_url": "https://example.com/image.jpg",
  "is_published": false
}
```

#### 3. Show Article
```
GET /api/admin/articles/{id}
```

#### 4. Update Article
```
PUT /api/admin/articles/{id}
```
**Request Body:** Same as create article

#### 5. Delete Article
```
DELETE /api/admin/articles/{id}
```

#### 6. Bulk Operations

**Bulk Delete:**
```
POST /api/admin/articles/bulk-delete
```
**Request Body:**
```json
{
  "article_ids": [1, 2, 3]
}
```

**Bulk Publish:**
```
POST /api/admin/articles/bulk-publish
```
**Request Body:**
```json
{
  "article_ids": [1, 2, 3]
}
```

**Bulk Unpublish:**
```
POST /api/admin/articles/bulk-unpublish
```
**Request Body:**
```json
{
  "article_ids": [1, 2, 3]
}
```

### Security Features
- **Authorization**: Only authenticated admins can access
- **Ownership**: Admins can only manage their own articles
- **Validation**: Input validation for all fields

## Frontend Implementation

### Components
- **File**: `frontend/src/components/AdminArticleManagement.jsx`
- **Integration**: Used in `frontend/src/pages/AdminDashboardPage.jsx`

### Features

#### 1. Article Listing
- **Table View**: Displays articles in a responsive table
- **Article Preview**: Shows title, content preview, and thumbnail
- **Status Indicators**: Visual indicators for published/draft status
- **Category Tags**: Color-coded category badges

#### 2. Advanced Filtering
- **Category Filter**: Filter by article category
- **Status Filter**: Filter by published/draft status
- **Search**: Search by article title
- **Clear Filters**: Reset all filters

#### 3. Bulk Operations
- **Select All**: Checkbox to select all articles
- **Individual Selection**: Checkbox for each article
- **Bulk Actions**: 
  - Publish selected articles
  - Unpublish selected articles
  - Delete selected articles

#### 4. Article Editing
- **Edit Modal**: Inline editing without page navigation
- **Form Validation**: Client-side validation
- **Image URL**: Optional image URL field
- **Publish Toggle**: Checkbox to publish/unpublish

#### 5. Individual Actions
- **Edit**: Open edit modal for specific article
- **Delete**: Delete single article with confirmation

### UI Components

#### Filter Panel
```jsx
<button onClick={() => setShowFilters(!showFilters)}>
  <FaFilter /> Filter
</button>
```

#### Bulk Action Bar
```jsx
{selectedArticles.length > 0 && (
  <div className="flex items-center gap-2">
    <span>{selectedArticles.length} artikel dipilih</span>
    <button onClick={handleBulkPublish}>Publish</button>
    <button onClick={handleBulkUnpublish}>Unpublish</button>
    <button onClick={handleBulkDelete}>Hapus</button>
  </div>
)}
```

#### Article Table
```jsx
<table className="min-w-full divide-y divide-gray-200">
  <thead>
    <tr>
      <th>Checkbox</th>
      <th>Artikel</th>
      <th>Kategori</th>
      <th>Status</th>
      <th>Tanggal</th>
      <th>Aksi</th>
    </tr>
  </thead>
  <tbody>
    {/* Article rows */}
  </tbody>
</table>
```

#### Edit Modal
```jsx
<div className="fixed inset-0 bg-gray-600 bg-opacity-50">
  <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2">
    <form onSubmit={handleEditSubmit}>
      {/* Form fields */}
    </form>
  </div>
</div>
```

## Usage Guide

### For Admins

#### 1. Accessing Article Management
1. Login as admin
2. Navigate to Admin Dashboard
3. Click on "Articles" tab

#### 2. Creating Articles
1. Use the "Buat Artikel Baru" form at the top
2. Fill in title, content, category, and image URL
3. Choose to publish immediately or save as draft
4. Click "Simpan Artikel"

#### 3. Managing Existing Articles
1. **View Articles**: All articles are displayed in the table
2. **Filter Articles**: Use the filter panel to narrow down results
3. **Edit Articles**: Click the edit icon to modify an article
4. **Delete Articles**: Click the delete icon to remove an article
5. **Bulk Operations**: Select multiple articles and use bulk actions

#### 4. Publishing Workflow
1. Create article as draft
2. Review and edit as needed
3. Publish when ready
4. Use bulk publish for multiple articles

### Categories Available
- Politik
- Edukasi
- Olahraga
- Lifestyle
- Properti
- Travel

## Technical Details

### State Management
```javascript
const [articles, setArticles] = useState([]);
const [selectedArticles, setSelectedArticles] = useState([]);
const [filters, setFilters] = useState({
  category: 'all',
  status: 'all',
  search: ''
});
const [editModal, setEditModal] = useState({ show: false, article: null });
```

### Key Functions
- `fetchArticles()` - Load articles from API
- `handleDelete()` - Delete single article
- `handleBulkDelete()` - Delete multiple articles
- `handleBulkPublish()` - Publish multiple articles
- `handleBulkUnpublish()` - Unpublish multiple articles
- `openEditModal()` - Open edit modal
- `handleEditSubmit()` - Save edited article

### Error Handling
- API error responses are caught and displayed
- User-friendly error messages
- Loading states for better UX

## Security Considerations

1. **Authentication Required**: All endpoints require admin authentication
2. **Ownership Validation**: Admins can only manage their own articles
3. **Input Validation**: Server-side validation for all inputs
4. **CSRF Protection**: Laravel's built-in CSRF protection
5. **XSS Prevention**: Proper escaping of user inputs

## Performance Optimizations

1. **Lazy Loading**: Articles loaded on demand
2. **Pagination**: Large datasets are paginated
3. **Caching**: Database queries are optimized
4. **Image Optimization**: Thumbnail generation for article images

## Future Enhancements

1. **Rich Text Editor**: WYSIWYG editor for content
2. **Image Upload**: Direct image upload functionality
3. **Article Templates**: Pre-defined article templates
4. **Scheduling**: Schedule articles for future publication
5. **Analytics**: Article performance metrics
6. **SEO Tools**: Meta tags and SEO optimization
7. **Version History**: Track article changes
8. **Collaboration**: Multiple authors per article

## Troubleshooting

### Common Issues

1. **Articles not loading**
   - Check authentication
   - Verify API endpoints
   - Check browser console for errors

2. **Edit modal not opening**
   - Ensure JavaScript is enabled
   - Check for console errors
   - Verify component state

3. **Bulk operations failing**
   - Check article selection
   - Verify API permissions
   - Check network connectivity

### Debug Information
- All API calls are logged in browser console
- Backend errors are returned with detailed messages
- Frontend errors are displayed to users

## API Response Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Server Error
