import React, { useContext } from "react";
import { StoryContext } from "../../context/StoryContext";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

interface ConfirmDeleteSceneModalProps {
  isOpen: boolean;
  onClose: () => void;
  sceneId: string;
  onConfirm: () => Promise<void>;
}

/**
 * confirm delete scene modal component
 * thin wrapper around ConfirmDeleteModal for scene=specific deletion
 *
 * uses ConfirmDeleteModal as base
 * this component ONLY handles:
 * - scene-specific default values
 * - scene-specific messaging
 *
 * everything else delegates to ConfirmDeleteModal:
 * - modal structure
 * - confirm/cancel buttons
 * - loading states
 * - error handling & retry
 * - styling
 *
 * usage:
 * <ConfirmDeleteSceneModal
 *   isOpen={showDeleteConfirm}
 *   onClose={() => setShowDeleteConfirm(false)}
 *   sceneId={selectedSceneId}
 *   onConfirm={handleConfirmDelete}
 * />
 */
export const ConfirmDeleteSceneModal: React.FC<
  ConfirmDeleteSceneModalProps
> = ({ isOpen, onClose, sceneId, onConfirm }) => {
  const context = useContext(StoryContext);

  // typeScript guard: context not provided
  if (!context) {
    console.error("ConfirmDeleteSceneModal must be used within StoryProvider");
    return null;
  }

  // find the scene by ID in the scenes array
  const scene = context.scenes.find((s) => s.id === sceneId);

  // logic guard: scene not found
  if (!scene) {
    return null; // don't render if scene not found
  }

  return (
    <ConfirmDeleteModal
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete Scene"
      message="Are you sure you want to delete this scene? This action cannot be undone."
      itemName={scene.title}
      itemType="Scene"
    />
  );
};

export default ConfirmDeleteSceneModal;
