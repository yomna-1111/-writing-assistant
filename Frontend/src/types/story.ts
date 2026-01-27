// Story Types
/**
 * story type definitions
 */
export interface Scene {
  id: string;
  title: string;
  chapterIndex: number;
  content: string;
  characters: string[]; // character IDs
  createdAt: Date;
  updatedAt: Date;
}

export interface Chapter {
  id: string;
  title: string;
  index: number;
  sceneIds: string[];
  summary?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Story {
  id: string;
  title: string;
  description: string;
  genre: string;
  chapterIds: string[];
  sceneIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * form data types
 * for creating/updating stories, chapters, scenes
 */
export interface SceneFormData {
  title: string;
  chapterIndex: number;
  content: string;
  characters: string[]; // character IDs
}

export interface ChapterFormData {
  title: string;
  index: number;
  sceneIds: string[];
  summary?: string;
}

export interface StoryFormData {
  title: string;
  description: string;
  genre: string;
  chapterIds?: string[];
  sceneIds?: string[];
}

export interface StoryMetadata {
  id: string;
  title: string;
  description: string;
  genre: string;
  chapterCount: number;
  sceneCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface StoryStats {
  totalChapters: number;
  totalScenes: number;
  estimatedReadingTime: number; // in minutes
}

/**
 * story context type
 */
export interface StoryContextType {
  // state
  stories: Story[];
  selectedStory: Story | null;
  chapters: Chapter[];
  selectedChapterId: string | null;
  scenes: Scene[];
  error: string | null;
  loading: boolean;

  // story methods
  addStory: (story: Story) => Promise<void>;
  updateStory: (story: Story) => Promise<void>;
  deleteStory: (id: string) => Promise<void>;
  selectStory: (id: string) => Promise<void>;
  loadStories: () => Promise<void>;

  // chapter methods
  addChapter: (chapter: Chapter) => Promise<void>;
  updateChapter: (chapter: Chapter) => Promise<void>;
  deleteChapter: (id: string) => Promise<void>;
  selectChapter: (id: string | null) => void;
  loadChapters: (storyId: string) => Promise<void>;

  // scene methods
  addScene: (scene: Scene) => Promise<void>;
  updateScene: (scene: Scene) => Promise<void>;
  deleteScene: (id: string) => Promise<void>;
  loadScenes: (chapterId: string) => Promise<void>;

  // utility
  clearError: () => void;
}
