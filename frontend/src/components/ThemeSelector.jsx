import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon, FaDesktop, FaChevronDown } from 'react-icons/fa';

const ThemeSelector = () => {
    const { theme, setThemeMode } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const themes = [
        { id: 'light', name: 'Light', icon: FaSun, description: 'Light theme' },
        { id: 'dark', name: 'Dark', icon: FaMoon, description: 'Dark theme' },
        { id: 'system', name: 'System', icon: FaDesktop, description: 'Follow system preference' }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleThemeChange = (themeId) => {
        if (themeId === 'system') {
            // Remove saved theme to use system preference
            localStorage.removeItem('theme');
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setThemeMode('dark');
            } else {
                setThemeMode('light');
            }
        } else {
            setThemeMode(themeId);
        }
        setIsOpen(false);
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
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                aria-label="Select theme"
            >
                {currentTheme && <currentTheme.icon className="w-4 h-4" />}
                <span className="text-sm font-medium">{currentTheme?.name}</span>
                <FaChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                    {themes.map((themeOption) => {
                        const Icon = themeOption.icon;
                        const isActive = theme === themeOption.id || (theme === 'system' && themeOption.id === 'system');
                        
                        return (
                            <button
                                key={themeOption.id}
                                onClick={() => handleThemeChange(themeOption.id)}
                                className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-150 ${
                                    isActive 
                                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                                        : 'text-gray-700 dark:text-gray-300'
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                <div>
                                    <div className="text-sm font-medium">{themeOption.name}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">{themeOption.description}</div>
                                </div>
                                {isActive && (
                                    <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default ThemeSelector;

