
import React from 'react';
import { TICKET_URL } from '../constants';

const TicketCard: React.FC<{
    tier: string;
    price?: string;
    features: string[];
    ctaText: string;
    isLimited?: boolean;
    isVip?: boolean;
}> = ({ tier, price, features, ctaText, isLimited, isVip }) => {
    return (
        <div className="bg-gray-800 rounded-lg p-8 flex flex-col border-2 border-gray-700 hover:border-fuchsia-500 transition-colors duration-300 relative">
            {isLimited && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Limited Supply
                </div>
            )}
            <h3 className="text-2xl font-display font-bold text-center mb-4">{tier}</h3>
            {price && <p className="text-4xl font-bold text-center mb-6">{price}</p>}
            <ul className="space-y-2 text-gray-300 mb-8 flex-grow">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-green-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
             {isVip ? (
                 <a 
                    href="tel:310-629-7804"
                    data-cta="call-vip"
                    data-section="tickets"
                    className="mt-auto w-full text-center bg-black border-2 border-fuchsia-500 text-fuchsia-400 font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 hover:bg-fuchsia-900/50 transition-all duration-300 ease-in-out font-display tracking-wide"
                >
                    Call: 310-629-7804
                </a>
             ) : (
                <a 
                    href={TICKET_URL}
                    target="_blank" 
                    rel="noopener"
                    data-cta={`buy-${tier.toLowerCase().replace(' ', '-')}`}
                    data-section="tickets"
                    className="mt-auto w-full text-center bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display tracking-wide text-lg"
                >
                    {ctaText}
                </a>
             )}
        </div>
    );
};


const TicketsSection: React.FC = () => {
    return (
        <section className="py-20 bg-gray-900">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl lg:text-5xl font-display uppercase tracking-wide mb-4">Get Your Tickets</h2>
                <p className="max-w-2xl mx-auto text-lg text-gray-300 mb-2">Limited Early Bird supply — prices jump without notice.</p>
                <p className="max-w-2xl mx-auto text-lg text-gray-300 mb-12 font-bold">Gate closes at 9:00 PM sharp — don’t miss the boat.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <TicketCard 
                        tier="Early Bird"
                        features={["Guaranteed Entry", "3-Hour Harbor Cruise", "Access to All 3 Floors"]}
                        ctaText="Buy Early Bird"
                        isLimited
                    />
                     <TicketCard 
                        tier="General Admission"
                        features={["Guaranteed Entry", "3-Hour Harbor Cruise", "Access to All 3 Floors"]}
                        ctaText="Buy GA"
                    />
                     <TicketCard 
                        tier="VIP Bottle Service"
                        features={["Express Entry", "Private VIP Table", "Bottle & Mixer Service", "Best Views of the DJs"]}
                        ctaText="Inquire Now"
                        isVip
                    />
                </div>
            </div>
        </section>
    );
};

export default TicketsSection;
