
import React from 'react';
import { TICKET_URL } from '../constants';

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <li className="flex justify-between py-3 border-b border-gray-700">
        <span className="font-bold text-gray-300">{label}</span>
        <span className="text-right">{value}</span>
    </li>
);

const CheckListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
     <li className="flex items-start text-left">
        <svg className="w-6 h-6 text-fuchsia-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
        <span>{children}</span>
    </li>
);

const DetailsSection: React.FC = () => {
    return (
        <section id="details" className="py-20 bg-gray-900">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-display uppercase tracking-wide mb-6">Event Details</h2>
                        <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
                            <ul className="text-lg">
                                <DetailItem label="Date" value="Saturday, Oct 25, 2025" />
                                <DetailItem label="Time" value="8:00 PM – 12:00 AM" />
                                <DetailItem label="Boarding" value="8 PM – 9 PM SHARP" />
                                <DetailItem label="Theme" value="Día de los Muertos / Halloween" />
                                <DetailItem label="Floors" value="3 Music Decks" />
                                <DetailItem label="Location" value="San Diego, CA (Dock details after purchase)" />
                                <DetailItem label="Policy" value="21+ Only, No Refunds" />
                            </ul>
                        </div>
                    </div>
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl lg:text-4xl font-display uppercase tracking-wide mb-6">Why This Sells Out Fast</h2>
                         <ul className="space-y-4 text-lg">
                            <CheckListItem>Extremely limited <strong className="text-fuchsia-400">Early Bird Tickets</strong> at the lowest price.</CheckListItem>
                            <CheckListItem>3 curated floors of music for every taste: <strong className="text-fuchsia-400">Bachata, Salsa, Cumbia & Reggaetón</strong>.</CheckListItem>
                            <CheckListItem>Unforgettable <strong className="text-fuchsia-400">San Diego skyline views</strong> from a luxury yacht.</CheckListItem>
                            <CheckListItem>Premium sound, lighting, and production for an immersive experience.</CheckListItem>
                        </ul>
                         <a 
                            href={TICKET_URL}
                            target="_blank"
                            rel="noopener"
                            data-cta="buy-tickets"
                            data-section="details"
                            className="mt-8 inline-block bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-4 px-10 text-xl rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display tracking-wide"
                        >
                            Secure Your Spot
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DetailsSection;
