import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, Eye, Calendar, Youtube } from 'lucide-react';
import { cn } from '../../lib/utils';

const YoutubeContent = () => {
    const [activeTab, setActiveTab] = useState('start'); // 'start', 'deep', 'popular'
    const [currentIndex, setCurrentIndex] = useState(0);

    const categories = [
        { id: 'start', label: 'Start Here', subtitle: 'Essential Foundations' },
        { id: 'deep', label: 'Deep Dives', subtitle: 'Specialized Series' },
        { id: 'popular', label: 'Most Popular', subtitle: 'Viral Insights' }
    ];

    const contentData = {
        start: [
            {
                id: 1,
                title: "The Digital Economy Roadmap 2026",
                desc: "The foundational blueprint for anyone looking to transition from traditional education into the high-leverage digital world.",
                views: "2.4M",
                date: "3 months ago",
                image: "/hero-bg.png",
                tag: "ESSENTIAL"
            },
            {
                id: 2,
                title: "Financial Freedom 101: Student Edition",
                desc: "The absolute basics of money, investing, and psychological warfare against the middle-class trap.",
                views: "5.1M",
                date: "6 months ago",
                image: "/hero-bg.png",
                tag: "FOUNDATION"
            },
            {
                id: 3,
                title: "Breaking Out of the Matrix",
                desc: "How to de-condition your mind from the average and start thinking like a high-ticket authority.",
                views: "3.8M",
                date: "1 year ago",
                image: "/hero-bg.png",
                tag: "MINDSET"
            }
        ],
        deep: [
            {
                id: 4,
                title: "30-Day Mindset Reset Series",
                desc: "A daily breakdown of cognitive habits that are holding you back from reaching your peak performance.",
                views: "1.2M",
                date: "Playlist",
                image: "/hero-bg.png",
                tag: "SERIES"
            },
            {
                id: 5,
                title: "Decoding the 48 Laws of Power",
                desc: "A psychological deep-dive into power dynamics and behavioral influence in the corporate world.",
                views: "900K",
                date: "Playlist",
                image: "/hero-bg.png",
                tag: "DEEP DIVE"
            },
            {
                id: 6,
                title: "AI Media Marketing (AIMM) Mastery",
                desc: "A technical series on how to leverage AI tools to automate your content and monetization systems.",
                views: "1.5M",
                date: "Course Style",
                image: "/hero-bg.png",
                tag: "MASTERCLASS"
            }
        ],
        popular: [
            {
                id: 7,
                title: "How I Built a 6.9M Subscriber Empire",
                desc: "The raw, unfiltered story of my journey, the mistakes I made, and the strategies that actually worked.",
                views: "12M+",
                date: "2 years ago",
                image: "/hero-bg.png",
                tag: "VIRAL"
            },
            {
                id: 8,
                title: "Stop Being Lazy: Final Warning",
                desc: "A blunt awakening for students who are wasting their potential. Actionable psychology to kill procrastination.",
                views: "8.5M",
                date: "1 year ago",
                image: "/hero-bg.png",
                tag: "MUST WATCH"
            },
            {
                id: 9,
                title: "Freelancing is DEAD? (The Truth)",
                desc: "Why traditional freelancing is failing and what you need to do to survive in the age of AI.",
                views: "4.2M",
                date: "4 months ago",
                image: "/hero-bg.png",
                tag: "TRENDING"
            }
        ]
    };

    const currentVideos = contentData[activeTab];

    // Navigation
    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % currentVideos.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + currentVideos.length) % currentVideos.length);

    useEffect(() => {
        setCurrentIndex(0);
    }, [activeTab]);

    const getTransform = () => {
        const desktopTransform = `calc(15vw - (${currentIndex} * (70vw + 24px)))`;
        const mobileTransform = `calc(7.5vw - (${currentIndex} * (85vw + 16px)))`;
        return { desktopTransform, mobileTransform };
    };

    return (
        <section className="relative py-32 bg-black overflow-hidden bg-gradient-to-b from-black via-[#050505] to-black">
            {/* Ambient Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[160px] pointer-events-none" />

            <div className="w-full max-w-[1920px] mx-auto relative z-10">
                
                {/* Header & Tabs */}
                <div className="text-center mb-20 px-6">
                    <motion.h2 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-accent font-black tracking-[0.5em] text-xs uppercase mb-12"
                    >
                        Recommended Viewing
                    </motion.h2>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={cn(
                                    "px-8 py-3 rounded-full font-bold tracking-widest uppercase transition-all duration-300 border text-xs",
                                    activeTab === cat.id 
                                        ? "bg-accent text-black border-accent shadow-neon scale-105" 
                                        : "bg-white/5 text-gray-400 border-white/10 hover:border-accent/40 hover:text-white"
                                )}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Slider Component */}
                <div className="relative w-full overflow-visible">
                    <div 
                        className="flex items-center gap-4 md:gap-6 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform"
                        style={{
                            transform: `translateX(${window.innerWidth < 768 ? getTransform().mobileTransform : getTransform().desktopTransform})` 
                        }}
                    >
                        {currentVideos.map((video, idx) => {
                            const isActive = idx === currentIndex;
                            
                            return (
                                <div 
                                    key={video.id}
                                    className={cn(
                                        "relative shrink-0 w-[85vw] md:w-[70vw] h-[500px] md:h-[450px] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                                        isActive ? 'scale-100 opacity-100 blur-0 z-20' : 'scale-90 opacity-40 blur-[2px] z-10 pointer-events-none'
                                    )}
                                >
                                    <div 
                                        className="w-full h-full rounded-[28px] overflow-hidden flex flex-col md:flex-row relative group"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.03)',
                                            backdropFilter: 'blur(24px) saturate(180%)',
                                            border: '1px solid rgba(255, 255, 255, 0.12)',
                                            boxShadow: '0 8px 60px rgba(0,0,0,0.6)'
                                        }}
                                    >
                                        {/* Image Area */}
                                        <div className="w-full md:w-1/2 h-48 md:h-full relative overflow-hidden bg-black">
                                            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 to-transparent z-10" />
                                            <img src={video.image} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                                            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                <div className="w-20 h-20 rounded-full bg-accent/90 flex items-center justify-center text-black shadow-neon animate-pulse">
                                                    <Play className="w-8 h-8 fill-current" />
                                                </div>
                                            </div>
                                            <div className="absolute top-6 left-6 z-20">
                                                <span className="bg-accent text-black text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase shadow-neon">
                                                    {video.tag}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content Area */}
                                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                                            <div className="flex items-center gap-4 mb-6">
                                                <Youtube className="w-6 h-6 text-accent" />
                                                <div className="h-px flex-1 bg-white/10" />
                                            </div>

                                            <h3 className="text-3xl md:text-5xl font-black text-white mb-6 leading-[0.9] tracking-tighter uppercase italic">
                                                {video.title}
                                            </h3>

                                            <p className="text-gray-400 text-lg mb-8 line-clamp-2 md:line-clamp-3 leading-relaxed font-light italic">
                                                "{video.desc}"
                                            </p>

                                            <div className="flex items-center gap-8 mt-auto pt-6 border-t border-white/5">
                                                <div className="flex items-center gap-2">
                                                    <Eye className="w-4 h-4 text-accent" />
                                                    <span className="text-white/60 text-sm font-bold">{video.views}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-accent" />
                                                    <span className="text-white/60 text-sm font-bold">{video.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Slider Controls */}
                <div className="flex flex-col items-center gap-8 mt-16 px-6">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={prevSlide}
                            className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all duration-500 group"
                        >
                            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        
                        <div className="flex gap-4 px-4 bg-white/5 py-3 rounded-full border border-white/10">
                            {currentVideos.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={cn(
                                        "w-2.5 h-2.5 rounded-full transition-all duration-500",
                                        currentIndex === idx 
                                            ? 'bg-accent w-10 shadow-neon' 
                                            : 'bg-white/20 hover:bg-white/40'
                                    )}
                                />
                            ))}
                        </div>

                        <button 
                            onClick={nextSlide}
                            className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all duration-500 group"
                        >
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <p className="text-white/30 text-xs font-bold tracking-[0.3em] uppercase">
                        Swipe or click to explore the library
                    </p>
                </div>
            </div>
        </section>
    );
};

export default YoutubeContent;
