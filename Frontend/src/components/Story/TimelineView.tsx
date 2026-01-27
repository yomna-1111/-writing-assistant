import React from "react";
import { useStoryContext } from "../../hooks/useStoryContext";
import type { Chapter, Scene } from "../../types/story";
import "../../../styles/components/Story/TimelineView.css";

/**
 * timeline view omponent
 * displays visual timeline of chapters and scenes
 */
export const TimelineView: React.FC = () => {
  const { selectedStory, chapters, scenes } = useStoryContext();

  if (!selectedStory || chapters.length === 0) {
    return (
      <div className="timeline-view">
        <div className="timeline-view__empty">
          {selectedStory
            ? "No chapters to display"
            : "Select a story to view timeline"}
        </div>
      </div>
    );
  }

  return (
    <div className="timeline-view">
      <h3 className="timeline-view__title">Story Timeline</h3>

      <div className="timeline-view__timeline">
        {chapters.map((chapter: Chapter, index: number) => {
          const chapterScenes = scenes.filter(
            (s: Scene) => s.chapterIndex === index,
          );
          const totalWords = chapterScenes.reduce(
            (acc: number, scene: Scene) => {
              const words = scene.content
                .split(/\s+/)
                .filter((w: string) => w.length > 0).length;
              return acc + words;
            },
            0,
          );

          return (
            <div key={chapter.id} className="timeline-view__chapter">
              <div className="timeline-view__chapter-marker">
                <div className="timeline-view__marker-dot" />
                <div className="timeline-view__marker-line" />
              </div>

              <div className="timeline-view__chapter-content">
                <div className="timeline-view__chapter-header">
                  <h4 className="timeline-view__chapter-title">
                    Chapter {chapter.index + 1}: {chapter.title}
                  </h4>
                  <span className="timeline-view__chapter-scenes">
                    {chapterScenes.length} scene
                    {chapterScenes.length !== 1 ? "s" : ""}
                  </span>
                </div>

                {chapter.summary && (
                  <p className="timeline-view__chapter-summary">
                    {chapter.summary}
                  </p>
                )}

                <div className="timeline-view__chapter-stats">
                  <span>{totalWords.toLocaleString()} words</span>
                  <span>
                    Updated {new Date(chapter.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                {chapterScenes.length > 0 && (
                  <div className="timeline-view__scenes">
                    <div className="timeline-view__scenes-title">Scenes:</div>
                    <ul className="timeline-view__scenes-list">
                      {chapterScenes.map((scene: Scene, sceneIndex: number) => (
                        <li
                          key={scene.id}
                          className="timeline-view__scene-item"
                        >
                          <span className="timeline-view__scene-number">
                            {sceneIndex + 1}.
                          </span>
                          <span className="timeline-view__scene-title">
                            {scene.title}
                          </span>
                          <span className="timeline-view__scene-length">
                            {
                              scene.content
                                .split(/\s+/)
                                .filter((w: string) => w.length > 0).length
                            }{" "}
                            words
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineView;
