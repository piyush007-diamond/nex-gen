import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const YoutubeVision = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 0.9", "end 0.2"]
    });

    const visionText = [
        { word: "Bridging", style: "sans" },
        { word: "the", style: "sans" },
        { word: "gap", style: "sans" },
        { word: "between", style: "sans" },
        { word: "traditional", style: "sans" },
        { word: "education", style: "sans" },
        { word: "and", style: "sans" },
        { word: "the", style: "sans" },
        { word: "digital", style: "sans" },
        { word: "economy.", style: "sans" },
        { word: "We", style: "sans" },
        { word: "transform", style: "serif" },
        { word: "seekers", style: "serif" },
        { word: "into", style: "serif" },
        { word: "authorities", style: "serif" },
        { word: "by", style: "sans" },
        { word: "engineering", style: "sans" },
        { word: "systems", style: "sans" },
        { word: "that", style: "sans" },
        { word: "empower", style: "sans" },
        { word: "you", style: "sans" },
        { word: "to", style: "sans" },
        { word: "lead,", style: "serif" },
        { word: "monetize,", style: "serif" },
        { word: "and", style: "serif" },
        { word: "scale.", style: "serif" },
        { word: "because", style: "sans" },
        { word: "the", style: "sans" },
        { word: "future", style: "sans" },
        { word: "of", style: "sans" },
        { word: "growth", style: "sans" },
        { word: "isn't", style: "sans" },
        { word: "just", style: "sans" },
        { word: "about", style: "sans" },
        { word: "effort,", style: "sans" },
        { word: "it's", style: "sans" },
        { word: "about", style: "sans" },
        { word: "leveraging", style: "sans" },
        { word: "psychology,", style: "serif" },
        { word: "skills,", style: "serif" },
        { word: "and", style: "serif" },
        { word: "artificial", style: "serif" },
        { word: "intelligence", style: "serif" },
        { word: "to", style: "sans" },
        { word: "design", style: "serif" },
        { word: "your", style: "serif" },
        { word: "own", style: "serif" },
        { word: "freedom.", style: "serif" }
    ];

    return (
        <section ref={containerRef} className="bg-black py-40 flex flex-col items-center px-6 min-h-[180vh] relative">
            <div className="sticky top-[20%] w-full max-w-5xl text-center text-white">
                <div className="flex flex-wrap justify-center gap-x-4 md:gap-x-5 gap-y-3 md:gap-y-5">
                    {visionText.map((item, index) => {
                        const start = index / visionText.length;
                        const globalStart = start * 0.45;
                        return (
                            <Word 
                                key={index} 
                                progress={scrollYProgress} 
                                range={[globalStart, globalStart + 0.1]} 
                                isSerif={item.style === 'serif'}
                            >
                                {item.word}
                            </Word>
                        );
                    })}
                </div>
            </div>
            {/* Subtle Gradient Glow */}
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />
        </section>
    );
};

const Word = ({ children, progress, range, isSerif }) => {
    // Cumulative opacity (passed words stay bright)
    const opacity = useTransform(progress, range, [0.15, 1]);
    const scale = useTransform(progress, range, [0.98, 1.02]);
    const color = useTransform(progress, range, [
        "rgba(255,255,255,0.15)", 
        isSerif ? "#00F7FF" : "#FFFFFF"
    ]);

    return (
        <motion.span
            style={{ opacity, scale, color }}
            className={`
                text-2xl md:text-5xl font-black leading-tight
                ${isSerif ? 'font-instrument-serif italic' : 'font-sans uppercase tracking-tighter'}
            `}
        >
            {children}
        </motion.span>
    );
};

export default YoutubeVision;
