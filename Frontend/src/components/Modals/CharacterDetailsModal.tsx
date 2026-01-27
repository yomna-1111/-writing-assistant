import { useCallback, useState } from "react";
import { Modal } from "../shared/Modal";
import type { Character } from "../../types/character";

interface CharacterDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  character?: Character | null;
  onEdit?: () => void;
  onDelete?: () => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * character details modal component
 * displays detailed character information with edit/delete capabilities
 * supports async operations for backend API calls
 *
 * features:
 * - display character avatar, name, role, age, species, vitality status
 * - show description, traits, skills
 * - edit button to open EditCharacterModal
 * - delete button with confirmation
 * - loading state during delete
 * - prevents close during delete operation
 */
export const CharacterDetailsModal = ({
  isOpen,
  onClose,
  character = null,
  onEdit,
  onDelete,
  isLoading = false,
  error = null,
}: CharacterDetailsModalProps) => {
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // handle delete action with confirmation
  const handleDelete = useCallback(async () => {
    if (!character || !onDelete) return;

    // confirm deletion
    if (!confirm(`Delete ${character.name}? This action cannot be undone.`)) {
      return;
    }

    try {
      setDeleteError(null);
      setDeleteLoading(true);
      await onDelete();
      // modal will close via parent state after successful delete
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to delete character";
      setDeleteError(errorMessage);
    } finally {
      setDeleteLoading(false);
    }
  }, [character, onDelete]);

  if (!character) return null;

  const displayError = error || deleteError;
  const displayLoading = isLoading || deleteLoading;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Character Details"
      size="lg"
      closeOnOverlayClick={!displayLoading}
      closeOnEscape={!displayLoading}
      footer={
        <div className="modal__footer-actions">
          <button
            className="btn btn--secondary"
            onClick={onClose}
            disabled={displayLoading}
            type="button"
          >
            Close
          </button>
          {onEdit && (
            <button
              className="btn btn--primary"
              onClick={onEdit}
              disabled={displayLoading}
              type="button"
            >
              ✎ Edit Character
            </button>
          )}
          {onDelete && (
            <button
              className="btn btn--primary btn--danger"
              onClick={handleDelete}
              disabled={displayLoading}
              type="button"
            >
              {deleteLoading ? "🗑 Deleting..." : "🗑 Delete Character"}
            </button>
          )}
        </div>
      }
    >
      <div className="character-details-modal">
        {/* Error Display */}
        {displayError && (
          <div className="character-details-modal__error" role="alert">
            ⚠️ {displayError}
          </div>
        )}

        {/* Loading Overlay */}
        {displayLoading && (
          <div className="character-details-modal__loading-overlay">
            <div className="character-details-modal__spinner" />
          </div>
        )}

        {/* Avatar */}
        {character.avatar && (
          <div className="character-details-modal__avatar-section">
            <img
              src={character.avatar}
              alt={character.name}
              className="character-details-modal__avatar"
            />
          </div>
        )}

        {/* Basic Information */}
        <section className="character-details-modal__section">
          <h3>Basic Information</h3>
          <div className="character-details-modal__info-grid">
            <div className="character-details-modal__info-item">
              <label>Name</label>
              <p>{character.name}</p>
            </div>
            <div className="character-details-modal__info-item">
              <label>Role</label>
              <p>{character.role}</p>
            </div>
            <div className="character-details-modal__info-item">
              <label>Age</label>
              <p>{character.age}</p>
            </div>
            <div className="character-details-modal__info-item">
              <label>Species</label>
              <p>{character.species}</p>
            </div>
            <div className="character-details-modal__info-item">
              <label>Vitality Status</label>
              <p>{character.vitalityStatus}</p>
            </div>
          </div>
        </section>

        {/* Description */}
        {character.description && (
          <section className="character-details-modal__section">
            <h3>Description</h3>
            <p className="character-details-modal__description">
              {character.description}
            </p>
          </section>
        )}

        {/* Traits */}
        {character.traits && character.traits.length > 0 && (
          <section className="character-details-modal__section">
            <h3>Traits</h3>
            <div className="character-details-modal__badges">
              {character.traits.map((trait, idx) => (
                <span key={idx} className="character-details-modal__badge">
                  {trait}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {character.skills && character.skills.length > 0 && (
          <section className="character-details-modal__section">
            <h3>Skills</h3>
            <div className="character-details-modal__skills">
              {character.skills.map((skill) => (
                <div key={skill.id} className="character-details-modal__skill">
                  <div className="character-details-modal__skill-header">
                    <span className="character-details-modal__skill-name">
                      {skill.name}
                    </span>
                    <span className="character-details-modal__skill-level">
                      {skill.level}/10
                    </span>
                  </div>
                  <div className="character-details-modal__skill-bar">
                    <div
                      className="character-details-modal__skill-bar-fill"
                      style={{ width: `${skill.level * 10}%` }}
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={10}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Relationships */}
        {character.relationships && character.relationships.length > 0 && (
          <section className="character-details-modal__section">
            <h3>Relationships ({character.relationships.length})</h3>
            <div className="character-details-modal__relationships">
              {character.relationships.map((rel) => (
                <div
                  key={rel.id}
                  className="character-details-modal__relationship"
                >
                  <span className="character-details-modal__relationship-name">
                    {rel.targetCharacterName}
                  </span>
                  <span className="character-details-modal__relationship-type">
                    {rel.type}
                  </span>
                  {rel.notes && (
                    <p className="character-details-modal__relationship-notes">
                      {rel.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Meta Information */}
        <section className="character-details-modal__section character-details-modal__section--meta">
          <h3>Metadata</h3>
          <div className="character-details-modal__meta-grid">
            <div>
              <label>Created</label>
              <p>{new Date(character.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <label>Last Modified</label>
              <p>{new Date(character.updatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </section>
      </div>
    </Modal>
  );
};

export default CharacterDetailsModal;
