import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
// Impor useNavigate untuk navigasi pencarian
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/Winni Code.png'; 
import ThemeToggle from './ThemeToggle';
import ThemeSelector from './ThemeSelector';

function Navbar() {
  const { user, logout } = useAuth();
  const categories = ['Beranda', 'Politik', 'Edukasi', 'Olahraga', 'Lifestyle', 'Properti', 'Travel'];
  const location = useLocation();
  const navigate = useNavigate(); // Hook untuk navigasi

  // State untuk input pencarian
  const [searchTerm, setSearchTerm] = useState('');

  // Fungsi untuk menangani submit form pencarian
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Arahkan ke halaman pencarian dengan query
      navigate(`/search?q=${searchTerm}`);
      setSearchTerm(''); // Kosongkan input setelah submit
    }
  };

  // Ekstrak kategori aktif dari URL untuk highlight
  const pathParts = location.pathname.split('/');
  const activeCategory = pathParts[1] === 'category' ? pathParts[2] : null;

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md dark:shadow-gray-800/20 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-6 py-3">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="flex-shrink-0">
            <Link to="/">
              <img className="h-12 w-auto" src={logo} alt="Winni Code Logo" />
            </Link>
          </div>

          {/* Search Bar & Auth Buttons */}
          <form onSubmit={handleSearchSubmit} className="flex items-center mt-4 md:mt-0">
            <div className="relative text-gray-600 dark:text-gray-300">
              <input
                type="search"
                name="search"
                placeholder="Cari berita"
                className="bg-gray-100 dark:bg-gray-800 h-10 px-5 pr-10 rounded-full text-sm focus:outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 border border-transparent focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="absolute right-0 top-0 mt-3 mr-4 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200">
                <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
              </button>
            </div>
            <div className="ml-4 flex items-center">
              <ThemeSelector />
              <ThemeToggle />
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-semibold mr-4 transition-colors duration-200">
                      Dashboard
                    </Link>
                  )}
                  <span className="text-gray-700 dark:text-gray-300 mr-4">Hello, {user.name}</span>
                  <button 
                    onClick={logout} 
                    className="bg-red-600 text-white rounded-full px-4 py-2 hover:bg-red-700 text-sm transition-colors duration-200"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/register" className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 px-3 py-2 transition-colors duration-200">Register</Link>
                  <Link to="/login" className="bg-blue-600 text-white rounded-full px-4 py-2 hover:bg-blue-700 transition-colors duration-200">Sign In</Link>
                </>
              )}
            </div>
          </form>
        </div>
        
        {/* Navigation Links dengan highlight */}
        <div className="flex flex-wrap justify-center items-center mt-3 border-t border-gray-200 dark:border-gray-700 pt-2">
           {categories.map(category => {
            const isNewsHomeLink = category === 'Beranda';
            const linkPath = isNewsHomeLink ? '/' : `/category/${category.toLowerCase()}`;
            const isActive = isNewsHomeLink ? location.pathname === '/' : activeCategory === category.toLowerCase();

            return (
              <Link
                key={category}
                to={linkPath}
                className={`my-1 text-gray-700 dark:text-gray-300 md:mx-4 capitalize transition-colors duration-200 pb-1 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400 font-bold border-b-2 border-blue-600 dark:border-blue-400'
                    : 'hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
