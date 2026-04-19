import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { allCourses as staticCourses } from '../data/coursesData';

export const useCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        // Attempt to fetch from Supabase
        const { data, error } = await supabase
          .from('courses')
          .select('*');

        if (error) {
          console.warn('Supabase fetch failed, falling back to static data:', error.message);
          setCourses(staticCourses); // Fallback
        } else if (data && data.length > 0) {
           // MIGHT need to map DB columns to match internal schema if they differ
           // For now, assume they match or we just use static if DB is empty
          setCourses(data);
        } else {
          // DB is empty, use static
          setCourses(staticCourses);
        }
      } catch (err) {
        console.error('Error in useCourses:', err);
        setCourses(staticCourses);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return { courses, loading, error };
};
