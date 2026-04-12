import { Link } from 'react-router-dom';
import { Search, User } from 'lucide-react';
import logoProfile from '../assets/logo-profile.jpg';

const Navbar = () => {
    return (
        <nav className="bg-white sticky top-0 z-50 border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                        {/* Circular Image Icon */}
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm">
                            <img
                                src={logoProfile}
                                alt="Sivamani LED Logo"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Logo Text */}
                        <Link to="/" className="flex flex-col leading-none justify-center">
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

                    {/* Center: Menus */}
                    <div className="hidden md:flex space-x-12">
                        <Link to="/" className="text-gray-900 hover:text-red-600 text-sm font-bold transition-colors uppercase tracking-wide">Home</Link>
                        <Link to="/plans" className="text-gray-900 hover:text-red-600 text-sm font-bold transition-colors uppercase tracking-wide">Plans</Link>
                        <Link to="/contact" className="text-gray-900 hover:text-red-600 text-sm font-bold transition-colors uppercase tracking-wide">Contact</Link>
                    </div>

                    {/* Right: Icons */}
                    <div className="flex items-center space-x-6">
                        <button className="text-gray-900 hover:text-red-600 transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <Link to="/admin" className="text-gray-900 hover:text-red-600 transition-colors">
                            <User className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
