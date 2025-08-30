
import React from 'react';
import { DJs } from '../constants';

const TalentSection: React.FC = () => {
    return (
        <section id="music" className="py-20 bg-gray-900">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl lg:text-5xl font-display uppercase tracking-wide mb-4">Featuring San Diego's Best DJs</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-fuchsia-500 to-orange-500 mx-auto mb-12"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {DJs.map((dj) => (
                        <div key={dj.name} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                            <img src={dj.image} alt={`Portrait of ${dj.name}`} className="w-full h-80 object-cover" loading="lazy" />
                            <div className="p-6">
                                <h3 className="text-2xl font-bold font-display">{dj.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TalentSection;
