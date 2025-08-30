
import React from 'react';
import CountdownTimer from './CountdownTimer';
import { TICKET_URL } from '../constants';

interface HeroProps {
    onWatchVideoClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onWatchVideoClick }) => {
    const eventDate = "2025-10-25T20:00:00-07:00";

    return (
        <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src="/assets/yacht-night.jpg" 
                    alt="Luxury yacht on San Diego Bay at night with city skyline"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            </div>

            <div className="relative z-10 p-6 flex flex-col items-center">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display uppercase tracking-tighter text-shadow-lg shadow-black/50">
                    Día de los Muertos
                </h1>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-display uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-red-500 to-orange-400 mb-4 text-shadow">
                    Boat Party
                </h2>
                
                <p className="font-bold text-lg md:text-xl mb-2">
                    Saturday, October 25, 2025 | San Diego, CA
                </p>
                <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-200 mb-8">
                    Classy, fun & hip Halloween-weekend cruise on a luxury 3-floor yacht.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <a 
                        href={TICKET_URL}
                        target="_blank"
                        rel="noopener"
                        data-cta="get-early-bird-tickets"
                        data-section="hero"
                        className="bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-4 px-10 text-xl rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display tracking-wide"
                    >
                        Get Early Bird Tickets
                    </a>
                    <button
                        onClick={onWatchVideoClick}
                        data-cta="watch-the-vibe"
                        data-section="hero"
                        className="bg-black bg-opacity-50 border-2 border-white text-white font-bold py-4 px-10 text-xl rounded-lg shadow-lg transform hover:scale-105 hover:bg-opacity-70 transition-all duration-300 ease-in-out font-display tracking-wide"
                    >
                        Watch the Vibe
                    </button>
                </div>

                <CountdownTimer targetDate={eventDate} />
            </div>
        </section>
    );
};

export default Hero;
