export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  progress: number;
  completed: boolean;
  lastWatched: number;
  notes?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  videos: VideoItem[];
  created: number;
  lockInOrder: boolean;
  totalDuration: string;
}