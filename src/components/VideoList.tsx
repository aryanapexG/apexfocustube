import React from 'react';
import { Play, CheckCircle2, Lock, Clock } from 'lucide-react';
import { VideoItem } from '../types/Course';

interface VideoListProps {
  videos: VideoItem[];
  currentVideoIndex: number;
  onVideoSelect: (index: number) => void;
  canPlayVideo: (index: number) => boolean;
}

export default function VideoList({ videos, currentVideoIndex, onVideoSelect, canPlayVideo }: VideoListProps) {
  return (
    <div className="space-y-4">
      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4">Course Videos</h3>
        <div className="space-y-3">
          {videos.map((video, index) => {
            const isCurrent = index === currentVideoIndex;
            const canPlay = canPlayVideo(index);
            
            return (
              <button
                key={video.id}
                onClick={() => canPlay && onVideoSelect(index)}
                disabled={!canPlay}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 group ${
                  isCurrent 
                    ? 'bg-yellow-400/20 border border-yellow-400/50' 
                    : canPlay
                      ? 'bg-gray-700 hover:bg-gray-600' 
                      : 'bg-gray-800 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {video.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    ) : !canPlay ? (
                      <Lock className="w-5 h-5 text-gray-500" />
                    ) : isCurrent ? (
                      <Play className="w-5 h-5 text-yellow-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-500" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-300">
                        Video {index + 1}
                      </span>
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{video.duration}</span>
                      </div>
                    </div>
                    
                    <h4 className={`text-sm leading-tight mb-2 ${
                      isCurrent ? 'text-white' : 'text-gray-300'
                    }`}>
                      {video.title}
                    </h4>
                    
                    {video.progress > 0 && !video.completed && (
                      <div className="w-full h-1 bg-gray-600 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-yellow-400 transition-all duration-300"
                          style={{ width: `${video.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400 mb-1">
            {Math.round((videos.filter(v => v.completed).length / videos.length) * 100)}%
          </div>
          <div className="text-sm text-gray-400">
            {videos.filter(v => v.completed).length} of {videos.length} complete
          </div>
        </div>
      </div>
    </div>
  );
}