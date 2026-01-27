import React, { useState, useCallback, useMemo } from "react";
import type { Chapter, Scene } from "../../context/StoryContext";
import { Button } from "../shared/Button";
import "../../styles/components/Editor/EditorLayout.css";

export interface CenterColumnProps {
  storyId: string;
  chapters: Chapter[];
  selectedChapterId?: string | null;
  onSelectChapter?: (chapterId: string) => void;
  onCreateChapter?: (
    chapter: Omit<Chapter, "id" | "createdAt" | "updatedAt">,
  ) => void;
  onDeleteChapter?: (chapterId: string) => void;
  onUpdateChapter?: (chapter: Chapter) => void;
  onContentChange?: () => void;
}

/**
 * center column component
 * chapter selector and metadata editor
 * features:
 * - chapter list with selection
 * - chapter metadata display (title, index, scene count)
 * - quick stats and summary
 * - add/edit/delete chapter functionality
 */
export const CenterColumn: React.FC<CenterColumnProps> = ({
  storyId,
  chapters,
  selectedChapterId,
  onSelectChapter,
  onCreateChapter,
  onDeleteChapter,
  onUpdateChapter,
  onContentChange,
}) => {
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);
  const [newChapterTitle, setNewChapterTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [editTitle, setEditTitle] = useState("");

  // find selected chapter
  const selectedChapter = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId),
    [chapters, selectedChapterId],
  );

  // handle chapter selection
  const handleSelectChapter = useCallback(
    (chapterId: string) => {
      onSelectChapter?.(chapterId);
      setEditingChapterId(null);
      onContentChange?.();
    },
    [onSelectChapter, onContentChange],
  );

  // handle create chapter
  const handleCreateChapter = useCallback(() => {
    if (!newChapterTitle.trim()) return;

    const newChapter: Omit<Chapter, "id" | "createdAt" | "updatedAt"> = {
      title: newChapterTitle,
      index: chapters.length,
      sceneIds: [],
      summary: "",
    };

    onCreateChapter?.(newChapter);
    setNewChapterTitle("");
    setIsCreating(false);
    onContentChange?.();
  }, [newChapterTitle, chapters.length, onCreateChapter, onContentChange]);

  // handle edit chapter
  const handleEditChapter = useCallback(
    (chapterId: string) => {
      const chapter = chapters.find((c) => c.id === chapterId);
      if (chapter) {
        setEditingChapterId(chapterId);
        setEditTitle(chapter.title);
      }
    },
    [chapters],
  );

  // handle save edit
  const handleSaveEdit = useCallback(
    (chapterId: string) => {
      if (!editTitle.trim()) return;

      const chapter = chapters.find((c) => c.id === chapterId);
      if (chapter) {
        onUpdateChapter?.({
          ...chapter,
          title: editTitle,
          updatedAt: new Date(),
        });
      }

      setEditingChapterId(null);
      setEditTitle("");
      onContentChange?.();
    },
    [editTitle, chapters, onUpdateChapter, onContentChange],
  );

  // handle delete chapter
  const handleDeleteChapter = useCallback(
    (chapterId: string) => {
      if (confirm("Delete this chapter? This cannot be undone.")) {
        onDeleteChapter?.(chapterId);
        if (selectedChapterId === chapterId) {
          onSelectChapter?.(null);
        }
        onContentChange?.();
      }
    },
    [selectedChapterId, onDeleteChapter, onSelectChapter, onContentChange],
  );

  // handle cancel edit
  const handleCancelEdit = useCallback(() => {
    setEditingChapterId(null);
    setEditTitle("");
  }, []);

  return (
    <div className="center-column">
      {/* Header */}
      <div className="center-column__header">
        <h2 className="center-column__title">Chapters</h2>
        {!isCreating && (
          <Button
            onClick={() => setIsCreating(true)}
            className="center-column__add-btn"
            aria-label="Add new chapter"
          >
            + Add
          </Button>
        )}
      </div>

      {/* Create Chapter Form */}
      {isCreating && (
        <div className="center-column__create-form">
          <input
            type="text"
            placeholder="Chapter title..."
            value={newChapterTitle}
            onChange={(e) => setNewChapterTitle(e.target.value)}
            className="center-column__input"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreateChapter();
              if (e.key === "Escape") {
                setIsCreating(false);
                setNewChapterTitle("");
              }
            }}
            aria-label="New chapter title"
          />
          <div className="center-column__form-actions">
            <Button
              onClick={handleCreateChapter}
              disabled={!newChapterTitle.trim()}
              className="center-column__btn center-column__btn--save"
            >
              Create
            </Button>
            <Button
              onClick={() => {
                setIsCreating(false);
                setNewChapterTitle("");
              }}
              type="button"
              className="center-column__btn center-column__btn--cancel"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Chapter List */}
      <div className="center-column__list">
        {chapters.length > 0 ? (
          chapters.map((chapter) => (
            <div
              key={chapter.id}
              className={`center-column__item ${
                selectedChapterId === chapter.id
                  ? "center-column__item--selected"
                  : ""
              }`}
              onClick={() =>
                !editingChapterId && handleSelectChapter(chapter.id)
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !editingChapterId) {
                  e.preventDefault();
                  handleSelectChapter(chapter.id);
                }
              }}
            >
              {editingChapterId === chapter.id ? (
                <div
                  className="center-column__edit-form"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="center-column__edit-input"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveEdit(chapter.id);
                      if (e.key === "Escape") handleCancelEdit();
                    }}
                    aria-label={`Edit chapter ${chapter.index + 1} title`}
                  />
                  <div className="center-column__edit-actions">
                    <Button
                      onClick={() => handleSaveEdit(chapter.id)}
                      disabled={!editTitle.trim()}
                      className="center-column__btn center-column__btn--sm"
                    >
                      ✓
                    </Button>
                    <Button
                      onClick={handleCancelEdit}
                      type="button"
                      className="center-column__btn center-column__btn--sm"
                    >
                      ✕
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="center-column__item-content">
                    <div className="center-column__item-index">
                      Ch. {chapter.index + 1}
                    </div>
                    <div className="center-column__item-title">
                      {chapter.title}
                    </div>
                    <div className="center-column__item-meta">
                      {chapter.sceneIds.length} scene
                      {chapter.sceneIds.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                  <div
                    className="center-column__item-actions"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button
                      onClick={() => handleEditChapter(chapter.id)}
                      className="center-column__action-btn"
                      aria-label={`Edit chapter ${chapter.index + 1}`}
                      type="button"
                    >
                      ✏️
                    </Button>
                    <Button
                      onClick={() => handleDeleteChapter(chapter.id)}
                      className="center-column__action-btn center-column__action-btn--delete"
                      aria-label={`Delete chapter ${chapter.index + 1}`}
                      type="button"
                    >
                      ✕
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <div className="center-column__empty">
            <p className="center-column__empty-message">No chapters yet.</p>
            {!isCreating && (
              <Button
                onClick={() => setIsCreating(true)}
                className="center-column__empty-btn"
              >
                Create first chapter
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Selected Chapter Metadata */}
      {selectedChapter && (
        <div className="center-column__metadata">
          <div className="center-column__metadata-section">
            <h3 className="center-column__metadata-title">Chapter Info</h3>
            <div className="center-column__metadata-item">
              <span className="center-column__metadata-label">Title:</span>
              <span className="center-column__metadata-value">
                {selectedChapter.title}
              </span>
            </div>
            <div className="center-column__metadata-item">
              <span className="center-column__metadata-label">Number:</span>
              <span className="center-column__metadata-value">
                {selectedChapter.index + 1}
              </span>
            </div>
            <div className="center-column__metadata-item">
              <span className="center-column__metadata-label">Scenes:</span>
              <span className="center-column__metadata-value">
                {selectedChapter.sceneIds.length}
              </span>
            </div>
            {selectedChapter.summary && (
              <div className="center-column__metadata-item">
                <span className="center-column__metadata-label">Summary:</span>
                <span className="center-column__metadata-value">
                  {selectedChapter.summary}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CenterColumn;
