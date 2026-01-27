import React from "react";
import { Modal } from "../shared/Modal";
import type { Character } from "../../types/character";
import { CharacterEdit } from "../Character/CharacterEdit";

interface EditCharacterModalProps {
  isOpen: boolean;
  onClose: () => void;
  character?: Character | null;
  allCharacters?: Character[];
  onSave: (character: Partial<Character>) => Promise<void>;
  onGenerateAvatar?: (characterId: string) => Promise<string>;
  onUploadAvatar?: (file: File) => Promise<string>;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * edit character modal component
 * pure modal wrapper around CharacterEdit component
 *
 * all form logic is in CharacterEdit.tsx
 * this component ONLY handles:
 * - modal visibility (isOpen, onClose)
 * - modal presentation (title, size, prevent close during save)
 *
 * everything else is delegated to CharacterEdit:
 * - form fields and layout
 * - validation logic
 * - state management
 * - avatar handling
 * - relationship management
 * - error display
 * - save handling
 *
 * usage:
 * <EditCharacterModal
 *   isOpen={showEdit}
 *   onClose={() => setShowEdit(false)}
 *   character={selectedCharacter}
 *   allCharacters={characters}
 *   onSave={handleSave}
 *   isLoading={isLoading}
 *   error={error}
 * />
 */
export const EditCharacterModal: React.FC<EditCharacterModalProps> = ({
  isOpen,
  onClose,
  character = null,
  allCharacters = [],
  onSave,
  onGenerateAvatar,
  onUploadAvatar,
  isLoading = false,
  error = null,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={character ? "Edit Character" : "Create Character"}
      size="lg"
      closeOnOverlayClick={!isLoading}
      closeOnEscape={!isLoading}
    >
      {/* 
        CharacterEdit handles everything:
        - all form fields
        - all validation
        - all state management
        - all error handling
        - avatar generation & upload
        - relationship management
        - tab navigation
      */}
      <CharacterEdit
        character={character}
        allCharacters={allCharacters}
        onSave={async (formData) => {
          await onSave(formData);
          onClose(); // close modal on successful save
        }}
        onCancel={onClose} // close modal on cancel
        onGenerateAvatar={onGenerateAvatar}
        onUploadAvatar={onUploadAvatar}
        isLoading={isLoading}
        error={error}
      />
    </Modal>
  );
};

export default EditCharacterModal;
