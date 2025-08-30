
import React from 'react';
import { TICKET_URL } from '../constants';

interface FooterProps {
    onRsvpClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onRsvpClick }) => {
    return (
        <footer className="bg-gray-900 border-t-4 border-fuchsia-500">
            <div className="container mx-auto px-6 py-12 text-center">
                <a href="#" className="inline-block mb-6">
                    <img className="h-16 w-auto" src="/assets/logo-sabor.png" alt="Sabor on the Bay Logo" />
                </a>
                <p className="font-display uppercase text-2xl tracking-wide mb-2">
                    Día de los Muertos Boat Party
                </p>
                <p className="text-gray-400 mb-8">
                    Saturday, October 25, 2025 | San Diego, CA
                </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a 
                        href={TICKET_URL}
                        target="_blank"
                        rel="noopener"
                        data-cta="buy-tickets"
                        data-section="footer"
                        className="inline-block bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-4 px-10 text-xl rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display tracking-wide"
                    >
                        Get Your Tickets Now
                    </a>
                    <button
                        onClick={onRsvpClick}
                        data-cta="rsvp-for-updates"
                        data-section="footer"
                        className="inline-block bg-transparent border-2 border-gray-500 text-gray-300 hover:bg-gray-800 hover:border-gray-400 font-bold py-4 px-10 text-xl rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display tracking-wide"
                    >
                        RSVP for Updates
                    </button>
                </div>
                <p className="text-gray-500 text-sm mt-12">
                    © {new Date().getFullYear()} Sabor on the Bay. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;