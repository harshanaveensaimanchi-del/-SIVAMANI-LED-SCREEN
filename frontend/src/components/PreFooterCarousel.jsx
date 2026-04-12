import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import preFooter1 from '../assets/pre-footer-1.jpg';
import preFooter2 from '../assets/pre-footer-2.jpg';

const PreFooterCarousel = () => {
    const images = [preFooter1, preFooter2];
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === images.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    // Auto-slide functionality
    useEffect(() => {
        const slideInterval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(slideInterval);
    }, [currentIndex]);

    return (
        <section className="bg-white py-12 border-t border-gray-100">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-2xl font-bold text-center mb-8 text-gray-900 uppercase tracking-tight">
                    Sivamani LED <span className="text-red-600">Highlights</span>
                </h2>

                {/* Carousel Container */}
                <div className="relative group w-full rounded-xl overflow-hidden shadow-xl border border-gray-100 bg-white">

                    {/* Image Container - Height auto to fit content fully */}
                    <div className="w-full flex justify-center bg-gray-50">
                        <img
                            src={images[currentIndex]}
                            alt={`Sivamani LED Gallery ${currentIndex + 1}`}
                            className="w-full h-auto object-contain max-h-[80vh]"
                            style={{ display: 'block' }}
                        />
                    </div>

                    {/* Left Arrow - Centered vertically relative to the container */}
                    <div
                        onClick={prevSlide}
                        className="hidden group-hover:flex absolute top-1/2 -translate-y-1/2 left-4 w-12 h-12 bg-black/50 hover:bg-black/80 text-white rounded-full items-center justify-center cursor-pointer transition-all z-20"
                    >
                        <ChevronLeft size={28} />
                    </div>

                    {/* Right Arrow */}
                    <div
                        onClick={nextSlide}
                        className="hidden group-hover:flex absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 bg-black/50 hover:bg-black/80 text-white rounded-full items-center justify-center cursor-pointer transition-all z-20"
                    >
                        <ChevronRight size={28} />
                    </div>

                    {/* Dots Overlay */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                        {images.map((_, slideIndex) => (
                            <div
                                key={slideIndex}
                                onClick={() => setCurrentIndex(slideIndex)}
                                className={`transition-all duration-300 w-2.5 h-2.5 rounded-full cursor-pointer shadow-sm ${currentIndex === slideIndex ? "bg-red-500 scale-110" : "bg-white/80 hover:bg-white"
                                    }`}
                            ></div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PreFooterCarousel;
