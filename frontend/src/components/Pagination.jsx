import React from 'react';

const Pagination = ({ meta, onPageChange }) => {
    // Jika tidak ada data meta atau hanya ada satu halaman, jangan tampilkan apa-apa
    if (!meta || meta.last_page <= 1) {
        return null;
    }

    // Fungsi untuk membuat tombol halaman
    const renderPageButtons = () => {
        const buttons = [];
        for (let page = 1; page <= meta.last_page; page++) {
            buttons.push(
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`px-4 py-2 mx-1 rounded-md text-sm font-medium transition-colors duration-200 ${
                        page === meta.current_page
                            ? 'bg-blue-600 dark:bg-blue-500 text-white'
                            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                    }`}
                >
                    {page}
                </button>
            );
        }
        return buttons;
    };

    return (
        <div className="flex justify-center items-center mt-8">
            {/* Tombol Previous */}
            <button
                onClick={() => onPageChange(meta.current_page - 1)}
                disabled={meta.current_page === 1}
                className="px-4 py-2 mx-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 dark:border-gray-600 transition-colors duration-200"
            >
                &laquo; Previous
            </button>

            {/* Tombol Halaman */}
            {renderPageButtons()}

            {/* Tombol Next */}
            <button
                onClick={() => onPageChange(meta.current_page + 1)}
                disabled={meta.current_page === meta.last_page}
                className="px-4 py-2 mx-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 dark:border-gray-600 transition-colors duration-200"
            >
                Next &raquo;
            </button>
        </div>
    );
};

export default Pagination;
