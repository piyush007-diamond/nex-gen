import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Shield, Camera, Save, X, Upload, Flame, Trophy, TrendingUp, BookOpen, Award, Clock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { user, updateProfile, signOut } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.user_metadata?.full_name || '');
  const [loading, setLoading] = useState(false);
  
  // Avatar Selection State
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const fileInputRef = useRef(null);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile({ full_name: name });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarSelect = async (url) => {
    setLoading(true);
    try {
      await updateProfile({ avatar_url: url });
      setShowAvatarSelector(false);
    } catch (error) {
       console.error('Error updating avatar:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      // 1. Upload to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // 2. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      // 3. Update Profile
      await updateProfile({ avatar_url: publicUrl });
      setShowAvatarSelector(false);
    } catch (error) {
      console.error('Error uploading avatar:', error);
      alert('Failed to upload image. Ensure you have a bucket named "avatars".');
    } finally {
      setLoading(false);
    }
  };

  // Preset Avatars (DiceBear API)
  const presetAvatars = [
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Zack',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Midnight',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Nova',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Cyber',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Tyla',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Ryker',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Luna',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Solar',
  ];

  // Mock Data for Dashboard
  const stats = [
    { label: "Day Streak", value: "12", icon: <Flame className="text-orange-500" />, sub: "Personal Best: 15" },
    { label: "Total XP", value: "8,450", icon: <Trophy className="text-yellow-500" />, sub: "Top 5% of Learners" },
    { label: "Courses", value: "3/8", icon: <BookOpen className="text-blue-500" />, sub: "In Progress" },
    { label: "Certificates", value: "2", icon: <Award className="text-purple-500" />, sub: "Verified" },
  ];

  const activeCourses = [
    { title: "Viral Content Engineering", progress: 75, totalLessons: 24, completed: 18, image: "/course1.jpg" },
    { title: "YouTube Algorithm Mastery", progress: 30, totalLessons: 12, completed: 4, image: "/course2.jpg" },
  ];

  const certificates = [
    { title: "Certified NexGen Creator", date: "Jan 2024", id: "NX-8821" },
    { title: "Advanced Monetization", date: "Dec 2023", id: "NX-7743" },
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 font-sans text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT SIDEBAR / PROFILE CARD */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 relative overflow-hidden text-center group">
             <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[80px] pointer-events-none" />
             
             <div className="relative inline-block mb-6">
                <div className="w-40 h-40 rounded-full border-4 border-accent p-1 mx-auto bg-black">
                  <img 
                    src={user?.user_metadata?.avatar_url || 'https://api.dicebear.com/9.x/avataaars/svg?seed=Guest'} 
                    className="w-full h-full rounded-full object-cover bg-white/5" 
                    alt="User" 
                  />
                </div>
                <button 
                  onClick={() => setShowAvatarSelector(true)}
                  className="absolute bottom-2 right-2 bg-accent text-black p-3 rounded-full hover:scale-110 transition-transform shadow-neon"
                >
                  <Camera size={18} />
                </button>
             </div>

             <h2 className="text-3xl font-black uppercase tracking-tight mb-2">
                {user?.user_metadata?.full_name || 'NexGen User'}
             </h2>
             
             {!isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-accent hover:border-accent/50 transition-all mb-8"
                >
                  <TrendingUp size={14} />
                  Edit Profile
                </button>
             )}

             <div className="space-y-4 text-left mt-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-4">
                   <User className="text-gray-500" size={18}/>
                   <div className="w-full">
                      <p className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Full Name</p>
                      {isEditing ? (
                         <input 
                            type="text" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)}
                            className="bg-transparent border-b border-accent/50 text-sm font-bold text-white w-full outline-none focus:border-accent"
                            placeholder="Your Name"
                         />
                      ) : (
                         <p className="text-sm font-bold text-white">{user?.user_metadata?.full_name || 'Not Set'}</p>
                      )}
                   </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-4">
                   <Mail className="text-gray-500" size={18}/>
                   <div className="w-full">
                      <p className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Email</p>
                      {isEditing ? (
                         <input 
                            type="email" 
                            value={user?.email} 
                            disabled 
                            className="bg-transparent text-sm font-medium text-gray-500 w-full outline-none cursor-not-allowed"
                            title="Email cannot be changed directly for security"
                         />
                      ) : (
                         <p className="text-sm font-medium truncate max-w-[200px]">{user?.email}</p>
                      )}
                   </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-4">
                   <div className="text-gray-500">📞</div>
                   <div className="w-full">
                      <p className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Phone</p>
                       {isEditing ? (
                         <input 
                            type="tel" 
                            value={user?.user_metadata?.phone || ''} 
                            onChange={(e) => updateProfile({ phone: e.target.value })}
                            className="bg-transparent border-b border-accent/50 text-sm font-medium text-white w-full outline-none focus:border-accent"
                            placeholder="+1 234..."
                         />
                      ) : (
                         <p className="text-sm font-medium truncate max-w-[200px]">{user?.user_metadata?.phone || 'Not Set'}</p>
                      )}
                   </div>
                </div>
             </div>
             
             {isEditing && (
                <div className="flex gap-2 mt-6">
                    <button onClick={handleSave} disabled={loading} className="flex-1 bg-accent text-black font-black py-4 rounded-xl uppercase text-[10px] tracking-widest hover:scale-105 transition-transform shadow-neon">
                        Save Changes
                    </button>
                    <button onClick={() => setIsEditing(false)} className="px-5 border border-white/10 rounded-xl hover:bg-white/5 text-gray-400">
                        <X size={20}/>
                    </button>
                </div>
             )}

             {!isEditing && (
                <button 
                    onClick={signOut}
                    className="w-full mt-8 border border-red-500/10 text-red-500/50 hover:text-red-500 font-black py-4 rounded-xl uppercase text-[10px] tracking-widest hover:bg-red-500/10 transition-all border-dashed"
                >
                    Sign Out
                </button>
             )}
          </div>
        </div>

        {/* RIGHT MAIN DASHBOARD */}
        <div className="lg:col-span-8 space-y-8">
           
           {/* 1. STATS ROW */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                 <div key={i} className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-accent/30 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity scale-150 transform translate-x-2 -translate-y-2">{stat.icon}</div>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">{stat.label}</p>
                    <h3 className="text-3xl font-black text-white mb-1">{stat.value}</h3>
                    <p className="text-xs text-gray-600">{stat.sub}</p>
                 </div>
              ))}
           </div>

           {/* 2. ACTIVE LEARNING */}
           <div>
              <div className="flex items-center justify-between mb-6">
                 <h3 className="text-xl font-black uppercase tracking-tight">Active Learning</h3>
                 <Link to="/courses" className="text-xs font-bold text-accent uppercase tracking-widest hover:underline">View All Courses</Link>
              </div>
              <div className="space-y-4">
                 {activeCourses.map((course, i) => (
                    <div key={i} className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 group hover:border-white/20 transition-all">
                       <div className="w-full md:w-32 h-20 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                          {/* Placeholder image logic since we assume course images exist */}
                          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                             <TrendingUp className="text-gray-600" />
                          </div>
                       </div>
                       <div className="flex-1 w-full">
                          <div className="flex justify-between items-center mb-2">
                             <h4 className="font-bold text-lg group-hover:text-accent transition-colors">{course.title}</h4>
                             <span className="text-xs font-mono text-gray-500">{course.completed}/{course.totalLessons} Lessons</span>
                          </div>
                          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                             <motion.div 
                               initial={{ width: 0 }} 
                               animate={{ width: `${course.progress}%` }} 
                               className="h-full bg-accent"
                             />
                          </div>
                       </div>
                       <button className="px-6 py-3 bg-white text-black font-black text-[10px] uppercase rounded-full hover:scale-105 transition-transform flex-shrink-0">
                          Resume
                       </button>
                    </div>
                 ))}
              </div>
           </div>

           {/* 3. CERTIFICATES */}
           <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-6">Certificates Vault</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {certificates.map((cert, i) => (
                    <div key={i} className="bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-white/5 rounded-2xl p-6 flex items-center justify-between group hover:border-accent/50 transition-all">
                       <div>
                          <Award className="text-accent mb-4" size={32} />
                          <h4 className="font-bold text-lg leading-tight mb-1">{cert.title}</h4>
                          <p className="text-xs text-gray-500 font-mono">Issued: {cert.date}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] text-gray-600 font-mono mb-4">{cert.id}</p>
                          <button className="text-xs font-bold text-white bg-white/10 px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-colors">
                             Download
                          </button>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

        </div>
      </div>

      {/* Avatar Selector Modal (Reused) */}
      <AnimatePresence>
        {showAvatarSelector && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
             <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/80 backdrop-blur-md" 
               onClick={() => setShowAvatarSelector(false)}
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
               className="relative bg-[#0A0A0A] border border-white/10 p-8 rounded-[2rem] max-w-2xl w-full z-[210] max-h-[80vh] overflow-y-auto"
             >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black uppercase text-white">Choose Avatar</h3>
                  <button onClick={() => setShowAvatarSelector(false)} className="text-gray-500 hover:text-white"><X size={20}/></button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                  {presetAvatars.map((url, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleAvatarSelect(url)}
                      className="group relative aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-accent transition-all"
                    >
                      <img src={url} className="w-full h-full object-cover" alt={`Avatar ${i+1}`} />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-accent text-xs font-bold uppercase">Select</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Or Upload Custom</p>
                  <label className="flex items-center gap-3 w-full p-4 bg-white/5 border border-white/10 border-dashed rounded-xl cursor-pointer hover:bg-white/10 transition-colors group">
                    <div className="p-2 bg-accent/10 rounded-full text-accent group-hover:bg-accent group-hover:text-black transition-colors">
                      <Upload size={20} />
                    </div>
                    <span className="text-sm font-medium text-gray-300">Click to upload image file</span>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileUpload} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </label>
                </div>
                
                {loading && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 rounded-[2rem]">
                    <div className="text-accent font-black uppercase tracking-widest animate-pulse">Updating...</div>
                  </div>
                )}
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfilePage;
