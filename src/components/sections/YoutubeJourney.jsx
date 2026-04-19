import { motion } from 'framer-motion';
import { GlowingEffect } from '../ui/GlowingEffect';
import { cn } from '../../lib/utils';

const YoutubeJourney = () => {
  const milestones = [
    {
      phase: "2016 – 2020",
      title: "Early Beginnings",
      desc: "Joined YouTube in November 2016. Experimented with various niches before finding footing in student-centric motivation and study hacks. Growth driven by practical advice on exam tips and time management.",
      topics: ["Exam Tips", "Time Management", "Study Hacks", "Student Support"]
    },
    {
      phase: "2021 – 2023",
      title: "Real World Education",
      desc: "A major pivot away from academics towards financial literacy and career pathways. Focused on breaking the 'Middle-Class Trap' and simplifying business for the Next Gen through alternative income streams.",
      topics: ["Financial Literacy", "Alternative Income", "Business Simplified", "Wealth Psychology"]
    },
    {
      phase: "2024 – 2026",
      title: "Exponential Reach",
      desc: "Growth became exponential, crossing 1.5B views. Launched 'Psychology With Vaibhav Kadnar' and the 'Career Lab' while becoming a vocal advocate for AI integration and business automation.",
      topics: ["1.5B+ Views", "Psychology Channel", "Career Lab", "AI & Automation"]
    },
    {
      phase: "CORE METHOD",
      title: "Content Philosophy",
      desc: "Driven by the 'Old Vaibhav' persona—direct, blunt, and highly actionable. Every video dissects a problem, explains the psychological root cause, and provides a secret step-by-step roadmap.",
      topics: ["Actionable Strategy", "Behavioral Science", "Root Cause Analysis", "Problem Solving"]
    }
  ];

  return (
    <section className="relative py-32 bg-black px-6 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-black tracking-[0.5em] text-xs uppercase mb-4"
          >
            The Evolution
          </motion.h2>
          <h3 className="text-4xl md:text-6xl font-black italic">OUR <span className="text-transparent" style={{ WebkitTextStroke: '1px #00F7FF' }}>JOURNEY</span></h3>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Central Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 2, ease: "linear" }}
              className="w-full bg-accent shadow-[0_0_15px_#00F7FF]"
            />
          </div>

          <div className="space-y-20">
            {milestones.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-1/2 relative group transition-all duration-500 hover:-translate-y-1">
                  {/* Glowing Effect Layer */}
                  <div className="absolute inset-0 rounded-3xl z-0">
                    <GlowingEffect
                      spread={40}
                      glow={true}
                      disabled={false}
                      proximity={64}
                      inactiveZone={0.01}
                      borderWidth={2}
                    />
                  </div>

                  {/* Glass Layer + Content */}
                  <div
                    className="relative z-10 p-8 rounded-3xl overflow-hidden backdrop-blur-xl border border-white/10"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255,255,255,0.05)',
                    }}
                  >
                    <span className="text-accent font-black text-xs tracking-widest block mb-2">{step.phase}</span>
                    <h4 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">{step.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">{step.desc}</p>

                    <div className="flex flex-wrap gap-2">
                      {step.topics.map((topic, tIdx) => (
                        <span key={tIdx} className="text-[10px] font-bold border border-white/10 px-3 py-1 rounded-full text-white/60">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Center Node (Dot) */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-black border-2 border-accent rounded-full -translate-x-1/2 z-10 shadow-[0_0_10px_#00F7FF]">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-accent rounded-full opacity-30"
                  />
                </div>

                {/* Empty Space for alignment */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default YoutubeJourney;
