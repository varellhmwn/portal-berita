import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/Winni Code.png'; // Pastikan path logo sudah benar

const Footer = () => {
    // Komponen untuk ikon media sosial agar lebih rapi
    const SocialIcon = ({ href, children }) => (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
            {children}
        </a>
    );

    return (
        <footer className="bg-gray-800 text-gray-300">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Kolom Logo dan Deskripsi */}
                    <div className="lg:col-span-1">
                        <Link to="/">
                            <img className="h-12 w-auto bg-white p-2 rounded-md" src={logo} alt="Winni Code Logo" />
                        </Link>
                        <p className="mt-4 text-sm text-gray-400">
                            Portal berita terdepan yang menyajikan informasi akurat dan terkini dari berbagai penjuru dunia.
                        </p>
                    </div>

                    {/* Kolom Tautan Cepat */}
                    <div>
                        <h3 className="text-white font-bold uppercase">Tautan Cepat</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/category/news" className="hover:text-white transition-colors">News</Link></li>
                            <li><Link to="/category/olahraga" className="hover:text-white transition-colors">Olahraga</Link></li>
                            <li><Link to="/category/lifestyle" className="hover:text-white transition-colors">Lifestyle</Link></li>
                        </ul>
                    </div>

                    {/* Kolom Informasi */}
                    <div>
                        <h3 className="text-white font-bold uppercase">Informasi</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Tentang Kami</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Kontak</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a></li>
                        </ul>
                    </div>

                    {/* Kolom Media Sosial */}
                    <div>
                        <h3 className="text-white font-bold uppercase">Ikuti Kami</h3>
                        <div className="flex mt-4 space-x-4">
                            <SocialIcon href="#">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                            </SocialIcon>
                            <SocialIcon href="#">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                            </SocialIcon>
                            <SocialIcon href="#">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.795 2.013 10.148 2 12.315 2zm-1.161 2.043c-1.049.045-1.71.218-2.227.427-.645.248-1.126.584-1.618 1.076-.49.49-.828.973-1.076 1.618-.21.517-.382 1.178-.427 2.227-.045 1.025-.058 1.35-.058 3.659s.013 2.634.058 3.659c.045 1.049.218 1.71.427 2.227.248.645.584 1.126 1.076 1.618.49.49.973.828 1.618 1.076.517.21 1.178.382 2.227.427 1.025.045 1.35.058 3.659.058s2.634-.013 3.659-.058c1.049-.045 1.71-.218 2.227-.427.645-.248 1.126-.584 1.618-1.076.49-.49.828-.973-1.076-1.618.21-.517.382-1.178.427-2.227.045-1.025.058-1.35.058-3.659s-.013-2.634-.058-3.659c-.045-1.049-.218-1.71-.427-2.227-.248-.645-.584-1.126-1.076-1.618-.49-.49-.973-.828-1.618-1.076-.517-.21-1.178-.382-2.227-.427-1.025-.045-1.35-.058-3.659-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" clipRule="evenodd" /></svg>
                            </SocialIcon>
                        </div>
                    </div>
                </div>

                {/* Bagian Copyright */}
                <div className="mt-8 border-t border-gray-700 pt-6 text-center">
                    <p className="text-sm text-gray-400">
                        &copy; 2025 Winni Code. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
