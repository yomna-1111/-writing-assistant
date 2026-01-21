import React, { useState, useCallback } from "react";
import type { Character } from "../context/CharacterContext";
import { useCharacterContext } from "../hooks/useCharacterContext";
import { CharacterDetails } from "../components/Character/CharacterDetails";
import { CharacterEdit } from "../components/Character/CharacterEdit";
import "../styles/pages/EditorPage.css";

/**
 * EditorPage Component
 * main application layout with two-column design
 * sidebar: character list
 * main: character details and edit forms
 * modals: add, edit, and delete character workflows
 */
export const EditorPage: React.FC = () => {
  const {
    characters,
    selectedCharacter,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    selectCharacter,
  } = useCharacterContext();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // handle adding a new character
  const handleAddCharacter = useCallback(
    (characterData: Partial<Character>) => {
      addCharacter({
        id: crypto.randomUUID(),
        name: characterData.name || "",
        age: characterData.age || 20,
        species: characterData.species || "Human",
        role: characterData.role || "",
        vitalityStatus: characterData.vitalityStatus || "Alive",
        description: characterData.description || "",
        traits: characterData.traits || [],
        skills: characterData.skills || [],
        relationships: characterData.relationships || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      } as Character);
      setIsAddModalOpen(false);
    },
    [addCharacter],
  );

  // handle updating an existing character
  const handleUpdateCharacter = useCallback(
    (characterData: Partial<Character>) => {
      if (selectedCharacter) {
        updateCharacter({
          ...selectedCharacter,
          ...characterData,
          updatedAt: new Date(),
        });
        setIsEditModalOpen(false);
      }
    },
    [selectedCharacter, updateCharacter],
  );

  // handle deleting a character
  const handleDeleteCharacter = useCallback(() => {
    if (selectedCharacter) {
      deleteCharacter(selectedCharacter.id);
      setShowDeleteConfirm(false);
    }
  }, [selectedCharacter, deleteCharacter]);

  return (
    <div className="editor-page">
      {/* Sidebar - Character List */}
      <aside className="editor-page__sidebar">
        <div className="editor-page__sidebar-header">
          <h2>Characters</h2>
          <button
            className="btn btn--sm btn--primary"
            onClick={() => setIsAddModalOpen(true)}
            aria-label="Add new character"
          >
            + Add
          </button>
        </div>

        <div className="editor-page__character-list">
          {characters.length === 0 ? (
            <p className="editor-page__empty">
              No characters yet. Create one to get started!
            </p>
          ) : (
            characters.map((character) => (
              <button
                key={character.id}
                className={`editor-page__character-item ${
                  selectedCharacter?.id === character.id
                    ? "editor-page__character-item--active"
                    : ""
                }`}
                onClick={() => selectCharacter(character.id)}
                type="button"
              >
                <span className="editor-page__character-name">
                  {character.name}
                </span>
                <span className="editor-page__character-role">
                  {character.role}
                </span>
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="editor-page__content">
        {selectedCharacter ? (
          <>
            <div className="editor-page__content-header">
              <h1>{selectedCharacter.name}</h1>
              <div className="editor-page__content-actions">
                <button
                  className="btn btn--sm btn--primary"
                  onClick={() => setIsEditModalOpen(true)}
                  type="button"
                >
                  Edit
                </button>
                <button
                  className="btn btn--sm btn--danger"
                  onClick={() => setShowDeleteConfirm(true)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </div>

            <CharacterDetails character={selectedCharacter} />
          </>
        ) : (
          <div className="editor-page__empty-state">
            <h2>No Character Selected</h2>
            <p>
              Select a character from the list or create a new one to get
              started.
            </p>
            <button
              className="btn btn--primary"
              onClick={() => setIsAddModalOpen(true)}
              type="button"
            >
              Create First Character
            </button>
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {isEditModalOpen && selectedCharacter && (
        <div
          className="modal-overlay"
          onClick={() => setIsEditModalOpen(false)}
        >
          <div
            className="modal modal--lg"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-modal-title"
          >
            <div className="modal__header">
              <h2 id="edit-modal-title">Edit Character</h2>
              <button
                className="modal__close"
                onClick={() => setIsEditModalOpen(false)}
                type="button"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <div className="modal__body">
              <CharacterEdit
                character={selectedCharacter}
                onSave={handleUpdateCharacter}
                onCancel={() => setIsEditModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div
            className="modal modal--lg"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-modal-title"
          >
            <div className="modal__header">
              <h2 id="add-modal-title">Create New Character</h2>
              <button
                className="modal__close"
                onClick={() => setIsAddModalOpen(false)}
                type="button"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <div className="modal__body">
              <CharacterEdit
                onSave={handleAddCharacter}
                onCancel={() => setIsAddModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedCharacter && (
        <div
          className="modal-overlay"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="modal modal--sm"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
          >
            <div className="modal__header">
              <h2 id="delete-modal-title">Confirm Delete</h2>
              <button
                className="modal__close"
                onClick={() => setShowDeleteConfirm(false)}
                type="button"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <div className="modal__body">
              <div className="confirm-dialog">
                <p>
                  Are you sure you want to delete{" "}
                  <strong>{selectedCharacter.name}</strong>? This action cannot
                  be undone.
                </p>
                <div className="confirm-dialog__actions">
                  <button
                    className="btn btn--danger"
                    onClick={handleDeleteCharacter}
                    type="button"
                  >
                    Delete Character
                  </button>
                  <button
                    className="btn btn--outline"
                    onClick={() => setShowDeleteConfirm(false)}
                    type="button"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorPage;
