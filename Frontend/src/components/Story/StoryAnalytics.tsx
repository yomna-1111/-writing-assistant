import React from "react";
import { useStoryContext } from "../../hooks/useStoryContext";
import type { Chapter, Scene } from "../../types/story";
import "../../../styles/components/Story/StoryAnalytics.css";

/**
 * story analytics component
 * displays story statistics and analytics
 */
export const StoryAnalytics: React.FC = () => {
  const { selectedStory, chapters, scenes } = useStoryContext();

  if (!selectedStory) {
    return (
      <div className="story-analytics">
        <div className="story-analytics__empty">
          Select a story to view analytics
        </div>
      </div>
    );
  }

  const totalChapters = chapters.length;
  const totalScenes = scenes.length;
  const totalWords = scenes.reduce((acc: number, scene: Scene) => {
    const words = scene.content
      .split(/\s+/)
      .filter((w: string) => w.length > 0).length;
    return acc + words;
  }, 0);
  const totalCharacters = scenes.reduce(
    (acc: number, scene: Scene) => acc + scene.content.length,
    0,
  );
  const avgSceneLength =
    totalScenes > 0 ? Math.round(totalWords / totalScenes) : 0;

  return (
    <div className="story-analytics">
      <h3 className="story-analytics__title">Story Analytics</h3>

      <div className="story-analytics__grid">
        {/* Total Chapters */}
        <div className="story-analytics__card story-analytics__card--chapters">
          <div className="story-analytics__card-value">{totalChapters}</div>
          <div className="story-analytics__card-label">Chapters</div>
        </div>

        {/* Total Scenes */}
        <div className="story-analytics__card story-analytics__card--scenes">
          <div className="story-analytics__card-value">{totalScenes}</div>
          <div className="story-analytics__card-label">Scenes</div>
        </div>

        {/* Total Words */}
        <div className="story-analytics__card story-analytics__card--words">
          <div className="story-analytics__card-value">
            {totalWords.toLocaleString()}
          </div>
          <div className="story-analytics__card-label">Words</div>
        </div>

        {/* Total Characters */}
        <div className="story-analytics__card story-analytics__card--characters">
          <div className="story-analytics__card-value">
            {totalCharacters.toLocaleString()}
          </div>
          <div className="story-analytics__card-label">Characters</div>
        </div>

        {/* Avg Scene Length */}
        <div className="story-analytics__card story-analytics__card--avg">
          <div className="story-analytics__card-value">{avgSceneLength}</div>
          <div className="story-analytics__card-label">Avg Words/Scene</div>
        </div>

        {/* Genre */}
        <div className="story-analytics__card story-analytics__card--genre">
          <div className="story-analytics__card-value">
            {selectedStory.genre}
          </div>
          <div className="story-analytics__card-label">Genre</div>
        </div>
      </div>

      {/* Progress */}
      <div className="story-analytics__progress">
        <h4 className="story-analytics__progress-title">Writing Progress</h4>
        <div className="story-analytics__progress-bar">
          <div
            className="story-analytics__progress-fill"
            style={{
              width: `${Math.min((totalWords / 50000) * 100, 100)}%`,
            }}
          />
        </div>
        <p className="story-analytics__progress-text">
          {totalWords.toLocaleString()} / 50,000 words (50k target)
        </p>
      </div>

      {/* Chapter Breakdown */}
      <div className="story-analytics__chapters">
        <h4 className="story-analytics__chapters-title">Chapters</h4>
        <ul className="story-analytics__chapters-list">
          {chapters.map((chapter: Chapter) => {
            const chapterScenes = scenes.filter(
              (s: Scene) => s.chapterIndex === chapter.index,
            );
            const chapterWords = chapterScenes.reduce(
              (acc: number, scene: Scene) => {
                const words = scene.content
                  .split(/\s+/)
                  .filter((w: string) => w.length > 0).length;
                return acc + words;
              },
              0,
            );

            return (
              <li key={chapter.id} className="story-analytics__chapter-item">
                <span className="story-analytics__chapter-name">
                  {chapter.title}
                </span>
                <span className="story-analytics__chapter-stats">
                  {chapterScenes.length} scenes •{" "}
                  {chapterWords.toLocaleString()} words
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default StoryAnalytics;
