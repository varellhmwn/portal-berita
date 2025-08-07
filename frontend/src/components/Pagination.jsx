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
                    className={`px-4 py-2 mx-1 rounded-md text-sm font-medium ${
                        page === meta.current_page
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100'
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
                className="px-4 py-2 mx-1 bg-white text-gray-700 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                &laquo; Previous
            </button>

            {/* Tombol Halaman */}
            {renderPageButtons()}

            {/* Tombol Next */}
            <button
                onClick={() => onPageChange(meta.current_page + 1)}
                disabled={meta.current_page === meta.last_page}
                className="px-4 py-2 mx-1 bg-white text-gray-700 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Next &raquo;
            </button>
        </div>
    );
};

export default Pagination;
