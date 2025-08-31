import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Play, Trash2, Download, Search, Filter, Clock, Target, ArrowLeft } from 'lucide-react';
import { Course } from '../types/Course';
import { deleteCourse, exportProgress } from '../utils/storage';

interface CoursesPageProps {
  courses: Course[];
  onCourseDeleted: (courseId: string) => void;
}

export default function CoursesPage({ courses, onCourseDeleted }: CoursesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'progress' | 'title'>('recent');

  const filteredAndSortedCourses = courses
    .filter(course => 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return b.created - a.created;
        case 'progress':
          const aProgress = (a.videos.filter(v => v.completed).length / a.videos.length) * 100;
          const bProgress = (b.videos.filter(v => v.completed).length / b.videos.length) * 100;
          return bProgress - aProgress;
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  const handleDeleteCourse = (courseId: string, courseTitle: string) => {
    if (window.confirm(`Are you sure you want to delete "${courseTitle}"? This action cannot be undone.`)) {
      deleteCourse(courseId);
      onCourseDeleted(courseId);
    }
  };

  const handleExportProgress = (courseId: string, courseTitle: string) => {
    try {
      const progressData = exportProgress(courseId);
      const blob = new Blob([progressData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${courseTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_progress.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      alert('Failed to export progress. Please try again.');
    }
  };

  const totalCourses = courses.length;
  const completedCourses = courses.filter(course => 
    course.videos.every(video => video.completed)
  ).length;
  const inProgressCourses = courses.filter(course => 
    course.videos.some(video => video.completed) && 
    !course.videos.every(video => video.completed)
  ).length;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800/95 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Home</span>
              </Link>
              <div className="border-l border-gray-600 pl-4">
                <h1 className="text-2xl font-bold">Your Courses</h1>
                <p className="text-sm text-gray-400">
                  Manage and track your learning progress
                </p>
              </div>
            </div>
            
            <Link
              to="/"
              className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-lg transition-colors flex items-center space-x-2"
            >
              <Target className="w-4 h-4" />
              <span>Create New Course</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {courses.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-12 h-12 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold mb-4">No courses yet</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Start your learning journey by creating your first course from a YouTube playlist.
            </p>
            <Link
              to="/"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
            >
              <Target className="w-5 h-5" />
              <span>Create Your First Course</span>
            </Link>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{totalCourses}</p>
                    <p className="text-gray-400 text-sm">Total Courses</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{completedCourses}</p>
                    <p className="text-gray-400 text-sm">Completed</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                    <Play className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{inProgressCourses}</p>
                    <p className="text-gray-400 text-sm">In Progress</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'recent' | 'progress' | 'title')}
                  className="pl-10 pr-8 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent appearance-none cursor-pointer"
                >
                  <option value="recent">Most Recent</option>
                  <option value="progress">By Progress</option>
                  <option value="title">Alphabetical</option>
                </select>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedCourses.map((course) => {
                const completedVideos = course.videos.filter(v => v.completed).length;
                const progressPercent = Math.round((completedVideos / course.videos.length) * 100);
                const isCompleted = progressPercent === 100;
                
                return (
                  <div 
                    key={course.id}
                    className="bg-gray-800 rounded-lg border border-gray-700 hover:border-yellow-400/50 transition-all duration-300 overflow-hidden group"
                  >
                    {/* Course Header */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            isCompleted ? 'bg-green-500/20' : 'bg-yellow-400/20'
                          }`}>
                            {isCompleted ? (
                              <Target className="w-6 h-6 text-green-400" />
                            ) : (
                              <BookOpen className="w-6 h-6 text-yellow-400" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold mb-1 group-hover:text-yellow-400 transition-colors line-clamp-2">
                              {course.title}
                            </h3>
                            <div className="flex items-center space-x-3 text-sm text-gray-400">
                              <span>{course.videos.length} videos</span>
                              <span>•</span>
                              <div className="flex items-center space-x-1">
                                <Clock className="w-3 h-3" />
                                <span>{course.totalDuration}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-400">
                            Progress: {completedVideos}/{course.videos.length}
                          </span>
                          <span className={`text-sm font-medium ${
                            isCompleted ? 'text-green-400' : 'text-yellow-400'
                          }`}>
                            {progressPercent}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              isCompleted 
                                ? 'bg-gradient-to-r from-green-400 to-green-500' 
                                : 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                            }`}
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <Link
                          to={`/course/${course.id}`}
                          className="flex items-center space-x-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium rounded-lg transition-colors"
                        >
                          <Play className="w-4 h-4" />
                          <span>{isCompleted ? 'Review' : 'Continue'}</span>
                        </Link>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleExportProgress(course.id, course.title)}
                            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                            title="Export Progress"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCourse(course.id, course.title)}
                            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Delete Course"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredAndSortedCourses.length === 0 && searchTerm && (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No courses found</h3>
                <p className="text-gray-400">
                  Try adjusting your search terms or create a new course.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}