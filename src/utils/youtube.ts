import axios from 'axios';

const API_KEY = 'AIzaSyDdJ-1tSbqDawRWsfsshwkFLlbX6u1OzB4';
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export interface PlaylistData {
  title: string;
  description: string;
  videos: {
    id: string;
    title: string;
    thumbnail: string;
    duration: string;
  }[];
  totalDuration: string;
}

export async function parsePlaylist(playlistUrl: string): Promise<PlaylistData> {
  try {
    const playlistId = extractPlaylistId(playlistUrl);
    if (!playlistId) {
      throw new Error('Invalid YouTube playlist URL. Please check the URL and try again.');
    }

    // Fetch playlist details
    const playlistResponse = await axios.get(`${BASE_URL}/playlists`, {
      params: {
        part: 'snippet',
        id: playlistId,
        key: API_KEY
      }
    });

    if (!playlistResponse.data.items || playlistResponse.data.items.length === 0) {
      throw new Error('Playlist not found or is private. Please check the URL and ensure the playlist is public.');
    }

    const playlist = playlistResponse.data.items[0];

    // Fetch playlist items (videos)
    const videosResponse = await axios.get(`${BASE_URL}/playlistItems`, {
      params: {
        part: 'snippet',
        playlistId: playlistId,
        maxResults: 50,
        key: API_KEY
      }
    });

    if (!videosResponse.data.items || videosResponse.data.items.length === 0) {
      throw new Error('No videos found in this playlist.');
    }

    // Get video IDs for duration lookup
    const videoIds = videosResponse.data.items.map((item: any) => item.snippet.resourceId.videoId);

    // Fetch video details for durations
    const videoDetailsResponse = await axios.get(`${BASE_URL}/videos`, {
      params: {
        part: 'contentDetails',
        id: videoIds.join(','),
        key: API_KEY
      }
    });

    // Process videos with durations
    const videos = videosResponse.data.items.map((item: any, index: number) => {
      const videoDetail = videoDetailsResponse.data.items.find((detail: any) => 
        detail.id === item.snippet.resourceId.videoId
      );
      
      return {
        id: item.snippet.resourceId.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url || '',
        duration: videoDetail ? formatDuration(videoDetail.contentDetails.duration) : '0:00'
      };
    });

    // Calculate total duration
    const totalDuration = calculateTotalDuration(videos.map(v => v.duration));

    return {
      title: playlist.snippet.title,
      description: playlist.snippet.description || '',
      videos,
      totalDuration
    };

  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 403) {
        throw new Error('API quota exceeded or invalid API key. Please try again later.');
      } else if (error.response?.status === 404) {
        throw new Error('Playlist not found. Please check the URL and ensure the playlist is public.');
      } else {
        throw new Error(`API Error: ${error.response?.data?.error?.message || error.message}`);
      }
    }
    throw error;
  }
}

function extractPlaylistId(url: string): string | null {
  const regex = /[?&]list=([a-zA-Z0-9_-]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

function formatDuration(isoDuration: string): string {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '0:00';

  const hours = parseInt(match[1] || '0');
  const minutes = parseInt(match[2] || '0');
  const seconds = parseInt(match[3] || '0');

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function calculateTotalDuration(durations: string[]): string {
  let totalSeconds = 0;
  
  durations.forEach(duration => {
    const parts = duration.split(':').map(Number);
    if (parts.length === 3) {
      totalSeconds += parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) {
      totalSeconds += parts[0] * 60 + parts[1];
    }
  });
  
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}