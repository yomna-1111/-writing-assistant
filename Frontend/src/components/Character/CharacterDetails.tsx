import React from "react";
import type { Character } from "../../context/CharacterContext";
import { Badge } from "../shared/Badge";
import "../../styles/components/Character/CharacterDetails.css";

interface CharacterDetailsProps {
  character: Character;
  onEdit?: () => void;
  onDelete?: () => void;
}

/**
 * character details component
 * displays detailed information about a character
 */

export const CharacterDetails: React.FC<CharacterDetailsProps> = ({
  character,
  onEdit,
  onDelete,
}) => {
  const vitalityColorMap: Record<
    Character["vitalityStatus"],
    "success" | "error" | "warning" | "info" | "default"
  > = {
    Alive: "success",
    Dead: "error",
    Missing: "warning",
    Undead: "info",
    Unknown: "default",
  };

  return (
    <div className="character-details">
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
          <Badge variant={vitalityColorMap[character.vitalityStatus]}>
            {character.vitalityStatus}
          </Badge>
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
      <section className="character-details__section">
        <h2>Description</h2>
        <p className="character-details__description">
          {character.description}
        </p>
      </section>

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
          <button className="btn btn--primary" onClick={onEdit}>
            Edit Character
          </button>
        )}
        {onDelete && (
          <button className="btn btn--danger" onClick={onDelete}>
            Delete Character
          </button>
        )}
      </div>
    </div>
  );
};
