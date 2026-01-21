import React, { createContext, useState, useCallback } from "react";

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
 * story context type
 */
export interface StoryContextType {
  stories: Story[];
  selectedStory: Story | null;
  chapters: Chapter[];
  scenes: Scene[];
  error: string | null;

  // Story methods
  addStory: (story: Story) => void;
  updateStory: (story: Story) => void;
  deleteStory: (id: string) => void;
  selectStory: (id: string) => void;

  // Chapter methods
  addChapter: (chapter: Chapter) => void;
  updateChapter: (chapter: Chapter) => void;
  deleteChapter: (id: string) => void;

  // Scene methods
  addScene: (scene: Scene) => void;
  updateScene: (scene: Scene) => void;
  deleteScene: (id: string) => void;

  clearError: () => void;
}

/**
 * create story context
 */
const StoryContext = createContext<StoryContextType | undefined>(undefined);

/**
 * story provider component
 */
interface StoryProviderProps {
  children: React.ReactNode;
  initialStories?: Story[];
}

export const StoryProvider: React.FC<StoryProviderProps> = ({
  children,
  initialStories = [],
}) => {
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [error, setError] = useState<string | null>(null);

  // story methods
  const addStory = useCallback((story: Story) => {
    setStories((prev) => [...prev, story]);
    setError(null);
  }, []);

  const updateStory = useCallback(
    (story: Story) => {
      setStories((prev) => prev.map((s) => (s.id === story.id ? story : s)));

      if (selectedStory?.id === story.id) {
        setSelectedStory(story);
      }
      setError(null);
    },
    [selectedStory?.id],
  );

  const deleteStory = useCallback(
    (id: string) => {
      setStories((prev) => prev.filter((s) => s.id !== id));

      if (selectedStory?.id === id) {
        setSelectedStory(null);
      }
      setError(null);
    },
    [selectedStory?.id],
  );

  const selectStory = useCallback(
    (id: string) => {
      const story = stories.find((s) => s.id === id);
      if (story) {
        setSelectedStory(story);
        setError(null);
      } else {
        setError(`Story with id ${id} not found`);
      }
    },
    [stories],
  );

  // chapter methods
  const addChapter = useCallback((chapter: Chapter) => {
    setChapters((prev) => [...prev, chapter]);
    setError(null);
  }, []);

  const updateChapter = useCallback((chapter: Chapter) => {
    setChapters((prev) => prev.map((c) => (c.id === chapter.id ? chapter : c)));
    setError(null);
  }, []);

  const deleteChapter = useCallback((id: string) => {
    setChapters((prev) => prev.filter((c) => c.id !== id));
    setError(null);
  }, []);

  // scene methods
  const addScene = useCallback((scene: Scene) => {
    setScenes((prev) => [...prev, scene]);
    setError(null);
  }, []);

  const updateScene = useCallback((scene: Scene) => {
    setScenes((prev) => prev.map((s) => (s.id === scene.id ? scene : s)));
    setError(null);
  }, []);

  const deleteScene = useCallback((id: string) => {
    setScenes((prev) => prev.filter((s) => s.id !== id));
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: StoryContextType = {
    stories,
    selectedStory,
    chapters,
    scenes,
    error,
    addStory,
    updateStory,
    deleteStory,
    selectStory,
    addChapter,
    updateChapter,
    deleteChapter,
    addScene,
    updateScene,
    deleteScene,
    clearError,
  };

  return (
    <StoryContext.Provider value={value}>{children}</StoryContext.Provider>
  );
};

export { StoryContext };
