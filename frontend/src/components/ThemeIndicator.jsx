import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon, FaDesktop, FaCheck } from 'react-icons/fa';

const ThemeIndicator = ({ showLabel = true, size = 'sm' }) => {
    const { theme } = useTheme();

    const getThemeInfo = () => {
        switch (theme) {
            case 'light':
                return {
                    icon: FaSun,
                    name: 'Light Mode',
                    color: 'text-yellow-500',
                    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
                    borderColor: 'border-yellow-200 dark:border-yellow-800'
                };
            case 'dark':
                return {
                    icon: FaMoon,
                    name: 'Dark Mode',
                    color: 'text-blue-400',
                    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
                    borderColor: 'border-blue-200 dark:border-blue-800'
                };
            case 'system':
                return {
                    icon: FaDesktop,
                    name: 'System Theme',
                    color: 'text-green-500',
                    bgColor: 'bg-green-50 dark:bg-green-900/20',
                    borderColor: 'border-green-200 dark:border-green-800'
                };
            default:
                return {
                    icon: FaSun,
                    name: 'Light Mode',
                    color: 'text-gray-500',
                    bgColor: 'bg-gray-50 dark:bg-gray-900/20',
                    borderColor: 'border-gray-200 dark:border-gray-800'
                };
        }
    };

    const themeInfo = getThemeInfo();
    const Icon = themeInfo.icon;

    const sizeClasses = {
        xs: 'text-xs px-2 py-1',
        sm: 'text-sm px-3 py-1.5',
        md: 'text-base px-4 py-2',
        lg: 'text-lg px-5 py-2.5'
    };

    return (
        <div className={`inline-flex items-center space-x-2 ${themeInfo.bgColor} ${themeInfo.borderColor} border rounded-full ${sizeClasses[size]} transition-all duration-200`}>
            <Icon className={`${themeInfo.color} ${size === 'xs' ? 'w-3 h-3' : size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'}`} />
            {showLabel && (
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {themeInfo.name}
                </span>
            )}
            <FaCheck className={`${themeInfo.color} ${size === 'xs' ? 'w-3 h-3' : size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'}`} />
        </div>
    );
};

export default ThemeIndicator;

