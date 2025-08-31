import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, MessageCircle, CheckCircle2, Lock } from 'lucide-react';
import { VideoItem } from '../types/Course';

interface VideoPlayerProps {
  video: VideoItem;
  onVideoComplete: () => void;
  onProgress: (progress: number) => void;
  canPlay: boolean;
}

export default function VideoPlayer({ video, onVideoComplete, onProgress, canPlay }: VideoPlayerProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState(video.notes || '');
  const [isVideoReady, setIsVideoReady] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  // YouTube embed URL with parameters to hide clutter and enable API
  const embedUrl = `https://www.youtube.com/embed/${video.id}?` +
    'enablejsapi=1&' +
    'rel=0&' +
    'modestbranding=1&' +
    'controls=1&' +
    'showinfo=0&' +
    'fs=1&' +
    'cc_load_policy=0&' +
    'iv_load_policy=3&' +
    'autohide=1&' +
    'origin=' + window.location.origin;

  useEffect(() => {
    // Simulate video ready state
    const timer = setTimeout(() => {
      setIsVideoReady(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, [video.id]);

  const handleMarkComplete = () => {
    onProgress(100);
    onVideoComplete();
  };

  const handleSaveNotes = () => {
    // In a real app, this would save to the course data
    console.log('Saving notes for video:', video.id, notes);
  };

  if (!canPlay) {
    return (
      <div className="space-y-4">
        <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center border-2 border-gray-700">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Lock className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-300">Video Locked</h3>
            <p className="text-gray-400">Complete the previous video to unlock this one</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Video Player */}
      <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl">
        <iframe
          ref={playerRef}
          src={embedUrl}
          className="w-full aspect-video"
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        
        {video.completed && (
          <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full flex items-center space-x-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm font-medium">Completed</span>
          </div>
        )}

        {!isVideoReady && (
          <div className="absolute inset-0 bg-gray-900/80 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-300">Loading video...</p>
            </div>
          </div>
        )}
      </div>

      {/* Video Info */}
      <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-2 text-white">{video.title}</h2>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Duration: {video.duration}</span>
              {video.progress > 0 && (
                <span>Progress: {Math.round(video.progress)}%</span>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowNotes(!showNotes)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Notes</span>
            </button>
            
            {!video.completed && (
              <button
                onClick={handleMarkComplete}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors text-white"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Complete</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-300"
            style={{ width: `${video.progress}%` }}
          />
        </div>

        {/* Notes Section */}
        {showNotes && (
          <div className="mt-6 p-4 bg-gray-900 rounded-lg animate-slide-down">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Your Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your notes about this video..."
              className="w-full h-32 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
            />
            <button 
              onClick={handleSaveNotes}
              className="mt-2 px-4 py-2 bg-yellow-400 text-gray-900 font-medium rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Save Notes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}