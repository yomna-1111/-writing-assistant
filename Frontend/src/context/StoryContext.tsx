import React, { createContext, useState, useCallback } from "react";
import type { Story, Chapter, Scene, StoryContextType } from "../types/story";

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
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    null,
  );
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * API integration point - story methods
   * TODO: Replace with actual API calls to your backend
   */

  // load all stories from database
  const loadStories = useCallback(async () => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch('/api/stories');
      // const data = await response.json();
      // setStories(data);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load stories";
      setError(message);
      console.error("Load stories error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // add story to database
  const addStory = useCallback(async (story: Story) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch('/api/stories', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(story),
      // });
      // const data = await response.json();
      // setStories((prev) => [...prev, data]);

      // Temporary: update local state only
      setStories((prev) => [...prev, story]);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to add story";
      setError(message);
      console.error("Add story error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // update story in database
  const updateStory = useCallback(
    async (story: Story) => {
      setLoading(true);
      try {
        // TODO: Implement API call
        // const response = await fetch(`/api/stories/${story.id}`, {
        //   method: 'PUT',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(story),
        // });
        // const data = await response.json();

        setStories((prev) => prev.map((s) => (s.id === story.id ? story : s)));
        if (selectedStory?.id === story.id) {
          setSelectedStory(story);
        }
        setError(null);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to update story";
        setError(message);
        console.error("Update story error:", err);
      } finally {
        setLoading(false);
      }
    },
    [selectedStory?.id],
  );

  // delete story from database
  const deleteStory = useCallback(
    async (id: string) => {
      setLoading(true);
      try {
        // TODO: Implement API call
        // const response = await fetch(`/api/stories/${id}`, {
        //   method: 'DELETE',
        // });

        setStories((prev) => prev.filter((s) => s.id !== id));
        if (selectedStory?.id === id) {
          setSelectedStory(null);
        }
        setError(null);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to delete story";
        setError(message);
        console.error("Delete story error:", err);
      } finally {
        setLoading(false);
      }
    },
    [selectedStory?.id],
  );

  // select story
  const selectStory = useCallback(
    async (id: string) => {
      try {
        const story = stories.find((s) => s.id === id);
        if (story) {
          setSelectedStory(story);
          // TODO: Load chapters for selected story
          // await loadChapters(id);
          setError(null);
        } else {
          setError(`Story with id ${id} not found`);
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to select story";
        setError(message);
        console.error("Select story error:", err);
      }
    },
    [stories],
  );

  /**
   * API integration point - chapter methods
   * TODO: Replace with actual API calls to your backend
   */

  // load chapters for a story
  const loadChapters = useCallback(async (storyId: string) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch(`/api/stories/${storyId}/chapters`);
      // const data = await response.json();
      // setChapters(data);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load chapters";
      setError(message);
      console.error("Load chapters error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // add chapter to database
  const addChapter = useCallback(async (chapter: Chapter) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch('/api/chapters', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(chapter),
      // });
      // const data = await response.json();

      setChapters((prev) => [...prev, chapter]);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to add chapter";
      setError(message);
      console.error("Add chapter error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // update chapter in database
  const updateChapter = useCallback(async (chapter: Chapter) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch(`/api/chapters/${chapter.id}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(chapter),
      // });
      // const data = await response.json();

      setChapters((prev) =>
        prev.map((c) => (c.id === chapter.id ? chapter : c)),
      );
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update chapter";
      setError(message);
      console.error("Update chapter error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // delete chapter from database
  const deleteChapter = useCallback(async (id: string) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch(`/api/chapters/${id}`, {
      //   method: 'DELETE',
      // });

      setChapters((prev) => prev.filter((c) => c.id !== id));
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete chapter";
      setError(message);
      console.error("Delete chapter error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // select chapter
  const selectChapter = useCallback((id: string | null) => {
    setSelectedChapterId(id);
    if (id) {
      // TODO: Load scenes for selected chapter
      // loadScenes(id);
    }
  }, []);

  /**
   * API integration point - scene methods
   * TODO: Replace with actual API calls to your backend
   */

  // load scenes for a chapter
  const loadScenes = useCallback(async (chapterId: string) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch(`/api/chapters/${chapterId}/scenes`);
      // const data = await response.json();
      // setScenes(data);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load scenes";
      setError(message);
      console.error("Load scenes error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // add scene to database
  const addScene = useCallback(async (scene: Scene) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch('/api/scenes', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(scene),
      // });
      // const data = await response.json();

      setScenes((prev) => [...prev, scene]);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to add scene";
      setError(message);
      console.error("Add scene error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // update scene in database
  const updateScene = useCallback(async (scene: Scene) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch(`/api/scenes/${scene.id}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(scene),
      // });
      // const data = await response.json();

      setScenes((prev) => prev.map((s) => (s.id === scene.id ? scene : s)));
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update scene";
      setError(message);
      console.error("Update scene error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // delete scene from database
  const deleteScene = useCallback(async (id: string) => {
    setLoading(true);
    try {
      // TODO: Implement API call
      // const response = await fetch(`/api/scenes/${id}`, {
      //   method: 'DELETE',
      // });

      setScenes((prev) => prev.filter((s) => s.id !== id));
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete scene";
      setError(message);
      console.error("Delete scene error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: StoryContextType = {
    // state
    stories,
    selectedStory,
    chapters,
    selectedChapterId,
    scenes,
    error,
    loading,

    // story methods
    addStory,
    updateStory,
    deleteStory,
    selectStory,
    loadStories,

    // chapter methods
    addChapter,
    updateChapter,
    deleteChapter,
    selectChapter,
    loadChapters,

    // scene methods
    addScene,
    updateScene,
    deleteScene,
    loadScenes,

    // utility
    clearError,
  };

  return (
    <StoryContext.Provider value={value}>{children}</StoryContext.Provider>
  );
};

export { StoryContext };
