import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Star, Users } from 'lucide-react';
import { allCourses } from '../../data/coursesData';

const CourseSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Circular navigation logic
  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % allCourses.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + allCourses.length) % allCourses.length);
  };

  // Calculate track transform to center the active card
  // Active card width: 70vw (md), 85vw (sm)
  // Gap: 24px (1.5rem)
  const getTransform = () => {
    // We want the active card centered.
    // Center of screen = 50vw.
    // Center of active card = width / 2.
    // Offset to start of active card = 50vw - (width / 2).
    // Total shift = Offset - (index * (width + gap)).
    
    // Using CSS calc for responsiveness:
    // calc(50vw - (70vw * index) - (24px * index) - 35vw) 
    // Simplified: calc(15vw - (index * (70vw + 24px)))
    
    // For mobile (85vw width):
    // calc(50vw - (85vw * index) - (16px * index) - 42.5vw) => 7.5vw
    
    const desktopTransform = `calc(15vw - (${currentIndex} * (70vw + 24px)))`;
    const mobileTransform = `calc(7.5vw - (${currentIndex} * (85vw + 16px)))`;
    
    return { desktopTransform, mobileTransform };
  };

  return (
    <section id="courses" className="relative py-24 bg-black overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1920px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent font-black tracking-[0.5em] text-xs uppercase mb-4"
          >
            The Solution
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold uppercase"
          >
            OUR <span className="text-transparent" style={{ WebkitTextStroke: '1px #00F7FF' }}>COURSES</span>
          </motion.h3>
        </div>

        {/* Carousel Track */}
        <div className="relative w-full overflow-visible">
          <div 
            className="flex items-center gap-4 md:gap-6 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform"
            style={{
              transform: `translateX(${window.innerWidth < 768 ? getTransform().mobileTransform : getTransform().desktopTransform})` 
            }}
          >
            {allCourses.map((course, idx) => {
              const isActive = idx === currentIndex;
              
              return (
                <div 
                  key={course.id}
                  className={`
                    relative shrink-0 w-[85vw] md:w-[70vw] h-[550px] md:h-[500px] 
                    transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
                    ${isActive ? 'scale-100 opacity-100 blur-0 z-20' : 'scale-90 opacity-40 blur-[2px] z-10 pointer-events-none grayscale-[50%]'}
                  `}
                >
                  {/* Hero Glass Card */}
                  <div 
                    className="w-full h-full rounded-[28px] overflow-hidden flex flex-col md:flex-row relative group"
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      backdropFilter: 'blur(24px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      boxShadow: '0 8px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)'
                    }}
                  >
                    {/* Left: Image (50%) */}
                    <div className="w-full md:w-1/2 h-48 md:h-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[rgba(255,255,255,0.03)] z-10" />
                      {/* Dark overlay on mobile to make text readable if overlapping, but here we stack */}
                      
                      <img 
                        src={course.image} 
                        alt={course.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      
                      {/* Mobile Badge */}
                      <div className="absolute top-4 left-4 md:hidden z-20">
                         <span className="bg-accent text-black text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                            MASTERCLASS
                          </span>
                      </div>
                    </div>

                    {/* Right: Content (50%) */}
                    <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center relative">
                      {/* Desktop Badge */}
                      <span className="hidden md:inline-block w-fit bg-accent text-black text-[11px] font-bold px-4 py-1.5 rounded-full tracking-[0.12em] uppercase mb-6 shadow-[0_0_15px_rgba(0,247,255,0.3)]">
                        MASTERCLASS
                      </span>

                      <h2 className="text-3xl md:text-5xl font-bebas text-white mb-4 leading-none tracking-wide">
                        {course.title}
                      </h2>

                      {/* Stats Row */}
                      <div className="flex items-center gap-6 text-white/50 text-sm font-dm-sans mb-8">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-accent" />
                          <span>{course.stats.hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>4.9/5.0</span>
                        </div>
                      </div>

                      <p className="text-gray-300 font-dm-sans text-lg mb-8 line-clamp-3 leading-relaxed">
                        {course.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-white/40 text-xs uppercase tracking-wider font-bold">Price</span>
                          <span className="text-2xl md:text-3xl font-bold text-white font-dm-sans">{course.pricing?.currentPrice || "₹4,999"}</span>
                        </div>

                        <Link to={`/course/${course.id}`}>
                          <button 
                            className="bg-gradient-to-br from-accent to-[#00b4d8] text-black font-dm-sans font-bold px-8 py-3 md:px-10 md:py-4 rounded-full shadow-[0_4px_24px_rgba(0,245,212,0.25)] hover:shadow-[0_8px_32px_rgba(0,245,212,0.4)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                          >
                            ENROLL NOW <ArrowRight className="w-4 h-4" />
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-8 mt-16">
          
          {/* Arrows */}
          <div className="flex items-center gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all duration-300 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-3 px-4">
              {allCourses.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx 
                      ? 'bg-accent w-6 shadow-[0_0_8px_#00F7FF]' 
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all duration-300 group"
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CourseSection;