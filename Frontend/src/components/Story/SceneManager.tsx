import React, { useCallback, useState } from "react";
import { useStoryContext } from "../../hooks/useStoryContext";
import { EditSceneModal } from "../Modals/EditSceneModal";
import { ConfirmDeleteSceneModal } from "../Modals/ConfirmDeleteSceneModal";
import type { Chapter, Scene } from "../../types/story";
import "../../../styles/components/Story/SceneManager.css";

/**
 * scene manager component
 * manages scene creation, editing, and deletion
 * integrates with RichTextEditor for WYSIWYG editing
 * uses EditSceneModal and ConfirmDeleteModal for modal operations
 */
export const SceneManager: React.FC = () => {
  const {
    selectedChapterId,
    scenes,
    chapters,
    loading,
    error,
    addScene,
    updateScene,
    deleteScene,
    loadScenes,
    clearError,
  } = useStoryContext();

  // Scene creation and selection
  const [isCreating, setIsCreating] = useState(false);
  const [newSceneTitle, setNewSceneTitle] = useState("");
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);

  // Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const selectedChapter = chapters.find(
    (c: Chapter) => c.id === selectedChapterId,
  );
  const sceneList = selectedChapterId
    ? scenes.filter(
        (s: Scene) =>
          s.chapterIndex ===
          chapters.findIndex((c: Chapter) => c.id === selectedChapterId),
      )
    : [];
  const selectedScene = scenes.find((s: Scene) => s.id === selectedSceneId);

  // load scenes when chapter is selected
  React.useEffect(() => {
    if (selectedChapterId) {
      loadScenes(selectedChapterId);
    }
  }, [selectedChapterId, loadScenes]);

  // Handle create scene
  const handleCreateScene = useCallback(async () => {
    if (!newSceneTitle.trim() || !selectedChapterId) return;

    const scene: Scene = {
      id: `scene_${Date.now()}`,
      title: newSceneTitle,
      chapterIndex: chapters.findIndex(
        (c: Chapter) => c.id === selectedChapterId,
      ),
      content: "",
      characters: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    try {
      await addScene(scene);
      setNewSceneTitle("");
      setIsCreating(false);
      setSelectedSceneId(scene.id);
    } catch (err) {
      console.error("Failed to create scene:", err);
    }
  }, [newSceneTitle, selectedChapterId, chapters, addScene]);

  // Handle save from edit modal
  const handleSaveScene = useCallback(
    async (scene: Scene) => {
      try {
        await updateScene(scene);
        setIsEditModalOpen(false);
      } catch (err) {
        console.error("Failed to update scene:", err);
      }
    },
    [updateScene],
  );

  // Handle delete confirmation
  const handleConfirmDelete = useCallback(async () => {
    if (!selectedSceneId) return;

    try {
      await deleteScene(selectedSceneId);
      setIsDeleteModalOpen(false);
      setSelectedSceneId(null);
    } catch (err) {
      console.error("Failed to delete scene:", err);
    }
  }, [selectedSceneId, deleteScene]);

  if (!selectedChapterId) {
    return (
      <div className="scene-manager">
        <div className="scene-manager__empty-state">
          <p>Select a chapter to manage scenes</p>
        </div>
      </div>
    );
  }

  return (
    <div className="scene-manager">
      {/* Header */}
      <div className="scene-manager__header">
        <h2 className="scene-manager__title">
          {selectedChapter?.title} - Scenes
        </h2>
        <button
          className="scene-manager__add-btn"
          onClick={() => setIsCreating(true)}
          disabled={loading}
          aria-label="Add new scene"
        >
          + Add Scene
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="scene-manager__error" role="alert">
          <p>{error}</p>
          <button onClick={clearError}>Dismiss</button>
        </div>
      )}

      <div className="scene-manager__container">
        {/* Scenes List */}
        <div className="scene-manager__list">
          {/* Create Form */}
          {isCreating && (
            <div className="scene-manager__create-form">
              <input
                type="text"
                className="scene-manager__input"
                placeholder="Scene Title"
                value={newSceneTitle}
                onChange={(e) => setNewSceneTitle(e.target.value)}
                disabled={loading}
              />
              <div className="scene-manager__form-actions">
                <button
                  className="scene-manager__btn scene-manager__btn--save"
                  onClick={handleCreateScene}
                  disabled={!newSceneTitle.trim() || loading}
                >
                  {loading ? "Creating..." : "Create"}
                </button>
                <button
                  className="scene-manager__btn scene-manager__btn--cancel"
                  onClick={() => {
                    setIsCreating(false);
                    setNewSceneTitle("");
                  }}
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Scene Items */}
          {sceneList.length === 0 ? (
            <div className="scene-manager__empty">
              {isCreating
                ? "Creating first scene..."
                : "No scenes yet. Create one!"}
            </div>
          ) : (
            sceneList.map((scene: Scene, index: number) => (
              <div
                key={scene.id}
                className={`scene-manager__item ${
                  selectedSceneId === scene.id
                    ? "scene-manager__item--selected"
                    : ""
                }`}
                onClick={() => setSelectedSceneId(scene.id)}
              >
                <div className="scene-manager__item-number">{index + 1}</div>
                <div className="scene-manager__item-content">
                  <h4 className="scene-manager__item-title">{scene.title}</h4>
                  <p className="scene-manager__item-meta">
                    {scene.content.length} characters
                  </p>
                </div>
                {selectedSceneId === scene.id && (
                  <div className="scene-manager__item-actions">
                    <button
                      className="scene-manager__action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsDeleteModalOpen(true);
                      }}
                      disabled={loading}
                      title="Delete scene"
                      aria-label="Delete scene"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Scene Preview (Read-only) */}
        {selectedScene && !isEditModalOpen && (
          <div className="scene-manager__preview">
            <div className="scene-manager__preview-header">
              <h3>{selectedScene.title}</h3>
              <button
                className="scene-manager__edit-btn"
                onClick={() => setIsEditModalOpen(true)}
                disabled={loading}
                title="Edit scene"
              >
                ✎ Edit
              </button>
            </div>

            <div className="scene-manager__preview-content">
              <div
                dangerouslySetInnerHTML={{ __html: selectedScene.content }}
              />
            </div>

            <div className="scene-manager__preview-footer">
              <span className="scene-manager__word-count">
                Words:{" "}
                {
                  selectedScene.content
                    .split(/\s+/)
                    .filter((w: string) => w.length > 0).length
                }
              </span>
              <span className="scene-manager__char-count">
                Characters: {selectedScene.content.length}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <EditSceneModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        scene={selectedScene || null}
        onSave={handleSaveScene}
        isLoading={loading}
        error={error}
      />

      <ConfirmDeleteSceneModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        sceneId={selectedSceneId || ""}
        onConfirm={handleConfirmDelete}
      />

      {/* Loading State */}
      {loading && <div className="scene-manager__loading">Loading...</div>}
    </div>
  );
};

export default SceneManager;
