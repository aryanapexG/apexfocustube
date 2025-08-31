import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Settings, Lock, Unlock, BookOpen } from 'lucide-react';
import { Course } from '../types/Course';
import VideoPlayer from './VideoPlayer';
import VideoList from './VideoList';
import ProgressBar from './ProgressBar';
import { saveCourse } from '../utils/storage';

interface CoursePageProps {
  courses: Course[];
  onProgressUpdate: (courseId: string, videoId: string, progress: number, completed: boolean) => void;
}

export default function CoursePage({ courses, onProgressUpdate }: CoursePageProps) {
  const { id } = useParams<{ id: string }>();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [lockInOrder, setLockInOrder] = useState(false);

  const course = courses.find(c => c.id === id);

  useEffect(() => {
    if (course) {
      setLockInOrder(course.lockInOrder);
      // Find last watched video or first incomplete video
      const lastWatchedIndex = course.videos.findIndex(v => v.lastWatched > 0 && !v.completed);
      if (lastWatchedIndex !== -1) {
        setCurrentVideoIndex(lastWatchedIndex);
      } else {
        // Find first incomplete video
        const firstIncompleteIndex = course.videos.findIndex(v => !v.completed);
        if (firstIncompleteIndex !== -1) {
          setCurrentVideoIndex(firstIncompleteIndex);
        }
      }
    }
  }, [course]);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">Course not found</h1>
          <p className="text-gray-400 mb-6">The course you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  const currentVideo = course.videos[currentVideoIndex];
  const completedVideos = course.videos.filter(v => v.completed).length;
  const progressPercent = Math.round((completedVideos / course.videos.length) * 100);

  const handleVideoComplete = () => {
    onProgressUpdate(course.id, currentVideo.id, 100, true);
    
    // Auto-advance to next video after a short delay
    if (currentVideoIndex < course.videos.length - 1) {
      setTimeout(() => {
        setCurrentVideoIndex(currentVideoIndex + 1);
      }, 2000);
    }
  };

  const handleVideoProgress = (progress: number) => {
    onProgressUpdate(course.id, currentVideo.id, progress, false);
  };

  const canPlayVideo = (index: number) => {
    if (!lockInOrder) return true;
    if (index === 0) return true;
    return course.videos[index - 1].completed;
  };

  const handleLockToggle = (newLockState: boolean) => {
    setLockInOrder(newLockState);
    // Update the course in storage
    const updatedCourse = { ...course, lockInOrder: newLockState };
    saveCourse(updatedCourse);
  };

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
                <span>Back</span>
              </Link>
              <div className="border-l border-gray-600 pl-4">
                <h1 className="text-xl font-semibold truncate max-w-md">{course.title}</h1>
                <p className="text-sm text-gray-400">
                  {course.videos.length} videos • {course.totalDuration}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <ProgressBar progress={progressPercent} />
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200"
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-gray-800 border-b border-gray-700 animate-slide-down">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={lockInOrder}
                    onChange={(e) => handleLockToggle(e.target.checked)}
                    className="w-4 h-4 text-yellow-400 bg-gray-700 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
                  />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    Lock videos in order
                  </span>
                  {lockInOrder ? 
                    <Lock className="w-4 h-4 text-yellow-400" /> : 
                    <Unlock className="w-4 h-4 text-gray-400" />
                  }
                </label>
              </div>
              <p className="text-xs text-gray-500">
                When enabled, you must complete videos in sequence
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 h-[calc(100vh-theme(spacing.20))]">
        <div className="grid lg:grid-cols-4 gap-8 h-full">
          {/* Video List */}
          <div className="lg:col-span-1 order-2 lg:order-1 overflow-y-auto lg:max-h-full">
            <VideoList 
              videos={course.videos}
              currentVideoIndex={currentVideoIndex}
              onVideoSelect={setCurrentVideoIndex}
              canPlayVideo={canPlayVideo}
            />
          </div>

          {/* Video Player */}
          <div className="lg:col-span-3 order-1 lg:order-2 lg:sticky lg:top-8 lg:h-fit">
            <VideoPlayer 
              video={currentVideo}
              onVideoComplete={handleVideoComplete}
              onProgress={handleVideoProgress}
              canPlay={canPlayVideo(currentVideoIndex)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}