import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Bell, Moon, User, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AcademicsLayout = () => {
  const location = useLocation();
  const isLessonView = location.pathname.includes('/lesson/');
  const { user, signOut } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-academics-bg text-academics-text font-sans antialiased selection:bg-academics-accent selection:text-black">
      {/* Minimal Top Bar - 56px height - Hide on Lesson View for Focus Mode */}
      {!isLessonView && (
        <header className="h-14 bg-academics-surface border-b border-academics-border flex items-center justify-between px-6 sticky top-0 z-50">
          
          {/* Left: Branding and Back to Site */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 text-academics-text/60 hover:text-academics-text transition-colors text-xs font-bold uppercase tracking-widest">
              <ChevronLeft size={16} />
              Back to Site
            </Link>
            
            {/* Clean Branding - No Logo Icon as requested */}
            <Link to="/academics" className="flex items-center gap-2 border-l border-academics-border pl-6">
              <span className="font-instrument-serif font-bold tracking-tight text-xl italic text-academics-text">NexGen Academy</span>
            </Link>
          </div>

          {/* Center: Breadcrumbs (Hidden on mobile) */}
          <div className="hidden md:flex items-center text-sm">
             <span className="text-academics-text-muted">Academics</span>
             <span className="mx-2 text-academics-border">/</span>
             <span className="font-medium">Dashboard</span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">

            <button className="relative p-1.5 hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={18} className="text-academics-text-secondary" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
            </button>

            {/* Profile Dropdown - Matches Main Navbar Style */}
             <div className="relative group">
                <Link to="/profile" className="block">
                  <div className="w-8 h-8 rounded-full border border-academics-border overflow-hidden hover:border-academics-accent transition-colors">
                    <img 
                      src={user?.user_metadata?.avatar_url || 'https://api.dicebear.com/9.x/avataaars/svg?seed=Guest'} 
                      alt="User" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                {/* Dropdown */}
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-academics-border rounded-xl p-2 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                   <div className="px-4 py-3 border-b border-gray-100 mb-2">
                      <p className="text-academics-text text-sm font-bold truncate">{user?.user_metadata?.full_name || 'NexGen User'}</p>
                      <p className="text-academics-text-muted text-[10px] uppercase tracking-widest truncate">Student</p>
                   </div>
                   <Link to="/profile" className="block px-4 py-2 text-sm text-academics-text-secondary hover:text-academics-text hover:bg-gray-50 rounded-lg transition-colors mb-1">
                      My Profile
                   </Link>
                   <button 
                      onClick={() => signOut()}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                   >
                      Sign Out
                   </button>
                </div>
             </div>
          </div>
        </header>
      )}

      {/* Main Content Area - Full width/height for children to control */}
      <main className="w-full">
        <Outlet />
      </main>
      
    </div>
  );
};

export default AcademicsLayout;
