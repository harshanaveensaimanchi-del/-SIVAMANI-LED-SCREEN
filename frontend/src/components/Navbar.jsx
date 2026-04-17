import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Menu, X } from 'lucide-react';
import logoProfile from '../assets/logo-profile.jpg';

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/plans', label: 'Plans' },
        { to: '/locations', label: 'Locations' },
        { to: '/contact', label: 'Contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white sticky top-0 z-50 border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm">
                            <img
                                src={logoProfile}
                                alt="Sivamani LED Logo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <Link to="/" className="flex flex-col leading-none justify-center" onClick={() => setMobileOpen(false)}>
                            <div className="flex items-baseline">
                                <span className="text-xl md:text-2xl font-black tracking-tight text-black uppercase mr-1">
                                    SIVAMANI
                                </span>
                                <span className="text-xl md:text-2xl font-black tracking-tight text-red-600 uppercase">
                                    LED
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Center: Desktop Menu */}
                    <div className="hidden md:flex space-x-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`text-sm font-bold transition-colors uppercase tracking-wide pb-1 border-b-2 ${
                                    isActive(link.to)
                                        ? 'text-red-600 border-red-600'
                                        : 'text-gray-900 border-transparent hover:text-red-600 hover:border-red-300'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right: Icons */}
                    <div className="flex items-center space-x-4">
                        <Link to="/admin" className="text-gray-900 hover:text-red-600 transition-colors hidden md:block" aria-label="Admin Dashboard">
                            <User className="w-5 h-5" />
                        </Link>

                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden text-gray-900 hover:text-red-600 transition-colors p-1"
                            aria-label="Toggle menu"
                            id="mobile-menu-toggle"
                        >
                            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
                    <div className="px-4 py-4 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wide transition-colors ${
                                    isActive(link.to)
                                        ? 'bg-red-50 text-red-600'
                                        : 'text-gray-900 hover:bg-gray-50 hover:text-red-600'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            to="/admin"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wide text-gray-900 hover:bg-gray-50 hover:text-red-600 transition-colors"
                        >
                            <User className="w-4 h-4" />
                            Admin
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
