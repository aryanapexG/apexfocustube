import React, { useState } from 'react';
import { Loader2, ExternalLink, AlertCircle, Youtube } from 'lucide-react';
import { Course } from '../types/Course';
import { parsePlaylist } from '../utils/youtube';
import { generateId } from '../utils/helpers';

interface PlaylistInputProps {
  onCourseCreated: (course: Course) => void;
  isCreating: boolean;
  setIsCreating: (creating: boolean) => void;
}

export default function PlaylistInput({ onCourseCreated, isCreating, setIsCreating }: PlaylistInputProps) {
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!playlistUrl.trim()) return;

    setIsCreating(true);
    setError('');

    try {
      const courseData = await parsePlaylist(playlistUrl);
      
      const course: Course = {
        id: generateId(),
        title: courseData.title,
        description: courseData.description || '',
        videos: courseData.videos.map(video => ({
          ...video,
          progress: 0,
          completed: false,
          lastWatched: 0
        })),
        created: Date.now(),
        lockInOrder: false,
        totalDuration: courseData.totalDuration
      };

      onCourseCreated(course);
      setPlaylistUrl('');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create course. Please check the playlist URL and try again.';
      setError(errorMessage);
      console.error('Error creating course:', err);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="playlist-url" className="block text-lg font-medium text-gray-300 mb-3">
            YouTube Playlist URL
          </label>
          <div className="relative">
            <input
              id="playlist-url"
              type="url"
              value={playlistUrl}
              onChange={(e) => setPlaylistUrl(e.target.value)}
              placeholder="https://www.youtube.com/playlist?list=..."
              className="w-full px-4 py-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
              disabled={isCreating}
              required
            />
            <Youtube className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
          </div>
          <p className="mt-2 text-sm text-gray-400">
            Paste any public YouTube playlist URL to create your course
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-900/50 border border-red-600 rounded-lg animate-fade-in">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-medium text-red-200 mb-1">Error Creating Course</h3>
                <p className="text-sm text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isCreating || !playlistUrl.trim()}
          className="w-full px-6 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-semibold rounded-lg hover:from-yellow-500 hover:to-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-3"
        >
          {isCreating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Creating Course...</span>
            </>
          ) : (
            <>
              <Youtube className="w-5 h-5" />
              <span>Create Course</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>✓ Real YouTube API integration • ✓ Progress saves locally</p>
        <p className="mt-2">✓ Distraction-free learning experience</p>
      </div>
    </div>
  );
}