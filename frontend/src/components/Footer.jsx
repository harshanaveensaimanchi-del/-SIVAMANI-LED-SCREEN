import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#050a14] border-t-2 border-red-600 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Brand */}
                    <div>
                        <div className="flex items-baseline mb-4">
                            <span className="text-2xl font-black text-white uppercase mr-1">SIVAMANI</span>
                            <span className="text-2xl font-black text-red-600 uppercase">LED</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            High-impact LED screen advertising in Markapur. Reach thousands of potential customers daily.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
                        <div className="flex flex-col space-y-3">
                            <Link to="/" className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Home</Link>
                            <Link to="/plans" className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Advertising Plans</Link>
                            <Link to="/locations" className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Our Locations</Link>
                            <Link to="/contact" className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">Contact Us</Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h3>
                        <div className="space-y-3">
                            <a href="tel:9866804074" className="flex items-center gap-3 text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">
                                <Phone className="w-4 h-4 text-red-500" />
                                +91 98668 04074
                            </a>
                            <a
                                href="https://wa.me/919866804074"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-gray-400 hover:text-green-400 text-sm font-medium transition-colors"
                            >
                                <MessageCircle className="w-4 h-4 text-green-500" />
                                WhatsApp Us
                            </a>
                            <div className="flex items-start gap-3 text-gray-400 text-sm font-medium">
                                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                                <span>Markapur, Andhra Pradesh – 523316</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-10 pt-6 text-center">
                    <p className="text-gray-500 text-sm font-medium">
                        &copy; {new Date().getFullYear()} Sivamani <span className="text-red-600 font-bold">LED</span> Screen Ads. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
