import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Instagram, Linkedin, MessageSquare } from 'lucide-react';

const Footer = () => {
  const linkedinUrl = "https://www.linkedin.com/in/vaibhav-kadnar-016074189/";
  const youtubeUrl = "https://www.youtube.com/@VaibhavKadnar";
  const instagramUrl = "https://www.instagram.com/vaibhavkadnarofficial/";

  return (
    <footer className="relative bg-black overflow-hidden font-space-grotesk text-white">
      {/* LOCAL STYLES FOR GHOST WATERMARK & CUSTOM SPACING */}
      <style>{`
        .ng-footer__watermark {
          position: relative;
          z-index: 1;
          text-align: center;
          font-size: clamp(70px, 11vw, 160px);
          font-weight: 900;
          letter-spacing: -0.04em;
          color: rgba(255, 255, 255, 0.02);
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.08);
          line-height: 1;
          margin-top: -20px;
          user-select: none;
          pointer-events: none;
          white-space: nowrap;
          transform: translateY(10px);
        }
        
        .ng-logo-cyan {
          color: #00E5FF;
        }

        .ng-footer__link {
          color: rgba(255, 255, 255, 0.60);
          transition: color 0.2s ease;
        }

        .ng-footer__link:hover {
          color: #00E5FF;
        }

        .ng-footer__heading {
           font-size: 11px;
           font-weight: 700;
           letter-spacing: 0.14em;
           text-transform: uppercase;
           color: #ffffff;
        }
      `}</style>

      {/* ZONE 1: Main Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
          
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-xl font-bold tracking-tight">
              <span>NEXGEN</span>
              <span className="ng-logo-cyan"> ACADEMY</span>
            </div>
            <p className="text-[13px] leading-relaxed text-white/45 max-w-xs">
              Empowering the next generation of digital authorities through systematic growth and high-ticket monetization protocols.
            </p>
          </div>

          {/* Col 2: Platform */}
          <div className="space-y-6">
            <h4 className="ng-footer__heading">Platform</h4>
            <ul className="flex flex-col gap-3">
              <li><Link to="/courses" className="ng-footer__link text-[13px]">Courses</Link></li>
              <li><Link to="/vault" className="ng-footer__link text-[13px]">The Vault</Link></li>
              <li><Link to="/academics" className="ng-footer__link text-[13px]">Academy Portal</Link></li>
            </ul>
          </div>

          {/* Col 3: Support */}
          <div className="space-y-6">
            <h4 className="ng-footer__heading">Support</h4>
            <ul className="flex flex-col gap-3">
              <li><Link to="/contact" className="ng-footer__link text-[13px]">Contact Us</Link></li>
              <li><a href="#" className="ng-footer__link text-[13px]">Terms of Service</a></li>
              <li><a href="#" className="ng-footer__link text-[13px]">Discord Support</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* ZONE 2: Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex flex-col md:flex-row items-center justify-between gap-4 py-6 md:py-0">
          
          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="ng-footer__link hover:text-[#00E5FF]">
              <Youtube size={18} />
            </a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="ng-footer__link hover:text-[#00E5FF]">
              <Instagram size={18} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="ng-footer__link hover:text-[#00E5FF]">
              <Linkedin size={18} />
            </a>
            <a href="#" className="ng-footer__link hover:text-[#00E5FF]">
               <MessageSquare size={18} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-[10px] font-bold tracking-[0.15em] text-white/30 uppercase">
            © 2026 NEXGEN ACADEMY • ALL SYSTEMS OPERATIONAL
          </div>
        </div>
      </div>

      {/* ZONE 3: Ghost Watermark */}
      <div className="ng-footer__watermark pointer-events-none" aria-hidden="true">
        NEXGEN ACADEMY
      </div>
    </footer>
  );
};

export default Footer;