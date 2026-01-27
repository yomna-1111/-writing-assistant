import React, { useState, useCallback, useMemo } from "react";
import type { Chapter, Scene } from "../../context/StoryContext";
import { RichTextEditor } from "./RichTextEditor";
import { Button } from "../shared/Button";
import "../../styles/components/Editor/EditorLayout.css";

export interface RightColumnProps {
  storyId: string;
  chapter: Chapter;
  selectedSceneId?: string | null;
  onSelectScene?: (sceneId: string | null) => void;
  onContentChange?: () => void;
}

/**
 * right column component
 * scene editor with rich text and metadata
 * features:
 * - scene list with selection
 * - WYSIWYG editor with toolbar
 * - scene metadata (title, index, word count)
 * - add/edit/delete scenes
 * - word count and stats
 */

export const RightColumn: React.FC<RightColumnProps> = ({
  storyId,
  chapter,
  selectedSceneId,
  onSelectScene,
  onContentChange,
}) => {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [editorContent, setEditorContent] = useState("");
  const [isCreatingScene, setIsCreatingScene] = useState(false);
  const [newSceneTitle, setNewSceneTitle] = useState("");

  // find selected scene
  const selectedScene = useMemo(
    () => scenes.find((s) => s.id === selectedSceneId),
    [scenes, selectedSceneId],
  );

  // calculate word count
  const wordCount = useMemo(() => {
    return editorContent.split(/\s+/).filter((word) => word.length > 0).length;
  }, [editorContent]);

  // handle create scene
  const handleCreateScene = useCallback(() => {
    if (!newSceneTitle.trim()) return;

    const newScene: Scene = {
      id: `scene-${Date.now()}`,
      title: newSceneTitle,
      chapterIndex: chapter.index,
      content: "",
      characters: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setScenes((prev) => [...prev, newScene]);
    setNewSceneTitle("");
    setIsCreatingScene(false);
    onSelectScene?.(newScene.id);
    onContentChange?.();
  }, [newSceneTitle, chapter.index, onSelectScene, onContentChange]);

  // handle scene selection
  const handleSelectScene = useCallback(
    (sceneId: string) => {
      const scene = scenes.find((s) => s.id === sceneId);
      if (scene) {
        setEditorContent(scene.content);
        onSelectScene?.(sceneId);
      }
    },
    [scenes, onSelectScene],
  );

  // handle save scene content
  const handleSaveContent = useCallback(
    (content: string) => {
      setEditorContent(content);

      if (selectedScene) {
        const updated = {
          ...selectedScene,
          content,
          updatedAt: new Date(),
        };
        setScenes((prev) =>
          prev.map((s) => (s.id === selectedScene.id ? updated : s)),
        );
        onContentChange?.();
      }
    },
    [selectedScene, onContentChange],
  );

  // handle delete scene
  const handleDeleteScene = useCallback(
    (sceneId: string) => {
      if (confirm("Delete this scene? This cannot be undone.")) {
        setScenes((prev) => prev.filter((s) => s.id !== sceneId));
        if (selectedSceneId === sceneId) {
          onSelectScene?.(null);
          setEditorContent("");
        }
        onContentChange?.();
      }
    },
    [selectedSceneId, onSelectScene, onContentChange],
  );

  return (
    <div className="right-column">
      {/* Header */}
      <div className="right-column__header">
        <h2 className="right-column__title">Scenes</h2>
        {!isCreatingScene && (
          <Button
            onClick={() => setIsCreatingScene(true)}
            className="right-column__add-btn"
            aria-label="Add new scene"
          >
            + Add
          </Button>
        )}
      </div>

      {/* Create Scene Form */}
      {isCreatingScene && (
        <div className="right-column__create-form">
          <input
            type="text"
            placeholder="Scene title..."
            value={newSceneTitle}
            onChange={(e) => setNewSceneTitle(e.target.value)}
            className="right-column__input"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreateScene();
              if (e.key === "Escape") {
                setIsCreatingScene(false);
                setNewSceneTitle("");
              }
            }}
            aria-label="New scene title"
          />
          <div className="right-column__form-actions">
            <Button
              onClick={handleCreateScene}
              disabled={!newSceneTitle.trim()}
              className="right-column__btn right-column__btn--save"
            >
              Create
            </Button>
            <Button
              onClick={() => {
                setIsCreatingScene(false);
                setNewSceneTitle("");
              }}
              type="button"
              className="right-column__btn right-column__btn--cancel"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Scene List */}
      <div className="right-column__scene-list">
        {scenes.length > 0 ? (
          scenes.map((scene, index) => (
            <div
              key={scene.id}
              className={`right-column__scene-item ${
                selectedSceneId === scene.id
                  ? "right-column__scene-item--selected"
                  : ""
              }`}
              onClick={() => handleSelectScene(scene.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectScene(scene.id);
                }
              }}
            >
              <div className="right-column__scene-number">S{index + 1}</div>
              <div className="right-column__scene-info">
                <div className="right-column__scene-title">{scene.title}</div>
                <div className="right-column__scene-meta">
                  {
                    scene.content.split(/\s+/).filter((w) => w.length > 0)
                      .length
                  }{" "}
                  words
                </div>
              </div>
              <div
                className="right-column__scene-actions"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  onClick={() => handleDeleteScene(scene.id)}
                  className="right-column__action-btn"
                  aria-label={`Delete scene ${index + 1}`}
                  type="button"
                >
                  ✕
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="right-column__empty">
            <p>No scenes yet. Create one to start writing.</p>
          </div>
        )}
      </div>

      {/* Editor */}
      {selectedScene ? (
        <div className="right-column__editor">
          {/* Metadata */}
          <div className="right-column__metadata">
            <div className="right-column__meta-item">
              <span className="right-column__meta-label">Title:</span>
              <span className="right-column__meta-value">
                {selectedScene.title}
              </span>
            </div>
            <div className="right-column__meta-item">
              <span className="right-column__meta-label">Words:</span>
              <span className="right-column__meta-value">{wordCount}</span>
            </div>
            <div className="right-column__meta-item">
              <span className="right-column__meta-label">Characters:</span>
              <span className="right-column__meta-value">
                {selectedScene.characters.length}
              </span>
            </div>
          </div>

          {/* Rich Text Editor */}
          <RichTextEditor
            content={editorContent}
            onChange={handleSaveContent}
            placeholder="Start writing your scene..."
          />
        </div>
      ) : (
        <div className="right-column__empty-state">
          <h3>Select a Scene to Edit</h3>
          <p>Create a new scene or select an existing one to start writing.</p>
        </div>
      )}
    </div>
  );
};

export default RightColumn;
