import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import CoursesPage from './components/CoursesPage';
import CoursePage from './components/CoursePage';
import { Course } from './types/Course';
import { getCourses, saveCourse, deleteCourse } from './utils/storage';

function App() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    setCourses(getCourses());
  }, []);

  const handleCourseCreated = (course: Course) => {
    const updatedCourses = [...courses, course];
    setCourses(updatedCourses);
    saveCourse(course);
  };

  const handleProgressUpdate = (courseId: string, videoId: string, progress: number, completed: boolean) => {
    setCourses(prevCourses => {
      const updated = prevCourses.map(course => {
        if (course.id === courseId) {
          const updatedVideos = course.videos.map(video => {
            if (video.id === videoId) {
              return { ...video, progress, completed, lastWatched: Date.now() };
            }
            return video;
          });
          const updatedCourse = { ...course, videos: updatedVideos };
          saveCourse(updatedCourse);
          return updatedCourse;
        }
        return course;
      });
      return updated;
    });
  };

  const handleCourseDeleted = (courseId: string) => {
    setCourses(prevCourses => prevCourses.filter(course => course.id !== courseId));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Routes>
          <Route 
            path="/" 
            element={<LandingPage courses={courses} onCourseCreated={handleCourseCreated} />} 
          />
          <Route 
            path="/courses" 
            element={<CoursesPage courses={courses} onCourseDeleted={handleCourseDeleted} />} 
          />
          <Route 
            path="/course/:id" 
            element={<CoursePage courses={courses} onProgressUpdate={handleProgressUpdate} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;