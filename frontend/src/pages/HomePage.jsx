import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';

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
            setArticles(response.data.data);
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

    // --- Komponen UI Desain Baru ---

    const ArticleCardSkeleton = () => (
        <div className="bg-white rounded-xl shadow-md animate-pulse">
            <div className="w-full h-48 bg-slate-200 rounded-t-xl"></div>
            <div className="p-5 space-y-4">
                <div className="w-1/4 h-4 bg-slate-200 rounded"></div>
                <div className="w-3/4 h-6 bg-slate-200 rounded"></div>
            </div>
        </div>
    );

    const HeadlineSectionSkeleton = () => (
        <div className="mb-10 grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-[600px] animate-pulse">
            <div className="md:col-span-2 md:row-span-2 bg-slate-200 rounded-xl"></div>
            <div className="md:col-span-2 md:row-span-1 bg-slate-200 rounded-xl"></div>
            <div className="md:col-span-2 md:row-span-1 bg-slate-200 rounded-xl"></div>
        </div>
    );

    const categoryColors = {
        News: 'bg-sky-500',
        Edukasi: 'bg-emerald-500',
        Olahraga: 'bg-rose-500',
        Lifestyle: 'bg-purple-500',
        Properti: 'bg-amber-500',
        Travel: 'bg-teal-500',
    };
    
    const ArticleSlider = ({ articles, className, titleSize = 'text-2xl', autoPlay = true, playOnHover = false }) => {
        const [activeIndex, setActiveIndex] = useState(0);
        const [isHovering, setIsHovering] = useState(false);

        const handleNext = useCallback(() => {
            setActiveIndex((prev) => (prev + 1) % articles.length);
        }, [articles.length]);

        const handlePrev = () => {
            setActiveIndex((prev) => (prev - 1 + articles.length) % articles.length);
        };

        useEffect(() => {
            if ((autoPlay && !playOnHover) || (playOnHover && isHovering)) {
                const interval = setInterval(handleNext, 5000);
                return () => clearInterval(interval);
            }
        }, [autoPlay, playOnHover, isHovering, handleNext]);

        if (!articles || articles.length === 0) {
            return <div className={`bg-slate-200 rounded-2xl ${className}`}></div>;
        }

        return (
            <div 
                className={`relative group rounded-2xl overflow-hidden shadow-lg ${className}`}
                onMouseEnter={() => playOnHover && setIsHovering(true)}
                onMouseLeave={() => playOnHover && setIsHovering(false)}
            >
                {articles.map((article, index) => (
                    <div key={article.id} className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}>
                        <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 w-full p-6">
                            <span className={`text-white ${categoryColors[article.category] || 'bg-slate-500'} px-3 py-1 text-xs font-bold rounded-full uppercase`}>{article.category}</span>
                            <Link to={`/articles/${article.id}`}>
                                <h2 className={`text-white font-bold mt-2 leading-tight drop-shadow-lg hover:underline ${titleSize}`}>{article.title}</h2>
                            </Link>
                        </div>
                    </div>
                ))}
                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button onClick={handlePrev} className="bg-white/30 text-white p-2 rounded-full hover:bg-white/50 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg></button>
                    <button onClick={handleNext} className="bg-white/30 text-white p-2 rounded-full hover:bg-white/50 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg></button>
                </div>
            </div>
        );
    };

    const HeadlineSection = ({ articles }) => {
        if (!articles || articles.length < 7) return null;
        const mainSliderArticles = articles.slice(0, 3);
        const secondarySlider1Articles = articles.slice(3, 5);
        const secondarySlider2Articles = articles.slice(5, 7);

        return (
            <div className="mb-12 grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-[400px] md:h-[600px]">
                <ArticleSlider 
                    articles={mainSliderArticles} 
                    className="md:col-span-2 md:row-span-2" 
                    titleSize="text-4xl"
                    autoPlay={true}
                />
                <ArticleSlider 
                    articles={secondarySlider1Articles} 
                    className="md:col-span-2 md:row-span-1"
                    titleSize="text-2xl"
                    playOnHover={true}
                />
                <ArticleSlider 
                    articles={secondarySlider2Articles} 
                    className="md:col-span-2 md:row-span-1"
                    titleSize="text-2xl"
                    playOnHover={true}
                />
            </div>
        );
    };

    const ArticleCard = ({ article }) => (
        <Link to={`/articles/${article.id}`} className="block group overflow-hidden bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out">
            <div className="w-full h-48 bg-slate-200 overflow-hidden rounded-t-xl">
                <img 
                    src={article.image_url || 'https://placehold.co/600x400/e2e8f0/475569?text=Gambar'}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                    onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/e2e8f0/475569?text=Error'; }}
                />
            </div>
            <div className="p-5">
                <span className={`text-white ${categoryColors[article.category] || 'bg-slate-500'} px-3 py-1 text-xs font-bold rounded-full uppercase`}>{article.category}</span>
                <h3 className="font-bold text-lg text-slate-800 mt-3 group-hover:text-teal-600 transition-colors duration-300">{article.title}</h3>
            </div>
        </Link>
    );

    
    return (
        <div className="bg-slate-100 dark:bg-slate-900 min-h-screen font-sans flex flex-col transition-colors duration-300">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 md:px-6 py-10">
                {loading && currentPage === 1 ? <HeadlineSectionSkeleton /> : (currentPage === 1 && <HeadlineSection articles={articles} />)}

                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6 border-t-2 border-slate-200 dark:border-slate-700 pt-8">
                    {currentPage > 1 ? `Halaman ${currentPage}` : 'Berita Lainnya'}
                </h1>
                
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(9)].map((_, i) => <ArticleCardSkeleton key={i} />)}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articles && articles.length > 0 ? (
                                articles.map(article => (
                                    <ArticleCard key={article.id} article={article} />
                                ))
                            ) : (
                                <p className="text-center text-slate-500 col-span-full">Tidak ada artikel ditemukan.</p>
                            )}
                        </div>
                        <Pagination meta={paginationMeta} onPageChange={handlePageChange} />
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}

export default HomePage;
