import { useContext } from "react";
import { StoryContext, type StoryContextType } from "../context/StoryContext";

/**
 * custom hook to use Story Context
 * @throws Error if used outside of StoryProvider
 */
export const useStoryContext = (): StoryContextType => {
  const context = useContext(StoryContext);
  if (context === undefined) {
    throw new Error("useStoryContext must be used within a StoryProvider");
  }
  return context;
};
