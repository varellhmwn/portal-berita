import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user, token } = useAuth();

    // Jika proses otentikasi masih berjalan (belum ada info user)
    // dan token ada, kita tampilkan "Loading..." untuk mencegah redirect prematur.
    if (token && !user) {
        return <div>Loading...</div>; // Atau komponen spinner yang lebih bagus
    }

    // Jika tidak ada token (belum login), ATAU jika ada user tapi rolenya BUKAN admin
    if (!token || (user && user.role !== 'admin')) {
        // Arahkan ke halaman login atau halaman utama.
        // Pengguna biasa akan dilempar keluar.
        return <Navigate to="/login" />;
    }

    // Jika semua pemeriksaan di atas lolos, berarti pengguna adalah admin.
    // Tampilkan halaman yang dilindungi (dasbor).
    return children;
};

export default ProtectedRoute;
