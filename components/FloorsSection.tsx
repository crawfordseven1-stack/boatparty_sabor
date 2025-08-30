
import React from 'react';
import { Floors } from '../constants';

const FloorsSection: React.FC = () => {
    return (
        <section className="py-20 bg-black">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl lg:text-5xl font-display uppercase tracking-wide mb-4">3 Floors · 3 Vibes</h2>
                 <div className="w-24 h-1 bg-gradient-to-r from-fuchsia-500 to-orange-500 mx-auto mb-12"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {Floors.map((floor) => (
                        <div key={floor.title} className="bg-gray-900 p-8 rounded-lg border border-gray-700 shadow-xl hover:border-fuchsia-500 transition-colors duration-300">
                            <h3 className="text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-orange-400 mb-2">{floor.title}</h3>
                            <p className="text-xl font-bold mb-4">{floor.genre}</p>
                            <p className="text-gray-300">{floor.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FloorsSection;
