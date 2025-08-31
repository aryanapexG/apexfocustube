import { Course } from '../types/Course';

const STORAGE_KEY = 'youtube_courses';

export function saveCourse(course: Course): void {
  const courses = getCourses();
  const existingIndex = courses.findIndex(c => c.id === course.id);
  
  if (existingIndex !== -1) {
    courses[existingIndex] = course;
  } else {
    courses.push(course);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

export function getCourses(): Course[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading courses from storage:', error);
    return [];
  }
}

export function deleteCourse(courseId: string): void {
  const courses = getCourses().filter(c => c.id !== courseId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

export function exportProgress(courseId: string): string {
  const course = getCourses().find(c => c.id === courseId);
  if (!course) throw new Error('Course not found');
  
  const progressData = {
    courseTitle: course.title,
    completedVideos: course.videos.filter(v => v.completed).length,
    totalVideos: course.videos.length,
    videos: course.videos.map(v => ({
      title: v.title,
      completed: v.completed,
      progress: v.progress,
      notes: v.notes
    })),
    exportDate: new Date().toISOString()
  };
  
  return JSON.stringify(progressData, null, 2);
}