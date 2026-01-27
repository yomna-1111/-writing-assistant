import React, { useCallback, useState } from "react";
import { useStoryContext } from "../../hooks/useStoryContext";
import type { Chapter, Scene } from "../../types/story";
import "../../styles/components/Story/ChapterPlanner.css";

/**
 * chapter planner component
 * manages chapter planning with overview, scenes and metadata
 * part of the story management system
 * features:
 * - create/read/update/delete chapters
 * - auto-generate summaries with gemini api
 * - regenerates summaries on demand
 * - edit chapter title and summary
 * - inline title editing
 * - view metadata and scene count
 *
 * TODO: integrate with backend for API calls
 * - POST /api/chapters/{id}/generate-summary
 * - Body: { chapterId, content, previousSummaries? }
 * - Response: { summary, generatedAt }
 */

export const ChapterPlanner: React.FC = () => {
  const {
    selectedStory,
    chapters,
    scenes,
    addChapter,
    updateChapter,
    deleteChapter,
    selectChapter,
    selectedChapterId,
    loading,
    error: contextError,
    clearError,
  } = useStoryContext();

  // local state
  const [isCreating, setIsCreating] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState("");
  const [newChapterSummary, setNewChapterSummary] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [generatingSummaryId, setGeneratingSummaryId] = useState<string | null>(
    null,
  );
  const [localError, setLocalError] = useState<string | null>(null);

  // error handler
  const displayError = localError || contextError;

  // reset form
  const resetForm = () => {
    setIsCreating(false);
    setNewChapterTitle("");
    setNewChapterSummary("");
    setEditingId(null);
    setEditTitle("");
    setLocalError(null);
  };

  // create chapter
  const handleCreateChapter = useCallback(async () => {
    if (!newChapterTitle.trim()) {
      setLocalError("Chapter title is required");
      return;
    }

    if (!selectedStory) {
      setLocalError("No story selected");
      return;
    }

    try {
      // create new chapter
      const newChapter: Chapter = {
        id: `ch_${Date.now()}`,
        title: newChapterTitle.trim(),
        summary: newChapterSummary.trim() || "No summary yet",
        index: chapters.length,
        sceneIds: [], // initialize empty scene IDs array
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await addChapter(newChapter);
      resetForm();
    } catch (err) {
      setLocalError(
        err instanceof Error ? err.message : "Failed to create chapter",
      );
    }
  }, [
    newChapterTitle,
    newChapterSummary,
    selectedStory,
    chapters.length,
    addChapter,
  ]);

  // update chapter title
  const handleUpdateTitle = useCallback(
    async (chapterId: string) => {
      if (!editTitle.trim()) {
        setLocalError("Chapter title cannot be empty");
        return;
      }

      const chapter = chapters.find((c: Chapter) => c.id === chapterId);
      if (!chapter) return;

      try {
        await updateChapter({
          ...chapter,
          title: editTitle.trim(),
          updatedAt: new Date(),
        });
        setEditingId(null);
        setEditTitle("");
      } catch (err) {
        setLocalError(
          err instanceof Error ? err.message : "Failed to update chapter",
        );
      }
    },
    [editTitle, chapters, updateChapter],
  );

  /**
   * TODO: Implement Gemini Summary Generation
   *
   * this function should:
   * 1. get all scenes for the chapter
   * 2. combine their content
   * 3. send to backend endpoint: POST /api/chapters/{chapterId}/generate-summary
   * 4. backend will call Gemini API with the content
   * 5. receive generated summary
   * 6. update chapter with new summary
   *
   * example implementation:
   *
   * const generateSummaryWithGemini = async (chapterId: string) => {
   *   const chapter = chapters.find((c) => c.id === chapterId);
   *   const chapterScenes = scenes.filter((s) => s.chapterIndex === chapter.index);
   *   const chapterContent = chapterScenes.map((s) => s.content).join('\n\n');
   *
   *   const response = await fetch(`/api/chapters/${chapterId}/generate-summary`, {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify({
   *       chapterId,
   *       content: chapterContent,
   *       previousSummary: chapter.summary,
   *     }),
   *   });
   *
   *   const { summary } = await response.json();
   *
   *   await updateChapter({
   *     ...chapter,
   *     summary,
   *     updatedAt: new Date(),
   *   });
   * };
   */

  // generate summary with Gemini AI
  const handleGenerateSummary = useCallback(
    async (chapterId: string) => {
      const chapter = chapters.find((c: Chapter) => c.id === chapterId);
      if (!chapter) return;

      setGeneratingSummaryId(chapterId);
      setLocalError(null);

      try {
        // get chapter scenes content
        const chapterScenes = scenes.filter(
          (s: Scene) => s.chapterIndex === chapter.index,
        );
        const chapterContent = chapterScenes
          .map((s: Scene) => s.content)
          .join("\n\n");

        if (!chapterContent.trim()) {
          setLocalError("Chapter has no content to summarize");
          setGeneratingSummaryId(null);
          return;
        }

        // TODO: Replace with actual API call to backend
        // this is a placeholder showing the expected flow

        // backend implementation should:
        // 1. receive POST /api/chapters/{chapterId}/generate-summary
        // 2. extract chapter content from request
        // 3. call Gemini API:
        //    - use "gemini-3.0-flash" or similar model
        //    - send prompt with chapter content
        //    - request concise summary (2-3 sentences)
        // 4. return { summary: "..." }

        const response = await fetch(
          `/api/chapters/${chapterId}/generate-summary`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chapterId,
              content: chapterContent,
              previousSummary: chapter.summary,
              // optional: include character names/context if available
              // context: { characters: [], setting: '', tone: '' }
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Failed to generate summary");
        }

        const { summary } = await response.json();

        // update chapter with generated summary
        // use Date objects per Chapter interface
        await updateChapter({
          ...chapter,
          summary,
          updatedAt: new Date(),
        });
      } catch (err) {
        setLocalError(
          err instanceof Error
            ? err.message
            : "Failed to generate summary with Gemini",
        );
      } finally {
        setGeneratingSummaryId(null);
      }
    },
    [chapters, scenes, updateChapter],
  );

  // delete chapter
  const handleDeleteChapter = useCallback(
    async (chapterId: string) => {
      if (!confirm("Delete this chapter? This cannot be undone.")) return;

      try {
        await deleteChapter(chapterId);
      } catch (err) {
        setLocalError(
          err instanceof Error ? err.message : "Failed to delete chapter",
        );
      }
    },
    [deleteChapter],
  );

  if (!selectedStory) {
    return (
      <div className="chapter-planner">
        <div className="chapter-planner__empty">
          Select a story to view chapters
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-planner">
      <div className="chapter-planner__header">
        <h2 className="chapter-planner__title">Chapters</h2>
        {!isCreating && (
          <button
            className="chapter-planner__add-btn"
            onClick={() => setIsCreating(true)}
            disabled={loading}
            type="button"
          >
            + Add Chapter
          </button>
        )}
      </div>

      {/* Error display */}
      {displayError && (
        <div className="chapter-planner__error">
          <p>{displayError}</p>
          <button
            onClick={() => {
              setLocalError(null);
              clearError?.();
            }}
            type="button"
            aria-label="Close error"
          >
            ✕
          </button>
        </div>
      )}

      {/* Create form */}
      {isCreating && (
        <div className="chapter-planner__create-form">
          <input
            type="text"
            className="chapter-planner__input"
            placeholder="Chapter title (e.g., 'The Beginning')"
            value={newChapterTitle}
            onChange={(e) => setNewChapterTitle(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <textarea
            className="chapter-planner__textarea"
            placeholder="Optional: Chapter summary (or leave blank to auto-generate via Gemini)"
            value={newChapterSummary}
            onChange={(e) => setNewChapterSummary(e.target.value)}
            disabled={loading}
            rows={3}
          />
          <div className="chapter-planner__form-actions">
            <button
              className="chapter-planner__btn chapter-planner__btn--save"
              onClick={handleCreateChapter}
              disabled={loading || !newChapterTitle.trim()}
              type="button"
            >
              {loading ? "Creating..." : "Create Chapter"}
            </button>
            <button
              className="chapter-planner__btn chapter-planner__btn--cancel"
              onClick={resetForm}
              disabled={loading}
              type="button"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Chapters list */}
      <div className="chapter-planner__list">
        {chapters.length === 0 ? (
          <div className="chapter-planner__empty">
            No chapters yet. Create one to start!
          </div>
        ) : (
          chapters.map((chapter: Chapter) => {
            const chapterScenes = scenes.filter(
              (s: Scene) => s.chapterIndex === chapter.index,
            );
            const isSelected = selectedChapterId === chapter.id;
            const isEditing = editingId === chapter.id;
            const isGenerating = generatingSummaryId === chapter.id;

            return (
              <div
                key={chapter.id}
                className={`chapter-planner__item ${isSelected ? "chapter-planner__item--selected" : ""}`}
                onClick={() => selectChapter(chapter.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    selectChapter(chapter.id);
                  }
                }}
              >
                <div className="chapter-planner__item-content">
                  {/* Title editing */}
                  {isEditing ? (
                    <div className="chapter-planner__edit-form">
                      <input
                        type="text"
                        className="chapter-planner__edit-input"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="chapter-planner__edit-actions">
                        <button
                          className="chapter-planner__edit-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateTitle(chapter.id);
                          }}
                          type="button"
                        >
                          Save
                        </button>
                        <button
                          className="chapter-planner__edit-btn chapter-planner__edit-btn--cancel"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingId(null);
                            setEditTitle("");
                          }}
                          type="button"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="chapter-planner__item-header">
                        <span className="chapter-planner__chapter-number">
                          Chapter {chapter.index + 1}
                        </span>
                        <h3 className="chapter-planner__item-title">
                          {chapter.title}
                        </h3>
                      </div>

                      {/* Summary section with Gemini integration */}
                      <div className="chapter-planner__summary-section">
                        <p className="chapter-planner__item-summary">
                          {chapter.summary ||
                            "No summary yet. Generate one with AI!"}
                        </p>
                        <div className="chapter-planner__summary-actions">
                          <button
                            className="chapter-planner__summary-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleGenerateSummary(chapter.id);
                            }}
                            disabled={isGenerating}
                            title={
                              isGenerating
                                ? "Generating summary..."
                                : "Auto-generate summary with Gemini AI"
                            }
                            type="button"
                            aria-label={
                              isGenerating
                                ? "Generating summary"
                                : "Generate summary with AI"
                            }
                          >
                            {isGenerating
                              ? "✨ Generating..."
                              : "✨ Generate Summary"}
                          </button>
                        </div>
                      </div>

                      <div className="chapter-planner__item-meta">
                        <span>
                          {chapterScenes.length} scene
                          {chapterScenes.length !== 1 ? "s" : ""}
                        </span>
                        <span>
                          Updated {chapter.updatedAt.toLocaleDateString()}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Action buttons */}
                {!isEditing && (
                  <div className="chapter-planner__item-actions">
                    <button
                      className="chapter-planner__action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingId(chapter.id);
                        setEditTitle(chapter.title);
                      }}
                      title="Edit title"
                      type="button"
                      aria-label="Edit chapter title"
                    >
                      ✎
                    </button>
                    <button
                      className="chapter-planner__action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteChapter(chapter.id);
                      }}
                      title="Delete chapter"
                      type="button"
                      aria-label="Delete chapter"
                    >
                      🗑
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="chapter-planner__loading">Loading chapters...</div>
      )}
    </div>
  );
};

export default ChapterPlanner;
