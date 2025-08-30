
import React, { useState, useEffect } from 'react';

interface RsvpModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const RsvpModal: React.FC<RsvpModalProps> = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEsc);
            // Reset form on open
            setIsSubmitted(false);
            setEmail('');
            setError(null);
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateEmail(email)) {
            setError('Please enter a valid email address.');
            return;
        }
        setError(null);

        try {
            const existingRsvps = JSON.parse(localStorage.getItem('sabor_rsvps') || '[]');
            if (!existingRsvps.includes(email)) {
                existingRsvps.push(email);
                localStorage.setItem('sabor_rsvps', JSON.stringify(existingRsvps));
            }
            setIsSubmitted(true);
        } catch (err) {
            console.error("Failed to save to localStorage", err);
            setError("Could not save your RSVP. Please try again.");
        }
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 transition-opacity duration-300"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div
                className="relative bg-gray-900 p-8 rounded-lg shadow-2xl w-full max-w-md mx-4 border border-fuchsia-500/50"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-white"
                    aria-label="Close RSVP form"
                >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                    </svg>
                </button>
                
                {isSubmitted ? (
                    <div className="text-center">
                        <h2 className="text-2xl font-display font-bold mb-4">Thank You!</h2>
                        <p className="text-gray-300">You're on the list for future event notifications. We'll be in touch!</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-2xl font-display font-bold mb-2">Get Future Updates</h2>
                        <p className="text-gray-400 mb-6">RSVP to be notified about our next big event.</p>
                        <form onSubmit={handleSubmit} noValidate>
                            <label htmlFor="email" className="sr-only">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your.email@example.com"
                                required
                                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            />
                            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                            <button
                                type="submit"
                                className="mt-4 w-full bg-gradient-to-r from-fuchsia-500 to-orange-500 hover:from-fuchsia-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out font-display tracking-wide"
                            >
                                Notify Me
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default RsvpModal;
