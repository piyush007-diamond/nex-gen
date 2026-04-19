import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Clock, BookOpen, ChevronRight, MoreHorizontal, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../hooks/useCourses';

const AcademicsDashboard = () => {
  const { user } = useAuth();
  const { courses, loading } = useCourses();

  // Get the first name
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'Scholar';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-academics-accent" size={32} />
      </div>
    );
  }

  // Get the first course as "Active/Hero" course (Simulated)
  const activeCourse = courses[0];
  const otherCourses = courses.slice(1);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-12 space-y-16 animate-fade-in-up">
      {/* Welcome Header */}
      <header className="relative">
        <h1 className="font-instrument-serif text-5xl md:text-6xl text-academics-text mb-3 leading-tight">
          Welcome back, <span className="font-sans font-bold not-italic text-academics-text">{firstName}.</span>
        </h1>
        <p className="font-sans text-academics-text-secondary text-lg max-w-2xl">
          You're on a 3-day streak. Continue your progress in {activeCourse?.title || 'your learning journey'}.
        </p>
      </header>

      {/* Hero Course Card - Active Course */}
      {activeCourse && (
        <section>
          <div className="relative overflow-hidden bg-academics-surface border border-academics-border rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-500 group">
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">

              {/* Thumbnail */}
              <div className="w-full lg:w-[420px] aspect-[16/9] rounded-2xl overflow-hidden relative shadow-lg shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                <img
                  src={activeCourse.image}
                  alt="Course"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white/95 backdrop-blur-md text-academics-text text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                    In Progress
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 text-white">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <PlayCircle size={14} className="fill-white/20" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide">25m remaining</span>
                </div>
              </div>

              {/* Content & Progress */}
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs font-medium text-academics-text-muted">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={14} /> Module 3 of {activeCourse.stats?.chapters?.split(' ')[0] || '12'}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span>{activeCourse.edition}</span>
                  </div>

                  <h2 className="font-instrument-serif text-4xl text-academics-text leading-tight group-hover:text-academics-accent transition-colors duration-300">
                    {activeCourse.title}
                  </h2>

                  <p className="font-sans text-academics-text-secondary text-base leading-relaxed line-clamp-2 max-w-2xl">
                    {activeCourse.description}
                  </p>
                </div>

                <div className="space-y-6 mt-8">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-academics-text-secondary">
                      <span>33% Complete</span>
                      <span>12/36 Lessons</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-academics-accent rounded-full relative overflow-hidden"
                        style={{ width: '33%' }}
                      >
                        <div className="absolute inset-0 bg-white/20 skew-x-[-20deg] animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link
                      to={`/academics/course/${activeCourse.id}/lesson/1.1`}
                      className="bg-academics-text text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-academics-accent transition-colors duration-300 flex items-center gap-2 shadow-lg shadow-gray-200"
                    >
                      Resume Learning <ArrowRight size={16} />
                    </Link>
                    <button className="px-6 py-3.5 rounded-full text-sm font-semibold text-academics-text border border-academics-border hover:bg-gray-50 transition-colors">
                      View Syllabus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Other Courses Grid */}
      <section>
        <div className="flex items-end justify-between mb-8 border-b border-academics-border pb-4">
          <div>
            <h2 className="font-instrument-serif text-3xl text-academics-text">Your Library</h2>
            <p className="text-academics-text-muted text-sm mt-1">Courses you've enrolled in</p>
          </div>
          <Link to="/courses" className="text-sm font-bold text-academics-accent hover:text-teal-700 flex items-center gap-1 mb-1">
            View All <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherCourses.map((course, index) => (
            <CourseCard
              key={course.id || index}
              id={course.id}
              category={course.edition || "Course"}
              title={course.title}
              progress={Math.floor(Math.random() * 40)} // Simulated progress
              image={course.image}
              totalLessons={parseInt(course.stats?.chapters) * 4 || 20} // Estimate lessons
              completedLessons={Math.floor(Math.random() * 5)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

const CourseCard = ({ id, category, title, progress, image, totalLessons, completedLessons }) => {
  return (
    <div className="group bg-academics-surface rounded-2xl border border-academics-border overflow-hidden hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="aspect-[16/10] overflow-hidden relative">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 z-20 bg-white/90 backdrop-blur-sm text-academics-text text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">
          {category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/academics/course/${id}/lesson/1.1`} className="block">
            <h4 className="font-instrument-serif text-2xl text-academics-text mb-2 leading-snug group-hover:text-academics-accent transition-colors">
              {title}
            </h4>
          </Link>
          <div className="flex items-center gap-2 text-xs text-academics-text-muted mb-4">
            <span className="flex items-center gap-1"><BookOpen size={12} /> {completedLessons}/{totalLessons} Lessons</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] uppercase font-bold text-academics-text-secondary">
            <span>{progress}% Completed</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-academics-accent rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AcademicsDashboard;
