import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/axiosConfig';

const TrendingSidebar = () => {
    const [trending, setTrending] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                setLoading(true);
                const response = await apiClient.get('/articles/trending');
                setTrending(response.data);
            } catch (error) {
                console.error("Gagal mengambil berita trending:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTrending();
    }, []);

    const Skeleton = () => (
        <div className="space-y-4 animate-pulse">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                    <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 border-b-2 border-teal-500 pb-2">
                Berita Terpopuler
            </h2>
            {loading ? <Skeleton /> : (
                <ul className="space-y-5">
                    {trending.map((article, index) => (
                        <li key={article.id}>
                            <Link to={`/articles/${article.id}`} className="group">
                                <div className="flex items-center justify-between mb-1">
                                    <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">#{index + 1} Trending</p>
                                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                        👁️ {article.view_count ? (article.view_count >= 1000 ? (article.view_count / 1000).toFixed(1) + 'k' : article.view_count) : '0'}
                                    </span>
                                </div>
                                <h3 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                    {article.title}
                                </h3>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TrendingSidebar;