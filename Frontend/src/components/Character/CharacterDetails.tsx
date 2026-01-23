import React, { useState } from "react";
import type { Character } from "../../context/CharacterContext";
import { VitalityStatusBadge } from "./VitalityStatusBadge";
import { Badge } from "../shared/Badge";
import "../../styles/components/Character/CharacterDetails.css";

interface CharacterDetailsProps {
  character: Character;
  onEdit?: () => Promise<void>;
  onDelete?: () => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * character details component
 * displays detailed information about a character with backend integration ready
 *
 * TODO: Backend Integration Points
 * 1. onEdit handler: Send PUT /api/characters/{id} with updated data
 * 2. onDelete handler: Send DELETE /api/characters/{id}
 * 3. Async operations: Add loading states during fetch/delete
 *
 * example:
 * const handleEdit = async () => {
 *   try {
 *     await fetch(`/api/characters/${character.id}`, {
 *       method: 'PUT',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify(updatedData),
 *     });
 *   } catch (err) {
 *     // Handle error
 *   }
 * };
 */

export const CharacterDetails: React.FC<CharacterDetailsProps> = ({
  character,
  onEdit,
  onDelete,
  isLoading = false,
  error = null,
}) => {
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!onDelete) return;
    if (!confirm(`Delete ${character.name}? This action cannot be undone.`)) {
      return;
    }

    try {
      setDeleteLoading(true);
      setDeleteError(null);
      await onDelete();
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Failed to delete character",
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  const displayError = error || deleteError;

  return (
    <div className="character-details">
      {/* Error Display */}
      {displayError && (
        <div className="character-details__error" role="alert">
          ⚠️ {displayError}
        </div>
      )}

      {/* Loading Overlay */}
      {(isLoading || deleteLoading) && (
        <div className="character-details__loading-overlay">
          <div className="character-details__spinner" />
        </div>
      )}

      {/* Header with Avatar */}
      <div className="character-details__header">
        {character.avatar && (
          <img
            src={character.avatar}
            alt={character.name}
            className="character-details__avatar"
          />
        )}
        <div className="character-details__title">
          <h1 className="character-details__name">{character.name}</h1>
          <VitalityStatusBadge
            status={character.vitalityStatus}
            animate={character.vitalityStatus === "Alive"}
            size="md"
          />
        </div>
      </div>

      {/* Basic Info */}
      <section className="character-details__section">
        <h2>Basic Information</h2>
        <div className="character-details__grid">
          <div className="character-details__field">
            <label>Age</label>
            <p>{character.age}</p>
          </div>
          <div className="character-details__field">
            <label>Species</label>
            <p>{character.species}</p>
          </div>
          <div className="character-details__field">
            <label>Role</label>
            <p>{character.role}</p>
          </div>
        </div>
      </section>

      {/* Description */}
      {character.description && (
        <section className="character-details__section">
          <h2>Description</h2>
          <p className="character-details__description">
            {character.description}
          </p>
        </section>
      )}

      {/* Traits */}
      {character.traits.length > 0 && (
        <section className="character-details__section">
          <h2>Traits</h2>
          <div className="character-details__badges">
            {character.traits.map((trait) => (
              <Badge key={trait} variant="info">
                {trait}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {character.skills.length > 0 && (
        <section className="character-details__section">
          <h2>Skills</h2>
          <div className="character-details__skills">
            {character.skills.map((skill) => (
              <div key={skill.id} className="character-details__skill">
                <div className="character-details__skill-name">
                  {skill.name}
                </div>
                <div className="character-details__skill-level">
                  <div className="skill-bar">
                    <div
                      className="skill-bar__fill"
                      style={{ width: `${skill.level * 10}%` }}
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={10}
                    />
                  </div>
                  <span className="character-details__skill-number">
                    {skill.level}/10
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Meta Info */}
      <section className="character-details__section character-details__section--meta">
        <h3>Created</h3>
        <p>{new Date(character.createdAt).toLocaleDateString()}</p>
        <h3>Last Modified</h3>
        <p>{new Date(character.updatedAt).toLocaleDateString()}</p>
      </section>

      {/* Actions */}
      <div className="character-details__actions">
        {onEdit && (
          <button
            className="btn btn--primary"
            onClick={onEdit}
            disabled={isLoading || deleteLoading}
            type="button"
            aria-label="Edit character"
          >
            ✎ Edit Character
          </button>
        )}
        {onDelete && (
          <button
            className="btn btn--danger"
            onClick={handleDelete}
            disabled={isLoading || deleteLoading}
            type="button"
            aria-label="Delete character"
          >
            {deleteLoading ? "🗑 Deleting..." : "🗑 Delete Character"}
          </button>
        )}
      </div>
    </div>
  );
};

export default CharacterDetails;
