import React from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';
import ThemeSelector from '../components/ThemeSelector';
import FloatingThemeToggle from '../components/FloatingThemeToggle';
import ThemeIndicator from '../components/ThemeIndicator';

const ThemeDemoPage = () => {
    const { theme } = useTheme();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-6 py-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Dark Mode Demo
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Demonstrasi fitur dark mode untuk Portal Berita
                    </p>
                    <div className="mt-4">
                        <ThemeIndicator showLabel={true} size="lg" />
                    </div>
                </div>

                {/* Theme Controls Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {/* Theme Toggle */}
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Theme Toggle
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Toggle sederhana antara light dan dark mode
                        </p>
                        <div className="flex justify-center">
                            <ThemeToggle />
                        </div>
                    </div>

                    {/* Theme Selector */}
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Theme Selector
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Dropdown dengan 3 opsi tema
                        </p>
                        <div className="flex justify-center">
                            <ThemeSelector />
                        </div>
                    </div>

                    {/* Theme Indicator */}
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Theme Indicator
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Indikator status tema saat ini
                        </p>
                        <div className="space-y-2">
                            <ThemeIndicator showLabel={true} size="sm" />
                            <ThemeIndicator showLabel={false} size="md" />
                        </div>
                    </div>
                </div>

                {/* Color Palette Section */}
                <div className="card p-6 mb-12">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                        Color Palette
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* Background Colors */}
                        <div className="space-y-2">
                            <h4 className="font-medium text-gray-700 dark:text-gray-300">Backgrounds</h4>
                            <div className="space-y-1">
                                <div className="h-8 bg-white dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700"></div>
                                <div className="h-8 bg-gray-50 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700"></div>
                                <div className="h-8 bg-gray-100 dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-700"></div>
                            </div>
                        </div>

                        {/* Text Colors */}
                        <div className="space-y-2">
                            <h4 className="font-medium text-gray-700 dark:text-gray-300">Text Colors</h4>
                            <div className="space-y-1">
                                <div className="h-8 bg-gray-900 dark:bg-gray-100 rounded flex items-center justify-center text-white dark:text-gray-900 text-xs font-medium">Primary</div>
                                <div className="h-8 bg-gray-700 dark:bg-gray-300 rounded flex items-center justify-center text-white dark:text-gray-700 text-xs font-medium">Secondary</div>
                                <div className="h-8 bg-gray-600 dark:bg-gray-400 rounded flex items-center justify-center text-white dark:text-gray-600 text-xs font-medium">Tertiary</div>
                            </div>
                        </div>

                        {/* Border Colors */}
                        <div className="space-y-2">
                            <h4 className="font-medium text-gray-700 dark:text-gray-300">Borders</h4>
                            <div className="space-y-1">
                                <div className="h-8 bg-white dark:bg-gray-800 rounded border-2 border-gray-200 dark:border-gray-700"></div>
                                <div className="h-8 bg-white dark:bg-gray-800 rounded border-2 border-gray-300 dark:border-gray-600"></div>
                                <div className="h-8 bg-white dark:bg-gray-800 rounded border-2 border-blue-500 dark:border-blue-400"></div>
                            </div>
                        </div>

                        {/* Accent Colors */}
                        <div className="space-y-2">
                            <h4 className="font-medium text-gray-700 dark:text-gray-300">Accents</h4>
                            <div className="space-y-1">
                                <div className="h-8 bg-blue-600 dark:bg-blue-500 rounded"></div>
                                <div className="h-8 bg-green-600 dark:bg-green-500 rounded"></div>
                                <div className="h-8 bg-red-600 dark:bg-red-500 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Component Examples Section */}
                <div className="card p-6 mb-12">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                        Component Examples
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Buttons */}
                        <div>
                            <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-4">Buttons</h4>
                            <div className="space-y-3">
                                <button className="btn-primary">Primary Button</button>
                                <button className="btn-secondary">Secondary Button</button>
                                <button className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                                    Danger Button
                                </button>
                            </div>
                        </div>

                        {/* Form Elements */}
                        <div>
                            <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-4">Form Elements</h4>
                            <div className="space-y-3">
                                <input 
                                    type="text" 
                                    placeholder="Enter text..." 
                                    className="input-field w-full"
                                />
                                <select className="input-field w-full">
                                    <option>Select option</option>
                                    <option>Option 1</option>
                                    <option>Option 2</option>
                                </select>
                                <textarea 
                                    placeholder="Enter description..." 
                                    className="input-field w-full h-20 resize-none"
                                ></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Current Theme Info */}
                <div className="card p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        Current Theme Information
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <p><strong>Current Theme:</strong> <span className="text-blue-600 dark:text-blue-400">{theme}</span></p>
                                <p><strong>System Preference:</strong> <span className="text-green-600 dark:text-green-400">
                                    {window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light'}
                                </span></p>
                            </div>
                            <div>
                                <p><strong>Local Storage:</strong> <span className="text-purple-600 dark:text-purple-400">
                                    {localStorage.getItem('theme') || 'Not set'}
                                </span></p>
                                <p><strong>CSS Class:</strong> <span className="text-orange-600 dark:text-orange-400">
                                    {document.documentElement.classList.contains('dark') ? 'dark' : 'light'}
                                </span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Theme Toggle */}
            <FloatingThemeToggle />
        </div>
    );
};

export default ThemeDemoPage;

