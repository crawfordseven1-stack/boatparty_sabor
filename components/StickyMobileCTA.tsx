
import React from 'react';
import { TICKET_URL } from '../constants';

const StickyMobileCTA: React.FC = () => {
    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-black bg-opacity-80 backdrop-blur-sm p-3 z-40 border-t border-gray-700">
            <a 
                href={TICKET_URL}
                target="_blank" 
                rel="noopener"
                data-cta="grab-early-bird-tickets"
                data-section="sticky-mobile-cta"
                className="w-full text-center block bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out font-display tracking-wide"
            >
                Grab Early Bird Tickets
            </a>
        </div>
    );
};

export default StickyMobileCTA;
