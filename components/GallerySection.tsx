import React from 'react';

interface GalleryProps {
    onWatchVideoClick: () => void;
}

const galleryImages = [
    { src: "/assets/flyer-muertos.jpg", alt: "Dia de los Muertos Boat Party Flyer" },
    { src: "https://picsum.photos/seed/party/800/800", alt: "Guests dancing on the yacht deck" },
    { src: "https://picsum.photos/seed/costumes/800/800", alt: "Guests in creative Día de los Muertos costumes" },
    { src: "https://picsum.photos/seed/band/800/800", alt: "Live band performing for the crowd" },
];


const GallerySection: React.FC<GalleryProps> = ({ onWatchVideoClick }) => {
    return (
        <section id="gallery" className="py-20 bg-black">
            <div className="container mx-auto px-6">
                <h2 className="text-center text-4xl lg:text-5xl font-display uppercase tracking-wide mb-4">Photos & Video</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-fuchsia-500 to-orange-500 mx-auto mb-12"></div>
                
                {/* Video Player Thumbnail */}
                <div 
                    className="mb-8 rounded-lg overflow-hidden shadow-2xl group cursor-pointer relative" 
                    onClick={onWatchVideoClick}
                    data-cta="watch-the-vibe"
                    data-section="gallery"
                >
                   <img src="/assets/yacht-night.jpg" alt="Sabor on the Bay Yacht Party at night with San Diego skyline" className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform">
                            <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
                            </svg>
                        </div>
                    </div>
                     <div className="absolute bottom-0 left-0 p-6 md:p-8">
                        <h3 className="text-white text-2xl md:text-3xl font-display uppercase">Watch The Vibe</h3>
                        <p className="text-gray-200 hidden sm:block">See what a night with Sabor on the Bay feels like.</p>
                    </div>
                </div>

                {/* Photo Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {galleryImages.map((image, index) => (
                        <div key={index} className="relative rounded-lg overflow-hidden shadow-lg group transform hover:scale-105 transition-transform duration-300">
                             <img src={image.src} alt={image.alt} className="w-full h-full object-cover aspect-square" loading="lazy" />
                             <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GallerySection;
