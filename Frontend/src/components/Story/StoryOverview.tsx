import React from "react";
import { useStoryContext } from "../../hooks/useStoryContext";
import type { Scene } from "../../types/story";
import "../../../styles/components/Story/StoryOverview.css";

/**
 * story overview component
 * displays high-level story information and metadata
 */
export const StoryOverview: React.FC = () => {
  const { selectedStory, chapters, scenes } = useStoryContext();

  if (!selectedStory) {
    return (
      <div className="story-overview">
        <div className="story-overview__empty">
          Select a story to view overview
        </div>
      </div>
    );
  }

  const totalWords = scenes.reduce((acc: number, scene: Scene) => {
    const words = scene.content
      .split(/\s+/)
      .filter((w: string) => w.length > 0).length;
    return acc + words;
  }, 0);

  return (
    <div className="story-overview">
      <div className="story-overview__header">
        <h2 className="story-overview__title">{selectedStory.title}</h2>
        <span className="story-overview__genre">{selectedStory.genre}</span>
      </div>

      <div className="story-overview__description">
        <h3>Description</h3>
        <p>{selectedStory.description}</p>
      </div>

      <div className="story-overview__stats">
        <div className="story-overview__stat">
          <span className="story-overview__stat-label">Chapters</span>
          <span className="story-overview__stat-value">{chapters.length}</span>
        </div>
        <div className="story-overview__stat">
          <span className="story-overview__stat-label">Scenes</span>
          <span className="story-overview__stat-value">{scenes.length}</span>
        </div>
        <div className="story-overview__stat">
          <span className="story-overview__stat-label">Words</span>
          <span className="story-overview__stat-value">
            {totalWords.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="story-overview__metadata">
        <div className="story-overview__meta-item">
          <span className="story-overview__meta-label">Created:</span>
          <span className="story-overview__meta-value">
            {new Date(selectedStory.createdAt).toLocaleDateString()}
          </span>
        </div>
        <div className="story-overview__meta-item">
          <span className="story-overview__meta-label">Last Updated:</span>
          <span className="story-overview__meta-value">
            {new Date(selectedStory.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StoryOverview;
