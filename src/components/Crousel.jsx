// src/components/HeroCarousel.jsx

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

import hero1 from "../assets/HeroImg1.png";
import hero2 from "../assets/HeroImg2.png";
import hero3 from "../assets/HeroImg3.png";

// 1. Import your new wrapper component
import AnimateOnLoad from "./AnimateOnLoad";

const slides = [hero1, hero2, hero3];

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-play timer (no changes)
    useEffect(() => {
        const timer = setTimeout(() => {
            const nextSlide = (currentSlide + 1) % slides.length;
            setCurrentSlide(nextSlide);
        }, 5000);

        return () => clearTimeout(timer);
    }, [currentSlide]);

    const goToSlide = (slideIndex) => setCurrentSlide(slideIndex);

    return (
        <>
            {/* 2. Use AnimateOnLoad instead of motion.div */}
            <AnimateOnLoad
                // 3. Pass the original styling via the className prop
                className="relative w-[95vw] h-[45vh] md:h-[60vh] lg:h-[80vh] mx-auto overflow-hidden rounded-xl"
            >
                {/* The carousel's internal structure is now the 'children' */}
                <div
                    className="flex w-full h-full transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {slides.map((slideImage, index) => (
                        <div key={index} className="relative flex-shrink-0 w-full h-full">
                            {/* This animation is specific to the carousel, so it stays */}
                            <motion.img
                                key={index}
                                src={slideImage}
                                alt={`Slide ${index + 1}`}
                                className="object-cover w-full h-full"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: currentSlide === index ? 1 : 0.4 }}
                                transition={{ duration: 0.8 }}
                            />
                        </div>
                    ))}
                </div>
            </AnimateOnLoad>

            {/* Dots navigation (no changes) */}
            <div className="flex justify-center space-x-2 py-4">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${currentSlide === index ? "bg-black scale-125" : "bg-gray-400"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    ></button>
                ))}
            </div>
        </>
    );
};

export default HeroCarousel;