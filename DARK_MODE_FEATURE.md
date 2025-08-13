# Dark Mode Feature - Portal Berita

## Overview
Fitur dark mode yang lengkap untuk aplikasi portal berita dengan dukungan tema light, dark, dan system preference.

## Fitur Utama

### 1. **Theme Switching**
- ✅ **Light Mode** - Tema terang dengan warna putih dan abu-abu
- ✅ **Dark Mode** - Tema gelap dengan warna hitam dan abu-abu gelap
- ✅ **System Mode** - Mengikuti preferensi sistem operasi

### 2. **Components**
- **ThemeToggle** - Toggle sederhana antara light/dark
- **ThemeSelector** - Dropdown dengan 3 opsi tema
- **FloatingThemeToggle** - Toggle mengambang di pojok kanan bawah
- **ThemeIndicator** - Indikator status tema saat ini

### 3. **Auto-detection**
- Mendeteksi preferensi sistem secara otomatis
- Menyimpan pilihan user di localStorage
- Fallback ke light mode jika tidak ada preferensi

## Implementasi

### ThemeContext
```jsx
import { useTheme } from '../context/ThemeContext';

const { theme, toggleTheme, setThemeMode } = useTheme();
```

### CSS Classes
```css
/* Light mode */
bg-white text-gray-900

/* Dark mode */
dark:bg-gray-900 dark:text-gray-100

/* Transitions */
transition-colors duration-300
```

### CSS Variables
```css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f9fafb;
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --border-color: #e5e7eb;
}

.dark {
  --bg-primary: #1f2937;
  --bg-secondary: #111827;
  --text-primary: #f9fafb;
  --text-secondary: #d1d5db;
  --border-color: #374151;
}
```

## Penggunaan

### 1. **Basic Theme Toggle**
```jsx
import ThemeToggle from './components/ThemeToggle';

<ThemeToggle />
```

### 2. **Theme Selector Dropdown**
```jsx
import ThemeSelector from './components/ThemeSelector';

<ThemeSelector />
```

### 3. **Floating Theme Toggle**
```jsx
import FloatingThemeToggle from './components/FloatingThemeToggle';

<FloatingThemeToggle />
```

### 4. **Theme Indicator**
```jsx
import ThemeIndicator from './components/ThemeIndicator';

<ThemeIndicator showLabel={true} size="md" />
```

## Styling Guidelines

### Color Palette

#### Light Mode
- **Background**: `bg-white`, `bg-gray-50`, `bg-gray-100`
- **Text**: `text-gray-900`, `text-gray-700`, `text-gray-600`
- **Borders**: `border-gray-200`, `border-gray-300`
- **Shadows**: `shadow-md`, `shadow-lg`

#### Dark Mode
- **Background**: `dark:bg-gray-900`, `dark:bg-gray-800`, `dark:bg-gray-700`
- **Text**: `dark:text-gray-100`, `dark:text-gray-200`, `dark:text-gray-300`
- **Borders**: `dark:border-gray-700`, `dark:border-gray-600`
- **Shadows**: `dark:shadow-gray-900/50`

### Transitions
```css
transition-colors duration-300
transition-all duration-200
transform hover:scale-110
```

### Focus States
```css
focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800
```

## Custom CSS Classes

### Buttons
```css
.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus-ring;
}

.btn-secondary {
  @apply bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus-ring;
}
```

### Cards
```css
.card {
  @apply bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 border border-gray-200 dark:border-gray-700 transition-all duration-200;
}
```

### Inputs
```css
.input-field {
  @apply bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200;
}
```

## Browser Support

### CSS Features
- ✅ CSS Variables (Custom Properties)
- ✅ CSS Grid & Flexbox
- ✅ CSS Transitions & Transforms
- ✅ CSS Media Queries
- ✅ CSS Pseudo-classes

### JavaScript Features
- ✅ ES6+ Features
- ✅ localStorage API
- ✅ matchMedia API
- ✅ React Hooks

## Performance

### Optimizations
- CSS transitions menggunakan `transform` dan `opacity`
- Lazy loading untuk komponen tema
- Debounced theme switching
- Efficient DOM updates

### Bundle Size
- ThemeToggle: ~2KB
- ThemeSelector: ~3KB
- FloatingThemeToggle: ~4KB
- ThemeIndicator: ~2KB

## Accessibility

### ARIA Labels
```jsx
aria-label="Toggle theme"
aria-label="Select theme"
aria-label="Theme options"
```

### Keyboard Navigation
- Tab navigation support
- Enter/Space key support
- Escape key to close dropdowns
- Focus management

### Screen Readers
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for icons
- Status announcements

## Testing

### Manual Testing
1. Toggle antara light/dark mode
2. Test system preference detection
3. Verify localStorage persistence
4. Check responsive behavior
5. Test keyboard navigation

### Automated Testing
```jsx
// Example test
test('should toggle theme when clicked', () => {
  render(<ThemeToggle />);
  const button = screen.getByRole('button');
  fireEvent.click(button);
  expect(useTheme().theme).toBe('dark');
});
```

## Troubleshooting

### Common Issues

#### Theme not persisting
- Check localStorage permissions
- Verify ThemeProvider wrapping
- Check console for errors

#### System preference not detected
- Ensure `prefers-color-scheme` support
- Check browser compatibility
- Verify media query syntax

#### Styling conflicts
- Check CSS specificity
- Verify Tailwind dark mode config
- Ensure proper class ordering

### Debug Commands
```javascript
// Check current theme
console.log(localStorage.getItem('theme'));

// Check system preference
console.log(window.matchMedia('(prefers-color-scheme: dark)').matches);

// Force theme change
document.documentElement.classList.add('dark');
```

## Future Enhancements

### Planned Features
- 🌙 **Auto-switch by time** - Dark mode otomatis di malam hari
- 🎨 **Custom color schemes** - Tema kustom user
- 📱 **PWA support** - Theme persistence di PWA
- 🌍 **Internationalization** - Label dalam bahasa lokal

### Technical Improvements
- **CSS-in-JS** - Styled components integration
- **Theme presets** - Predefined color schemes
- **Animation library** - Framer Motion integration
- **Performance monitoring** - Bundle size tracking

## Contributing

### Code Style
- Use functional components with hooks
- Implement proper TypeScript types
- Follow React best practices
- Maintain accessibility standards

### Testing Requirements
- Unit tests for all components
- Integration tests for theme switching
- E2E tests for user workflows
- Accessibility testing

---

**Status**: ✅ Production Ready  
**Version**: 1.0.0  
**Last Updated**: August 2025  
**Maintainer**: Development Team

