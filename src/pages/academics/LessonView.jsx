import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Lock, 
  Play, 
  FileText, 
  Download, 
  MessageSquare, 
  ChevronDown, 
  ChevronRight,
  MoreVertical,
  Menu,
  X,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LessonView = () => {
  const [activeTab, setActiveTab] = useState('transcript');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  return (
    <div className="flex h-screen overflow-hidden bg-academics-bg">
      
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* LEFT SIDEBAR - Fixed Width */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-[320px] bg-white border-r border-academics-border flex flex-col transition-transform duration-300 transform
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-academics-border flex items-center justify-between">
           <Link to="/academics/dashboard" className="text-academics-text-muted hover:text-academics-text transition-colors flex items-center gap-2 text-sm font-medium">
              <ArrowLeft size={16} /> Back
           </Link>
           <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-academics-text">
             <X size={20} />
           </button>
        </div>

        <div className="p-6 pb-2">
          <h2 className="font-instrument-serif text-2xl text-academics-text mb-4 leading-tight">Creating Viral Content</h2>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-academics-text-secondary">
               <span>33% Complete</span>
               <span>12/36 Lessons</span>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
               <div className="h-full bg-academics-accent w-1/3 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Modules List */}
        <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
           <ModuleGroup title="Module 1: The Foundation" isOpen={true}>
              <LessonItem title="Introduction to Hooks" duration="8m" status="completed" code="1.1" />
              <LessonItem title="Benefits of Viral Hooks" duration="Playing" status="active" code="1.2.1" />
              <LessonItem title="Emotional Triggers" duration="14m" status="locked" code="1.2.2" />
           </ModuleGroup>
           
           <ModuleGroup title="Module 2: Scripting Mastery" isOpen={false} />
           <ModuleGroup title="Module 3: Production Value" isOpen={false} />
           <ModuleGroup title="Module 4: Algorithmic Growth" isOpen={false} />
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Mobile Header */}
        <div className="lg:hidden h-14 border-b border-academics-border bg-white flex items-center px-4 justify-between shrink-0">
           <Link to="/academics/dashboard" className="text-academics-text font-serif italic text-lg">
             NexGen Academy
           </Link>
           <button onClick={() => setSidebarOpen(true)} className="p-2 text-academics-text">
             <Menu size={20} />
           </button>
        </div>

        <div className="flex-1 overflow-y-auto">
           {/* Video Player Area - Full Width */}
           <div className="w-full bg-black relative aspect-video max-h-[60vh] flex items-center justify-center group">
              <img 
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-50"
                alt="Video thumbnail"
              />
              <button className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                 <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
                    <Play fill="white" className="text-white ml-2" size={32} />
                 </div>
              </button>
              
              {/* Fake Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                 <div className="flex flex-col gap-2">
                    <div className="h-1.5 w-full bg-white/20 rounded-full cursor-pointer overflow-hidden group/bar">
                       <div className="h-full w-[35%] bg-academics-accent relative">
                         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full scale-0 group-hover/bar:scale-100 transition-transform"></div>
                       </div>
                    </div>
                    <div className="flex justify-between text-white text-xs font-medium tracking-wide">
                       <span>04:20 / 12:30</span>
                       <div className="flex gap-4">
                         <span>CC</span>
                         <span>Settings</span>
                         <span>Fullscreen</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Content Area */}
           <div className="max-w-5xl mx-auto p-6 md:p-10">
              <div className="flex flex-col xl:flex-row gap-12 items-start">
                 
                 {/* Left Column: Lesson Info & Tabs */}
                 <div className="flex-1 w-full">
                    <div className="mb-8">
                       <div className="flex items-center gap-3 text-sm font-medium text-academics-text-muted mb-3">
                          <span className="bg-gray-100 px-2 py-1 rounded text-xs font-mono text-academics-text-secondary">1.2.1</span>
                          <span>Module 1 &bull; The Foundation</span>
                       </div>
                       <h1 className="font-instrument-serif text-3xl md:text-5xl text-academics-text mb-4 leading-tight">
                         Benefits of Viral Hooks
                       </h1>
                       <p className="font-sans text-academics-text-secondary text-lg leading-relaxed max-w-3xl">
                          Learn the psychology behind the first 3 seconds of your video and why it matters more than anything else. We'll breakdown the "Curiosity Gap" and how to leverage it to increase retention by 200%.
                       </p>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-academics-border mb-8">
                       <div className="flex gap-8 overflow-x-auto">
                          <TabLabel active={activeTab === 'transcript'} onClick={() => setActiveTab('transcript')}>Transcript</TabLabel>
                          <TabLabel active={activeTab === 'notes'} onClick={() => setActiveTab('notes')}>Notes</TabLabel>
                          <TabLabel active={activeTab === 'discussion'} onClick={() => setActiveTab('discussion')}>Discussion (14)</TabLabel>
                          <TabLabel active={activeTab === 'resources'} onClick={() => setActiveTab('resources')}>Resources</TabLabel>
                       </div>
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[300px]">
                       {activeTab === 'transcript' && (
                          <div className="space-y-8 max-w-2xl">
                             <TranscriptSegment time="00:00" text="Welcome back. In this lesson, we're diving deep into the 'Hook'. Now, you might think a hook is just a catchy title, but it's actually a biological trigger that stops the scroll." />
                             <TranscriptSegment time="00:45" text="When a user is scrolling through their feed, their brain is in a passive, dopamine-seeking state. Your job is to jolt them out of that state using what neuroscientists call 'Pattern Interruption'." />
                             <TranscriptSegment time="01:20" text="Think about the last video you stopped to watch. Why did you stop? Was it a sudden movement? A provocative question? A shocking visual? That's the power of a well-crafted hook." />
                             <TranscriptSegment time="02:15" text="We're going to look at the three types of hooks: Visual, Auditory, and Contextual. Most people only use one, but the viral hits use all three simultaneously." />
                          </div>
                       )}
                       {activeTab === 'resources' && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <ResourceCard name="Hook_Templates_2024.pdf" size="2.4 MB" type="pdf" />
                             <ResourceCard name="Viral Video Database" size="External Link" type="link" />
                             <ResourceCard name="Psychology_of_Attention.epub" size="4.1 MB" type="book" />
                          </div>
                       )}
                    </div>
                 </div>

                 {/* Right Column: Next Up / Context (Desktop) */}
                 <div className="w-full xl:w-80 shrink-0 space-y-6">
                    <div className="bg-academics-bg rounded-xl p-6 border border-academics-border">
                       <h3 className="font-instrument-serif text-xl text-academics-text mb-4">Up Next</h3>
                       <div className="space-y-4">
                          <NextLessonCard title="Emotional Triggers" time="14m" active={true} />
                          <NextLessonCard title="The Visual Hook" time="10m" />
                          <NextLessonCard title="Auditory Interrupts" time="6m" />
                       </div>
                       <button className="w-full mt-6 bg-academics-text text-white py-3 rounded-lg text-sm font-semibold hover:bg-academics-accent transition-colors">
                          Autoplay On
                       </button>
                    </div>
                 </div>

              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

