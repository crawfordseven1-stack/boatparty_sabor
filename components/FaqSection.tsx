
import React, { useState } from 'react';
import { FaqData } from '../constants';

interface FaqItemProps {
    item: { question: string; answer: string };
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-700">
            <h3>
                <button
                    onClick={onClick}
                    aria-expanded={isOpen}
                    className="flex justify-between items-center w-full py-5 text-left text-xl font-bold"
                >
                    <span>{item.question}</span>
                    <svg
                        className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
            </h3>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="pb-5 pr-4 text-gray-300">
                    <p>{item.answer}</p>
                </div>
            </div>
        </div>
    );
};

const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-black">
            <div className="container mx-auto px-6 max-w-3xl">
                <h2 className="text-center text-4xl lg:text-5xl font-display uppercase tracking-wide mb-12">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {FaqData.map((item, index) => (
                        <FaqItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
