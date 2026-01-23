import React, { useState } from "react";
import type { Character } from "../../context/CharacterContext";
import { VitalityStatusBadge } from "./VitalityStatusBadge";
import { Badge } from "../shared/Badge";
import "../../styles/components/Character/CharacterCard.css";

interface CharacterCardProps {
  character: Character;
  onClick?: () => void;
  onDelete?: () => Promise<void>;
  isSelected?: boolean;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * character card component
 * reusable card for displaying character preview with backend integration ready
 *
 * TODO: Backend Integration Points
 * 1. onClick handler: Fetch full character details from GET /api/characters/{id}
 * 2. onDelete handler: Send DELETE /api/characters/{id}
 * 3. async operations: Add loading states during fetch/delete
 *
 * example:
 * const handleDelete = async () => {
 *   try {
 *     await fetch(`/api/characters/${character.id}`, {
 *       method: 'DELETE',
 *     });
 *     // Update context to remove character
 *   } catch (err) {
 *     // Handle error
 *   }
 * };
 */

export const CharacterCard: React.FC<CharacterCardProps> = ({
  character,
  onClick,
  onDelete,
  isSelected = false,
  isLoading = false,
  error = null,
}) => {
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && onClick) {
      e.preventDefault();
      onClick();
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onDelete) return;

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
    <div
      className={`character-card ${isSelected ? "character-card--selected" : ""} ${
        isLoading || deleteLoading ? "character-card--loading" : ""
      }`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-selected={isSelected}
      aria-label={`Character: ${character.name}`}
    >
      {/* Error Display */}
      {displayError && (
        <div className="character-card__error" role="alert">
          ⚠️ {displayError}
        </div>
      )}

      {/* Avatar */}
      {character.avatar && (
        <div className="character-card__avatar">
          <img src={character.avatar} alt={character.name} />
        </div>
      )}

      {/* Content */}
      <div className="character-card__content">
        <h3 className="character-card__name">{character.name}</h3>
        <p className="character-card__role">{character.role}</p>

        {/* Meta Info */}
        <div className="character-card__meta">
          <span className="character-card__species">{character.species}</span>
          <span className="character-card__age">Age: {character.age}</span>
        </div>

        {/* Vitality Status Badge */}
        <div className="character-card__status">
          <VitalityStatusBadge status={character.vitalityStatus} />
        </div>

        {/* Description Preview */}
        {character.description && (
          <p className="character-card__description">
            {character.description.substring(0, 100)}
            {character.description.length > 100 ? "..." : ""}
          </p>
        )}

        {/* Traits Preview */}
        {character.traits.length > 0 && (
          <div className="character-card__traits">
            {character.traits.slice(0, 3).map((trait) => (
              <Badge key={trait} size="sm" variant="info">
                {trait}
              </Badge>
            ))}
            {character.traits.length > 3 && (
              <span className="character-card__traits-more">
                +{character.traits.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Delete Button */}
        {onDelete && (
          <button
            className="character-card__delete-btn"
            onClick={handleDelete}
            disabled={isLoading || deleteLoading}
            type="button"
            title="Delete character"
            aria-label="Delete character"
          >
            {deleteLoading ? "🗑..." : "🗑"}
          </button>
        )}
      </div>

      {/* Selection Indicator */}
      {isSelected && <div className="character-card__selected-indicator" />}

      {/* Loading Overlay */}
      {(isLoading || deleteLoading) && (
        <div className="character-card__loading-overlay">
          <div className="character-card__spinner" />
        </div>
      )}
    </div>
  );
};

export default CharacterCard;
