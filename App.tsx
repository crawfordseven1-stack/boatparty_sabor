
import React, { useState, useEffect } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import TalentSection from './components/TalentSection';
import FloorsSection from './components/FloorsSection';
import TicketsSection from './components/TicketsSection';
import GallerySection from './components/GallerySection';
import DetailsSection from './components/DetailsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';
import VideoModal from './components/VideoModal';
import RsvpModal from './components/RsvpModal';

const App: React.FC = () => {
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    const [isRsvpModalOpen, setIsRsvpModalOpen] = useState(false);

    useEffect(() => {
        const handleAnalyticsClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            const ctaElement = target.closest('[data-cta]');

            if (ctaElement) {
                const cta = ctaElement.getAttribute('data-cta');
                const section = ctaElement.getAttribute('data-section');
                console.log({
                    message: "Analytics Event: CTA Clicked",
                    cta,
                    section,
                });
            }
        };

        window.addEventListener('click', handleAnalyticsClick);

        return () => {
            window.removeEventListener('click', handleAnalyticsClick);
        };
    }, []);

    return (
        <div className="bg-black">
            <AnnouncementBar />
            <Header />
            <main>
                <Hero onWatchVideoClick={() => setIsVideoModalOpen(true)} />
                <TalentSection />
                <FloorsSection />
                <TicketsSection />
                <GallerySection onWatchVideoClick={() => setIsVideoModalOpen(true)} />
                <DetailsSection />
                <FaqSection />
            </main>
            <Footer onRsvpClick={() => setIsRsvpModalOpen(true)} />
            <StickyMobileCTA />
            <VideoModal isOpen={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)} />
            <RsvpModal isOpen={isRsvpModalOpen} onClose={() => setIsRsvpModalOpen(false)} />
        </div>
    );
};

export default App;