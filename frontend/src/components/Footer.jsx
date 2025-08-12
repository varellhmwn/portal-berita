import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/Winni Code.png'; 

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-4">
                        <Link to="/">
                            <img className="h-12 w-auto bg-white p-2 rounded-md" src={logo} alt="Winni Code Logo" />
                        </Link>
                        <p className="mt-4 text-sm max-w-xs">
                            Menyajikan informasi terkini dengan presisi dan integritas untuk mencerahkan hari Anda.
                        </p>
                    </div>
                    
                    <div className="md:col-span-2">
                        <h3 className="text-white font-semibold uppercase tracking-wider">Kategori</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/category/politik" className="hover:text-white transition-colors">Politik</Link></li>
                            <li><Link to="/category/olahraga" className="hover:text-white transition-colors">Olahraga</Link></li>
                            <li><Link to="/category/edukasi" className="hover:text-white transition-colors">Edukasi</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h3 className="text-white font-semibold uppercase tracking-wider">Perusahaan</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Tentang Kami</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Kontak</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Karir</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h3 className="text-white font-semibold uppercase tracking-wider">Berlangganan Newsletter</h3>
                        <p className="mt-4 text-sm">Dapatkan berita pilihan langsung di email Anda.</p>
                        <form className="mt-4 flex">
                            <input 
                                type="email" 
                                placeholder="Email Anda" 
                                className="w-full px-4 py-2 rounded-l-md bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                            <button type="submit" className="bg-teal-600 text-white font-semibold px-4 py-2 rounded-r-md hover:bg-teal-700 transition-colors">
                                Daftar
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <p className="text-sm">
                        &copy; {new Date().getFullYear()} Winni Code. Seluruh Hak Cipta Dilindungi.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;