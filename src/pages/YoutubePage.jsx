import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import YoutubeVision from '../components/sections/YoutubeVision';
import YoutubeJourney from '../components/sections/YoutubeJourney';
import YoutubeContent from '../components/sections/YoutubeContent';
import CircularTestimonials from '../components/ui/CircularTestimonials';
import { ChannelSwitcher } from '../components/ui/ChannelSwitcher';

const YoutubePage = () => {
  const [activeTab, setActiveTab] = useState('main'); // 'main' or 'lab'

  const channelData = {
    main: {
      title: 'VAIBHAV KADNAR',
      subs: '6.92M+',
      subtitle: 'Global Authority | Financial & Career Strategies',
      tagline: 'Actionable strategies for students and young professionals to earn money, build a career, and improve their mindset.',
      image: '/hero-bg.png', // Assuming we reuse the mentor image
      stats: [
        { label: 'Subscribers', value: '6.9M+' },
        { label: 'Videos', value: '1,100+' }
      ],
      checklist: [
        'Financial Education & Side Hustles',
        'Self-Improvement & Mindset',
        'AI Media Marketing (AIMM)',
        'Effective Study Techniques'
      ],
      link: 'https://www.youtube.com/@VaibhavKadnar'
    },
    lab: {
      title: 'VAIBHAV CAREER LAB',
      subs: 'Focused Mentorship',
      subtitle: 'Specialized Guidance | Deep Psychology',
      tagline: 'Exclusive career guidance, mentorship, and psychological deep-dives to decode human behavior and accelerate growth.',
      image: '/hero-bg.png', // Reusing the same image, can switch if another is provided
      stats: [
        { label: 'Focus', value: 'Careers' },
        { label: 'Format', value: 'Mentorship' }
      ],
      checklist: [
        'Human Behavior & Pattern Decoding',
        'Specialized Career Mentorship',
        'Psychology of Influence',
        '30 Day Mindset Reset Series'
      ],
      link: 'https://www.youtube.com' // Placeholder, update if actual link is known
    }
  };

  const currentData = activeTab === 'main' ? channelData.main : channelData.lab;

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Background Video - High Visibility Mode + Boost */}
      <div className="absolute top-0 left-0 w-full h-screen z-0 overflow-hidden pointer-events-none">
        <video 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_074215_04640ca7-042c-45d6-bb56-58b1e8a42489.mp4"
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover opacity-100"
          style={{ filter: 'brightness(1.5) contrast(1.2)' }}
        />
        {/* Subtle bottom fade into the rest of the page */}
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Removed Background Accents to check video clarity */}
      {/* HERO SECTION - Full Viewport */}
      <section className="min-h-screen flex flex-col pt-24 md:pt-32 pb-12 relative z-10">
        <div className="flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            {/* Channel Switcher */}
            <div className="mb-12">
              <ChannelSwitcher 
                value={activeTab} 
                onValueChange={setActiveTab} 
              />
            </div>

        {/* Dynamic Card Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-8 md:gap-16 lg:gap-24 items-start"
          >
            {/* LEFT SECTION: CYBER-FRAME IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-6 border-l-2 border-t-2 border-accent/30 rounded-tl-3xl group-hover:border-accent transition-all duration-700 w-32 h-32" />
              <div className="absolute -inset-6 border-r-2 border-b-2 border-accent/30 rounded-br-3xl group-hover:border-accent transition-all duration-700 w-32 h-32 ml-auto mt-auto top-auto left-auto" />

              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-[#080808]">
                <motion.div
                  animate={{ top: ['-100%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                  className="absolute left-0 w-full h-20 bg-gradient-to-b from-transparent via-accent/20 to-transparent z-20 pointer-events-none"
                />
                <img src={currentData.image} alt={currentData.title} className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-1000 object-cover aspect-square md:aspect-[4/5]" />
                <div className="absolute bottom-0 left-0 w-full h-32 opacity-30 z-20" style={{ backgroundImage: `linear-gradient(#00F7FF 1px, transparent 1px), linear-gradient(90deg, #00F7FF 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
              </div>

              <motion.div whileHover={{ scale: 1.05 }} className="absolute -bottom-10 -left-6 md:left-10 z-30 bg-black/90 backdrop-blur-xl border border-accent p-6 rounded-2xl shadow-neon">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-accent flex items-center justify-center animate-pulse"><span className="text-accent text-xl font-bold">✓</span></div>
                  <div>
                    <p className="text-accent text-[10px] font-black tracking-widest uppercase">Subscribers</p>
                    <p className="text-white font-bold text-2xl tracking-tighter">{currentData.subs}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT SECTION: CHANNEL DETAILS */}
            <div className="relative z-10 pt-10 lg:pt-0">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-accent text-sm font-black tracking-[0.5em] uppercase mb-6">{currentData.subtitle}</h2>
                <h3 className="text-3xl md:text-7xl font-black mb-6 md:mb-8 leading-[0.9]">
                  {currentData.title.split(' ').map((word, i, arr) => {
                     if (i === arr.length - 1) {
                         return <span key={i} className="text-transparent block mt-1 md:mt-2" style={{ WebkitTextStroke: '1px #00F7FF', filter: 'drop-shadow(0 0 10px rgba(0,247,255,0.3))' }}>{word}</span>;
                     }
                     return word + " ";
                  })}
                </h3>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-6 mb-12">
                <p className="text-gray-200 text-xl font-light italic leading-relaxed border-l-4 border-accent pl-6">
                 "{currentData.tagline}"
                </p>
              </motion.div>

              {/* Mastery Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {currentData.checklist.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl hover:border-accent/40 transition-all group">
                    <div className="w-2 h-2 rounded-full bg-accent group-hover:shadow-[0_0_8px_#00F7FF]" />
                    <span className="text-gray-300 text-sm font-bold tracking-wide">{item}</span>
                  </div>
                ))}
              </div>

              {/* YouTube CTA - Moved here per request */}
              <div className="mb-12">
                <motion.a
                  href={currentData.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 247, 255, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-accent text-black py-4 px-12 rounded-full font-black tracking-widest uppercase transition-all shadow-neon inline-block text-center"
                >
                  Watch on YouTube
                </motion.a>
              </div>

              {/* Social Proof Stats Grid */}
              <div className="grid grid-cols-2 gap-8 py-10 border-t border-white/10">
                {currentData.stats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-accent font-black text-3xl tracking-tighter mb-1">{stat.value}</p>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
      <YoutubeVision />
      <YoutubeJourney />
      <YoutubeContent />

      {/* Team Section */}
      <section className="py-32 bg-black overflow-hidden relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-accent font-black tracking-[0.5em] text-xs uppercase mb-4"
            >
              The Support System
            </motion.h2>
            <h3 className="text-4xl md:text-6xl font-black italic">TEAM <span className="text-transparent" style={{ WebkitTextStroke: '1px #00F7FF' }}>KADNAR</span></h3>
          </div>

          <CircularTestimonials 
            testimonials={[
              {
                name: "Vikram Singh",
                designation: "Chief Video Editor",
                quote: "Engineering every frame to maximize viewer retention and create a cinematic experience that goes beyond standard education.",
                src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Neha Gupta",
                designation: "Lead Researcher",
                quote: "Deep-diving into psychological patterns and market trends to ensure every video provides unmatched value to the Next Gen.",
                src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Aryan Sharma",
                designation: "Strategy Lead",
                quote: "Building the distribution engines and content frameworks that keep our message at the forefront of the digital revolution.",
                src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "Sanya Malhotra",
                designation: "Creative Director",
                quote: "Crafting the visual identity and brand aesthetics that turn information into a high-end authority experience.",
                src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop"
              }
            ]}
          />
        </div>
      </section>
    </div>
  );
};

export default YoutubePage;
