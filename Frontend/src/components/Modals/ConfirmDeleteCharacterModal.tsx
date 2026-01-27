import React, { useContext } from "react";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { CharacterContext } from "../../context/CharacterContext";

interface ConfirmDeleteCharacterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

/**
 * confrim delete character modal component
 * thin wrapper around ConfirmDeleteModal for character-specific deletion
 * gets character data from CharacterContext -> uses context to get character name
 * 
 * this component ONLY handles:
 * - getting character name from database
 * - mapping to ConfirmDeleteModal props
 * 
 * everything else delegates to ConfirmDeleteModal
 * 
 * usage:
  <ConfirmDeleteCharacterModal
 *   isOpen={showDeleteConfirm}
 *   onClose={() => setShowDeleteConfirm(false)}
 *   onConfirm={handleConfirmDelete}
 * />
 * 
 * note: Character name is automatically pulled from context
 */
export const ConfirmDeleteCharacterModal: React.FC<
  ConfirmDeleteCharacterModalProps
> = ({ isOpen, onClose, onConfirm }) => {
  const context = useContext(CharacterContext);

  // typeScript guard: context not provided
  if (!context) {
    console.error(
      "ConfirmDeleteCharacterModal must be used within CharacterProvider",
    );
    return null;
  }

  const { selectedCharacter } = context;

  // logic guard: no character selected
  if (!selectedCharacter) {
    return null; // don't render if no character selected
  }

  return (
    <ConfirmDeleteModal
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete Character"
      message="Are you sure you want to delete this character? This action cannot be undone."
      itemName={selectedCharacter.name}
      itemType="Character"
    />
  );
};

export default ConfirmDeleteCharacterModal;
