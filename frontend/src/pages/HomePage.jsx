import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';
import TrendingSidebar from '../components/TrendingSidebar';

function HomePage() {
    const [articles, setArticles] = useState([]);
    const [paginationMeta, setPaginationMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const fetchArticles = async (page = 1) => {
        try {
            setLoading(true); 
            setCurrentPage(page);
            
            const response = await apiClient.get(`/articles?page=${page}`);
            
            // Ensure articles are properly sorted and have consistent data
            const sortedArticles = response.data.data.map(article => ({
                ...article,
                // Ensure dates are properly formatted
                published_at: article.published_at || article.created_at,
                // Ensure content is properly truncated for display
                content: article.content || 'Konten tidak tersedia',
                // Ensure title is properly set
                title: article.title || 'Judul tidak tersedia',
                // Ensure category is properly set
                category: article.category || 'Umum'
            }));
            
            setArticles(sortedArticles);
            setPaginationMeta(response.data);
            
        } catch (error) {
            console.error("Failed to fetch articles:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticles(1);
    }, []);

    const handlePageChange = (page) => {
        window.scrollTo(0, 0);
        fetchArticles(page);
    };

    const SkeletonLoader = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl dark:shadow-gray-900/50 animate-pulse overflow-hidden">
                    <div className="w-full h-52 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-gray-700 dark:to-gray-600"></div>
                    <div className="p-6 space-y-4">
                        <div className="w-1/3 h-5 bg-slate-200 dark:bg-gray-700 rounded-full"></div>
                        <div className="w-full h-6 bg-slate-200 dark:bg-gray-700 rounded"></div>
                        <div className="w-3/4 h-4 bg-slate-200 dark:bg-gray-700 rounded"></div>
                    </div>
                </div>
            ))}
        </div>
    );

    const categoryColors = {
        Politik: 'bg-blue-500 text-white',
        Edukasi: 'bg-emerald-500 text-white',
        Olahraga: 'bg-red-500 text-white',
        Lifestyle: 'bg-purple-500 text-white',
        Properti: 'bg-amber-500 text-white',
        Travel: 'bg-teal-500 text-white',
    };

    const categoryIcons = {
        Politik: '🏛️',
        Edukasi: '📚',
        Olahraga: '⚽',
        Lifestyle: '💄',
        Properti: '🏠',
        Travel: '✈️',
    };

    const HeadlineSlider = ({ articles }) => {
        // Ensure we get the most recent published articles for headlines
        const headlineArticles = articles
            .filter(article => article.is_published) // Only published articles
            .sort((a, b) => new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at)) // Sort by date
            .slice(0, 5); // Take top 5
        
        const [activeIndex, setActiveIndex] = useState(0);
        const [isAutoPlaying, setIsAutoPlaying] = useState(true);

        // Enhanced debug logging to ensure correct articles
        useEffect(() => {
            if (headlineArticles.length > 0) {
                console.log('Headline slider active:', headlineArticles[activeIndex]?.id);
            }
        }, [headlineArticles, activeIndex]);

        // Reset activeIndex when headlineArticles change
        useEffect(() => {
            if (headlineArticles.length > 0 && activeIndex >= headlineArticles.length) {
                setActiveIndex(0);
            }
        }, [headlineArticles, activeIndex]);

        const handleNext = useCallback(() => {
            if (headlineArticles.length > 0 && isAutoPlaying) {
                setActiveIndex((prev) => (prev + 1) % headlineArticles.length);
            }
        }, [headlineArticles.length, isAutoPlaying]);
        
        const handleManualNavigation = useCallback((index) => {
            if (index >= 0 && index < headlineArticles.length) {
                const targetArticle = headlineArticles[index];
                setActiveIndex(index);
                setIsAutoPlaying(false); // Stop auto-play when user manually navigates
                
                // Resume auto-play after 5 seconds of inactivity
                setTimeout(() => {
                    setIsAutoPlaying(true);
                }, 5000);
            }
        }, [headlineArticles.length]);
        
        const handlePlayPause = useCallback(() => {
            setIsAutoPlaying(!isAutoPlaying);
        }, [isAutoPlaying]);
        
        useEffect(() => {
            const interval = setInterval(handleNext, 7000);
            return () => clearInterval(interval);
        }, [handleNext]);

        // Early return after all hooks
        if (!headlineArticles || headlineArticles.length === 0) {
            return null;
        }

        // Validate that the current article exists and has proper data
        const currentArticle = headlineArticles[activeIndex];
        if (!currentArticle) {
            return null;
        }

        return (
            <div className="relative w-full h-[500px] md:h-[600px] mb-16 overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent_50%)]"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.3),transparent_50%)]"></div>
                </div>

                {headlineArticles.map((article, index) => {
                    const isVisible = index === activeIndex;
                    
                    return (
                        <div
                            key={`${article.id}-${index}`}
                            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                            }`}
                            style={{ zIndex: isVisible ? 10 : 1 }}
                        >
                            {/* Clickable Area - Entire Slider */}
                            <Link 
                                to={`/articles/${article.id}`} 
                                className="block w-full h-full relative group"
                            >
                                {/* Image with Enhanced Overlay */}
                                <img 
                                    src={article.image_url || 'https://placehold.co/1200x600/1e293b/475569?text=Headline+News'} 
                                    alt={article.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                
                                {/* Enhanced Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent group-hover:from-black/90 group-hover:via-black/50 transition-all duration-500"></div>
                                
                                {/* Subtle Pattern Overlay */}
                                <div className="absolute inset-0 opacity-30">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)]" style={{backgroundSize: '20px 20px'}}></div>
                                </div>
                                
                                {/* Category Badge - Enhanced */}
                                <div className="absolute top-8 left-8 z-10">
                                    <span className={`${categoryColors[article.category] || 'bg-gradient-to-r from-teal-500 to-blue-500 text-white'} px-6 py-3 text-sm font-bold rounded-full flex items-center gap-3 shadow-2xl backdrop-blur-sm border border-white/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-teal-500/25`}>
                                        <span className="text-lg">{categoryIcons[article.category]}</span>
                                        <span className="tracking-wide">{article.category}</span>
                                    </span>
                                </div>

                                {/* Content - Enhanced Typography and Layout */}
                                <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white z-10 w-full">
                                    {/* Title - Enhanced */}
                                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mt-4 leading-tight drop-shadow-2xl group-hover:text-teal-300 transition-all duration-500 max-w-5xl bg-gradient-to-r from-white via-white to-teal-200 bg-clip-text text-transparent group-hover:from-teal-200 group-hover:via-white group-hover:to-white">
                                        {article.title}
                                    </h1>
                                    
                                    {/* Description - Enhanced */}
                                    <p className="mt-8 text-slate-200 text-lg md:text-xl lg:text-2xl max-w-4xl leading-relaxed font-medium opacity-90 group-hover:opacity-100 transition-all duration-300">
                                        {article.content.substring(0, 180)}...
                                    </p>
                                    
                                    {/* CTA Button - Enhanced */}
                                    <div className="mt-10">
                                        <span className="inline-flex items-center gap-4 bg-gradient-to-r from-teal-500 via-teal-600 to-blue-600 group-hover:from-teal-600 group-hover:via-blue-600 group-hover:to-teal-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-500 group-hover:scale-105 shadow-2xl group-hover:shadow-teal-500/50 border border-teal-400/30 backdrop-blur-sm">
                                            <span>Baca Selengkapnya</span>
                                            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Enhanced Hover Effects */}
                                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"></div>
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 via-blue-400 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                            </Link>
                        </div>
                    );
                })}
                
                {/* Enhanced Navigation Dots */}
                <div className="absolute bottom-8 right-8 flex space-x-4 z-20">
                    {headlineArticles.map((article, index) => (
                        <button
                            key={`nav-${article.id}-${index}`}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleManualNavigation(index);
                            }}
                            className={`group relative transition-all duration-300 ${
                                index === activeIndex 
                                    ? 'scale-125' 
                                    : 'scale-100 hover:scale-110'
                            }`}
                            title={`Berita ${index + 1}: ${article.title}`}
                        >
                            {/* Dot */}
                            <div className={`w-4 h-4 rounded-full transition-all duration-300 ${
                                index === activeIndex 
                                    ? 'bg-gradient-to-r from-teal-400 to-blue-400 shadow-lg shadow-teal-400/50' 
                                    : 'bg-white/50 hover:bg-white/80'
                            }`}></div>
                            
                            {/* Active Indicator Ring */}
                            {index === activeIndex && (
                                <div className="absolute inset-0 w-4 h-4 rounded-full border-2 border-teal-300 animate-ping opacity-75"></div>
                            )}
                            
                            {/* Hover Tooltip */}
                            <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-black/80 backdrop-blur-sm text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-30">
                                {article.title.substring(0, 30)}...
                                <div className="absolute top-full right-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Enhanced Play/Pause Button */}
                <button 
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handlePlayPause();
                    }}
                    className="absolute bottom-8 left-8 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-20 border border-white/30 hover:border-white/50 group"
                    title={isAutoPlaying ? 'Pause Auto-Play' : 'Resume Auto-Play'}
                >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">
                        {isAutoPlaying ? '⏸️' : '▶️'}
                    </span>
                </button>

                {/* Enhanced Current News Indicator */}
                <div className="absolute top-8 right-8 bg-black/60 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-semibold z-20 border border-white/20 shadow-2xl">
                    <span className="text-teal-300 font-bold">{activeIndex + 1}</span>
                    <span className="mx-2 text-slate-300">dari</span>
                    <span className="text-white font-bold">{headlineArticles.length}</span>
                </div>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-20">
                    <div 
                        className="h-full bg-gradient-to-r from-teal-400 to-blue-400 transition-all duration-1000 ease-linear"
                        style={{ width: `${((activeIndex + 1) / headlineArticles.length) * 100}%` }}
                    ></div>
                </div>
            </div>
        );
    };

    const ArticleCard = ({ article, isCompact = false }) => (
        <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/50 hover:shadow-2xl dark:hover:shadow-gray-900/70 transition-all duration-300 ease-in-out flex flex-col overflow-hidden group ${
            isCompact ? 'h-32' : 'h-full'
        }`}>
            <Link to={`/articles/${article.id}`} className="block">
                <div className={`w-full overflow-hidden ${isCompact ? 'h-20' : 'h-52'}`}>
                    <img 
                        src={article.image_url || 'https://placehold.co/600x400/e2e8f0/475569?text=Gambar'}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                        onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/e2e8f0/475569?text=Error'; }}
                    />
                </div>
            </Link>
            
            <div className={`p-6 flex flex-col flex-grow ${isCompact ? 'py-3' : ''}`}>
                <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold rounded-full px-3 py-1 ${categoryColors[article.category] || 'text-gray-600 bg-gray-100'} flex items-center gap-1`}>
                        {categoryIcons[article.category]} {article.category}
                    </span>
                    {!isCompact && (
                        <div className="flex items-center gap-1 text-slate-400 text-xs">
                            👁️ {article.view_count ? (article.view_count >= 1000 ? (article.view_count / 1000).toFixed(1) + 'k' : article.view_count) : '0'}
                        </div>
                    )}
                </div>
                
                <Link to={`/articles/${article.id}`} className="block flex-grow">
                    <h3 className={`font-bold text-slate-900 dark:text-gray-100 leading-snug group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300 ${
                        isCompact ? 'text-sm line-clamp-2' : 'text-xl line-clamp-3'
                    }`}>
                        {article.title}
                    </h3>
                    
                    {!isCompact && (
                        <p className="mt-2 text-sm text-slate-600 dark:text-gray-300 leading-relaxed line-clamp-3">
                            {article.content.substring(0, 120)}...
                        </p>
                    )}
                </Link>
                
                {!isCompact && (
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-gray-700 flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {(article.author?.name || 'TR').charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-semibold text-slate-800 dark:text-gray-200">{article.author?.name || 'Tim Redaksi'}</p>
                            <p className="text-xs text-slate-500 dark:text-gray-400 flex items-center gap-1">
                                📅 {new Date(article.published_at || article.created_at).toLocaleDateString("id-ID", { 
                                    day: 'numeric', 
                                    month: 'short',
                                    year: 'numeric'
                                })}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const CategorySection = () => (
        <div className="mb-16">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4">Kategori Berita</h2>
                <p className="text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Temukan berita terbaru sesuai kategori yang Anda minati
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {Object.keys(categoryColors).map((category) => (
                    <Link 
                        key={category}
                        to={`/category/${category.toLowerCase()}`}
                        className="group"
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg dark:shadow-gray-900/50 hover:shadow-xl dark:hover:shadow-gray-900/70 transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-teal-200 dark:hover:border-teal-600">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                                {categoryIcons[category]}
                            </div>
                            <h3 className="font-bold text-slate-800 dark:text-gray-200 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                {category}
                            </h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );

    return (
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 min-h-screen font-sans flex flex-col transition-colors duration-300">
            <Navbar />
            
            <main className="flex-grow container mx-auto px-4 md:px-6 py-10">
                {/* Hero Section */}
                {currentPage === 1 && (
                    <>
                        <HeadlineSlider articles={articles} />
                        <CategorySection />
                    </>
                )}

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                                    {currentPage > 1 ? `Berita Terbaru - Halaman ${currentPage}` : 'Berita Terbaru'}
                                </h2>
                                <p className="text-slate-600 dark:text-gray-300">
                                    {currentPage === 1 ? 'Dapatkan informasi terkini dan terpercaya' : `Halaman ${currentPage} dari berita terbaru`}
                                </p>
                            </div>
                            
                            {currentPage === 1 && (
                                <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-semibold">
                                    📰 Semua Berita
                                </div>
                            )}
                        </div>
                        
                        {loading ? (
                            <SkeletonLoader />
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {articles && articles.length > 0 ? (
                                        articles.map(article => (
                                            <ArticleCard key={article.id} article={article} />
                                        ))
                                    ) : (
                                        <div className="col-span-full text-center py-16">
                                            <div className="text-6xl mb-4">📰</div>
                                            <h3 className="text-2xl font-bold text-slate-700 dark:text-gray-300 mb-2">Tidak ada artikel ditemukan</h3>
                                            <p className="text-slate-500 dark:text-gray-400">Coba ubah filter atau kembali nanti</p>
                                        </div>
                                    )}
                                </div>
                                
                                {paginationMeta && paginationMeta.last_page > 1 && (
                                    <div className="mt-12">
                                        <Pagination meta={paginationMeta} onPageChange={handlePageChange} />
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4 space-y-8">
                        <div className="sticky top-24">
                            <TrendingSidebar />
                            
                            <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/50 p-6 border border-slate-100 dark:border-gray-700">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-lg">📰</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Berita Lainnya</h3>
                                        <p className="text-sm text-slate-500 dark:text-gray-400">Artikel menarik lainnya untuk dibaca</p>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    {articles.slice(0, 4).map((article, index) => (
                                        <div key={article.id} className="group">
                                            <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-gray-700 transition-all duration-300 border border-transparent hover:border-slate-200 dark:hover:border-gray-600">
                                                {/* Number Badge */}
                                                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center text-slate-600 dark:text-gray-300 font-bold text-sm group-hover:from-teal-100 group-hover:to-teal-200 dark:group-hover:from-teal-600 dark:group-hover:to-teal-500 group-hover:text-teal-700 dark:group-hover:text-teal-200 transition-all duration-300">
                                                    {index + 1}
                                                </div>
                                                
                                                {/* Article Info */}
                                                <div className="flex-1 min-w-0">
                                                    <Link to={`/articles/${article.id}`} className="block">
                                                        <h4 className="font-semibold text-slate-800 dark:text-gray-200 text-sm leading-tight line-clamp-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                                                            {article.title}
                                                        </h4>
                                                        
                                                        {/* Category & Meta */}
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${categoryColors[article.category] || 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-gray-300'}`}>
                                                                {categoryIcons[article.category]} {article.category}
                                                            </span>
                                                            <span className="text-xs text-slate-400 dark:text-gray-400 flex items-center gap-1">
                                                                📅 {new Date(article.published_at || article.created_at).toLocaleDateString("id-ID", { 
                                                                    day: 'numeric', 
                                                                    month: 'short'
                                                                })}
                                                            </span>
                                                        </div>
                                                    </Link>
                                                </div>
                                                
                                                {/* Hover Arrow */}
                                                <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                                                    <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                                                        <span className="text-white text-xs">→</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Separator */}
                                            {index < 3 && (
                                                <div className="mx-3 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-gray-600 to-transparent"></div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                
                                {/* View All Button */}
                                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-gray-700">
                                    <Link 
                                        to="/articles" 
                                        className="block w-full text-center py-3 px-4 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-gray-700 dark:to-gray-600 hover:from-teal-100 hover:to-teal-200 dark:hover:from-teal-600 dark:hover:to-teal-500 text-slate-700 dark:text-gray-200 hover:text-teal-700 dark:hover:text-teal-200 font-medium rounded-xl transition-all duration-300 border border-slate-200 dark:border-gray-600 hover:border-teal-200 dark:hover:border-teal-500 group"
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            Lihat Semua Berita
                                            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
            
            <Footer />
        </div>
    );
}

export default HomePage;
