import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen, Target, Youtube, Clock, Users } from 'lucide-react';
import { Course } from '../types/Course';
import PlaylistInput from './PlaylistInput';

interface LandingPageProps {
  courses: Course[];
  onCourseCreated: (course: Course) => void;
}

export default function LandingPage({ courses, onCourseCreated }: LandingPageProps) {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-yellow-400/20 rounded-full">
                <Target className="w-16 h-16 text-yellow-400" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-yellow-200 to-yellow-400 bg-clip-text text-transparent">
              Apex FocusTube 
            </h1>
            <p className="text-2xl text-gray-300 mb-4 font-medium">
              Transform YouTube playlists into distraction-free courses
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Paste any YouTube playlist URL and create a focused learning experience. 
              No recommendations, no comments, no distractions — just pure learning.
            </p>
          </div>

          <PlaylistInput 
            onCourseCreated={onCourseCreated} 
            isCreating={isCreating}
            setIsCreating={setIsCreating}
          />

          {/* CTA Buttons */}
          {courses.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <button
                onClick={() => {
                  const coursesSection = document.getElementById('your-courses');
                  coursesSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg border border-gray-600 hover:border-yellow-400/50 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>View Your Courses</span>
              </button>
              <Link
                to="/courses"
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Target className="w-5 h-5" />
                <span>Manage All Courses</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-16 border-t border-gray-800">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose FocusLearn?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center p-6 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-yellow-400/50 transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Clean Playback</h3>
            <p className="text-gray-400">
              No recommendations, comments, or sidebars. Just pure learning content 
              in a distraction-free environment.
            </p>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-yellow-400/50 transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Progress Tracking</h3>
            <p className="text-gray-400">
              Resume exactly where you left off. Mark videos complete and track 
              your learning journey with detailed progress indicators.
            </p>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-yellow-400/50 transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Mission Mode</h3>
            <p className="text-gray-400">
              Clear objectives and sequential progression. Focus on one video 
              at a time with optional order locking.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
          <div className="p-6">
            <div className="flex items-center justify-center mb-2">
              <Youtube className="w-8 h-8 text-yellow-400 mr-2" />
              <span className="text-3xl font-bold text-white">Real API</span>
            </div>
            <p className="text-gray-400">Direct YouTube integration</p>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-8 h-8 text-yellow-400 mr-2" />
              <span className="text-3xl font-bold text-white">Instant</span>
            </div>
            <p className="text-gray-400">Course creation in seconds</p>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-center mb-2">
              <Users className="w-8 h-8 text-yellow-400 mr-2" />
              <span className="text-3xl font-bold text-white">Free</span>
            </div>
            <p className="text-gray-400">No sign-up required</p>
          </div>
        </div>
      </div>

      {/* Your Courses */}
      {courses.length > 0 && (
        <div id="your-courses" className="container mx-auto px-6 py-16 border-t border-gray-800">
          <h2 className="text-3xl font-bold mb-8 text-center">Your Courses</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {courses.map((course) => {
              const completedVideos = course.videos.filter(v => v.completed).length;
              const progressPercent = Math.round((completedVideos / course.videos.length) * 100);
              
              return (
                <Link 
                  key={course.id}
                  to={`/course/${course.id}`}
                  className="group block p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-yellow-400/50 hover:bg-gray-700 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-start space-x-3 mb-4">
                    <div className="w-12 h-12 bg-yellow-400/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-semibold mb-1 group-hover:text-yellow-400 transition-colors truncate">
                        {course.title}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {course.videos.length} videos • {course.totalDuration}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">
                        Progress: {completedVideos}/{course.videos.length}
                      </span>
                      <span className="text-sm font-medium text-yellow-400">
                        {progressPercent}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="container mx-auto px-6 py-8 border-t border-gray-800 text-center text-gray-500">
        <p>Built with ❤️ for focused learning • Made By Aryan Gupta X ApexPlusAI.com </p>
      </footer>
    </div>
  );
}