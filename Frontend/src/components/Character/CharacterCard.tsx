import React from "react";
import type { Character } from "../../context/CharacterContext";
import { Badge } from "../../components/shared/Badge";
import "../../styles/components/Character/CharacterCard.css";

interface CharacterCardProps {
  character: Character;
  onClick?: () => void;
  isSelected?: boolean;
}

/**
 * character card component
 * reusable card for displaying character preview
 */
export const CharacterCard: React.FC<CharacterCardProps> = ({
  character,
  onClick,
  isSelected = false,
}) => {
  const vitalityColorMap = {
    Alive: "success" as const,
    Dead: "error" as const,
    Missing: "warning" as const,
    Undead: "info" as const,
    Unknown: "default" as const,
  };

  return (
    <div
      className={`character-card ${isSelected ? "character-card--selected" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
    >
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

        {/* Status Badge */}
        <div className="character-card__status">
          <Badge variant={vitalityColorMap[character.vitalityStatus]}>
            {character.vitalityStatus}
          </Badge>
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
      </div>

      {/* Selection Indicator */}
      {isSelected && <div className="character-card__selected-indicator" />}
    </div>
  );
};

export default CharacterCard;
