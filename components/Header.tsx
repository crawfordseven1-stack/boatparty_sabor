
import React from 'react';
import { TICKET_URL } from '../constants';

const Header: React.FC = () => {
    const navLinks = [
        { href: "#music", text: "Music & Floors" },
        { href: "#gallery", text: "Photos & Video" },
        { href: "#details", text: "Details" },
        { href: "#faq", text: "FAQ" },
    ];

    return (
        <header className="sticky top-0 z-50 bg-black bg-opacity-80 backdrop-blur-sm shadow-lg shadow-fuchsia-500/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="#" aria-label="Sabor on the Bay Home">
                            <img className="h-12 w-auto" src="/assets/logo-sabor.png" alt="Sabor on the Bay Logo" />
                        </a>
                    </div>
                    <nav className="hidden lg:flex lg:space-x-8">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="text-gray-300 hover:text-white transition-colors duration-300 font-medium text-sm uppercase tracking-wider">
                                {link.text}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center">
                        <a 
                            href={TICKET_URL}
                            target="_blank" 
                            rel="noopener"
                            data-cta="buy-tickets"
                            data-section="header"
                            className="bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out font-display tracking-wide"
                        >
                            Buy Tickets
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