// --- Subcomponents ---

const ModuleGroup = ({ title, isOpen, children }) => (
  <div className="border-b border-gray-50 last:border-0">
     <button className="w-full flex justify-between items-center px-6 py-4 hover:bg-gray-50 text-left group transition-colors">
        <span className={`text-sm font-semibold ${isOpen ? 'text-academics-text' : 'text-academics-text-secondary'}`}>{title}</span>
        <ChevronDown size={14} className={`text-academics-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
     </button>
     {isOpen && <div className="pb-2 bg-gray-50/50">{children}</div>}
  </div>
);

const LessonItem = ({ title, duration, status, code }) => {
  const isActive = status === 'active';
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';
  
  return (
    <div className={`
      relative px-6 py-3 flex items-start gap-3 cursor-pointer transition-all duration-200 group
      ${isActive ? 'bg-[#F0FDFA] border-r-4 border-academics-accent' : 'hover:bg-gray-100 border-r-4 border-transparent'}
      ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}
    `}>
      <div className="mt-0.5 shrink-0">
         {isCompleted && <CheckCircle2 size={16} className="text-academics-success" />}
         {isActive && <div className="w-4 h-4 rounded-full border-2 border-academics-accent flex items-center justify-center"><div className="w-2 h-2 bg-academics-accent rounded-full animate-pulse"></div></div>}
         {isLocked && <Lock size={16} className="text-academics-text-muted" />}
      </div>
      
      <div className="flex-1 min-w-0">
         <div className="flex justify-between items-baseline mb-0.5">
            <span className="text-[10px] font-mono font-medium text-academics-text-muted">{code}</span>
            <span className="text-[10px] text-academics-text-muted">{duration}</span>
         </div>
         <h4 className={`text-sm truncate ${isActive ? 'font-bold text-academics-accent' : 'font-medium text-academics-text-secondary group-hover:text-academics-text'}`}>
            {title}
         </h4>
      </div>
    </div>
  );
};

const TabLabel = ({ active, children, onClick }) => (
   <button 
     onClick={onClick}
     className={`
       text-sm font-medium pb-3 border-b-2 transition-all px-1 whitespace-nowrap
       ${active ? 'border-academics-accent text-academics-text' : 'border-transparent text-academics-text-muted hover:text-academics-text-secondary hover:border-gray-300'}
     `}
   >
      {children}
   </button>
);

const TranscriptSegment = ({ time, text }) => (
   <div className="flex gap-4 group hover:bg-gray-50 p-2 rounded-lg -ml-2 transition-colors">
      <span className="text-xs font-mono text-academics-accent font-bold pt-1 cursor-pointer shrink-0 opacity-70 group-hover:opacity-100">{time}</span>
      <p className="text-[16px] text-academics-text-secondary leading-relaxed group-hover:text-academics-text transition-colors">{text}</p>
   </div>
);

const NextLessonCard = ({ title, time, active }) => (
   <div className={`p-3 rounded-lg flex items-center gap-3 cursor-pointer transition-colors ${active ? 'bg-white shadow-sm border border-gray-100' : 'hover:bg-white hover:shadow-sm'}`}>
      <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center shrink-0">
         <Play size={14} className="text-academics-text-secondary ml-0.5" />
      </div>
      <div className="flex-1 min-w-0">
         <h4 className="text-sm font-medium text-academics-text truncate">{title}</h4>
         <span className="text-xs text-academics-text-muted">{time}</span>
      </div>
      {active && <div className="w-1.5 h-1.5 rounded-full bg-academics-accent"></div>}
   </div>
)

const ResourceCard = ({ name, size, type }) => (
  <div className="flex items-center p-4 border border-academics-border rounded-xl hover:border-academics-accent hover:shadow-sm transition-all cursor-pointer group bg-white">
     <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-academics-text-secondary group-hover:text-academics-accent group-hover:bg-teal-50 transition-colors">
        {type === 'pdf' ? <FileText size={20} /> : type === 'link' ? <Download size={20} /> : <BookOpen size={20} />}
     </div>
     <div className="ml-3">
        <div className="text-sm font-medium text-academics-text group-hover:text-academics-accent transition-colors">{name}</div>
        <div className="text-xs text-academics-text-muted">{size}</div>
     </div>
  </div>
)

export default LessonView;
