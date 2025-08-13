import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon, FaDesktop } from 'react-icons/fa';

const FloatingThemeToggle = () => {
    const { theme, setThemeMode } = useTheme();
    const [isExpanded, setIsExpanded] = useState(false);

    const themes = [
        { id: 'light', name: 'Light', icon: FaSun, color: 'text-yellow-500' },
        { id: 'dark', name: 'Dark', icon: FaMoon, color: 'text-blue-400' },
        { id: 'system', name: 'System', icon: FaDesktop, color: 'text-green-500' }
    ];

    const handleThemeChange = (themeId) => {
        if (themeId === 'system') {
            localStorage.removeItem('theme');
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setThemeMode('dark');
            } else {
                setThemeMode('light');
            }
        } else {
            setThemeMode(themeId);
        }
        setIsExpanded(false);
    };

    const getCurrentThemeInfo = () => {
        if (theme === 'system') {
            const systemTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            return themes.find(t => t.id === systemTheme);
        }
        return themes.find(t => t.id === theme);
    };

    const currentTheme = getCurrentThemeInfo();

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Main toggle button */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-14 h-14 bg-white dark:bg-gray-800 rounded-full shadow-lg dark:shadow-gray-900/50 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                aria-label="Theme options"
            >
                {currentTheme && (
                    <currentTheme.icon className={`w-6 h-6 ${currentTheme.color}`} />
                )}
            </button>

            {/* Theme options */}
            {isExpanded && (
                <div className="absolute bottom-16 right-0 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl dark:shadow-gray-900/50 border border-gray-200 dark:border-gray-700 py-2 min-w-[160px]">
                    {themes.map((themeOption) => {
                        const Icon = themeOption.icon;
                        const isActive = theme === themeOption.id || (theme === 'system' && themeOption.id === 'system');
                        
                        return (
                            <button
                                key={themeOption.id}
                                onClick={() => handleThemeChange(themeOption.id)}
                                className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 ${
                                    isActive 
                                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                                        : 'text-gray-700 dark:text-gray-300'
                                }`}
                            >
                                <Icon className={`w-4 h-4 ${themeOption.color}`} />
                                <span className="text-sm font-medium">{themeOption.name}</span>
                                {isActive && (
                                    <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Backdrop to close when clicking outside */}
            {isExpanded && (
                <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsExpanded(false)}
                />
            )}
        </div>
    );
};

export default FloatingThemeToggle;

