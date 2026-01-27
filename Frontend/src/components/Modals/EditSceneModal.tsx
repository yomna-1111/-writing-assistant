import React, { useState } from "react";
import { Modal } from "../shared/Modal";
import type { Scene } from "../../types/story";
import { RichTextEditor } from "../Editor/RichTextEditor";

interface EditSceneModalProps {
  isOpen: boolean;
  onClose: () => void;
  scene: Scene | null;
  onSave: (scene: Scene) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * edit scene modal component
 * pure modal wrapper for editing scene title and content
 *
 * all form logic stays in SceneManager
 * this component ONLY handles:
 * - modal visibility (isOpen, onClose)
 * - modal presentation (title, size, prevent close during save)
 *
 * everthing else is delegated to parent (SceneManager):
 * - form fields and layout
 * - validation logic
 * - state management
 * - editor integration
 * - save handling
 *
 * usage:
 * <EditSceneModal
 *   isOpen={isEditingScene}
 *   onClose={() => setIsEditingScene(false)}
 *   scene={selectedScene}
 *   onSave={handleSaveScene}
 *   isLoading={loading}
 *   error={error}
 * />
 */
export const EditSceneModal: React.FC<EditSceneModalProps> = ({
  isOpen,
  onClose,
  scene,
  onSave,
  isLoading = false,
  error = null,
}) => {
  // Store ONLY the edits, not the original scene data
  const [titleEdit, setTitleEdit] = useState("");
  const [contentEdit, setContentEdit] = useState("");

  /**
   * when scene changes:
   * 1. parent renders Modal with key={scene?.id}
   * 2. react sees key changed
   * 3. react unmounts old instance
   * 4. react mounts new instance with fresh state
   * 5. titleEdit="" and contentEdit="" (fresh)
   * 6. displayTitle = titleEdit || scene?.title = scene?.title
   * 7. form shows scene data
   * 8. user can edit without touching original
   */
  const displayTitle = titleEdit || scene?.title || "";
  const displayContent = contentEdit || scene?.content || "";

  const handleSave = async () => {
    if (!scene || !titleEdit.trim()) return;

    try {
      await onSave({
        ...scene,
        title: titleEdit.trim(),
        content: contentEdit,
        updatedAt: new Date(),
      });
      onClose();
    } catch (err) {
      console.error("Failed to save scene:", err);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Scene"
      size="lg"
      closeOnOverlayClick={!isLoading}
      closeOnEscape={!isLoading}
      key={scene?.id} // <= KEY: remount when scene changes = fresh state
    >
      <div className="edit-scene-modal">
        {/* Error Display */}
        {error && (
          <div className="edit-scene-modal__error" role="alert">
            <p>{error}</p>
          </div>
        )}

        {/* Title Input */}
        <div className="edit-scene-modal__form-group">
          <label className="edit-scene-modal__label" htmlFor="scene-title">
            Scene Title
          </label>
          <input
            id="scene-title"
            type="text"
            className="edit-scene-modal__input"
            value={displayTitle}
            onChange={(e) => setTitleEdit(e.target.value)}
            disabled={isLoading}
            placeholder="Enter scene title"
            autoFocus
          />
        </div>

        {/* Content Editor */}
        <div className="edit-scene-modal__form-group">
          <label className="edit-scene-modal__label" htmlFor="scene-content">
            Scene Content
          </label>
          <RichTextEditor
            content={displayContent}
            onChange={setContentEdit}
            placeholder="Write your scene here..."
          />
          <div className="edit-scene-modal__stats">
            <span className="edit-scene-modal__word-count">
              Words:{" "}
              {displayContent
                .split(/\s+/)
                .filter((w) => w.length > 0)
                .length.toLocaleString()}
            </span>
            <span className="edit-scene-modal__char-count">
              Characters: {displayContent.length.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="edit-scene-modal__footer">
          <button
            className="edit-scene-modal__btn edit-scene-modal__btn--cancel"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className="edit-scene-modal__btn edit-scene-modal__btn--save"
            onClick={handleSave}
            disabled={!titleEdit.trim() || isLoading}
          >
            {isLoading ? "Saving..." : "Save Scene"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default EditSceneModal;
