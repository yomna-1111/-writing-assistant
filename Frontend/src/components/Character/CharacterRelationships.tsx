import React, { useState, useCallback, useMemo } from "react";
import type { Character, Relationship } from "../../context/CharacterContext";
import { Badge } from "../shared/Badge";
import { Button } from "../shared/Button";
import "../../styles/components/Character/CharacterRelationships.css";

export interface CharacterRelationshipsProps {
  character: Character;
  allCharacters: Character[];
  isEditable?: boolean;
  onAddRelationship?: (relationship: Relationship) => void;
  onDeleteRelationship?: (relationshipId: string) => void;
  onError?: (error: Error) => void;
}

/**
 * map relationship type to Badge variant
 * converts relationship types to valid BadgeVariant types
 */
const getVariantForRelationship = (
  type: Relationship["type"],
): "info" | "success" | "warning" | "error" | "default" => {
  const variantMap: Record<
    Relationship["type"],
    "info" | "success" | "warning" | "error" | "default"
  > = {
    mentor: "info", // blue → Info
    friend: "success", // green → Success
    rival: "warning", // orange → Warning
    "love interest": "error", // red → Error
    family: "default", // purple → Default
    enemy: "error", // red → Error
    colleague: "default", // gray → Default
    acquaintance: "default", // gray → Default
    other: "default", // gray → Default
  };
  return variantMap[type];
};

/**
 * characterRelationships Component
 * manages character relationships with:
 * - display existing relationships
 * - add new relationships
 * - delete relationships
 * - relationship statistics
 * - color-coded relationship types
 */
export const CharacterRelationships: React.FC<CharacterRelationshipsProps> = ({
  character,
  allCharacters,
  isEditable = false,
  onAddRelationship,
  onDeleteRelationship,
  onError,
}) => {
  // local state for form
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [selectedTargetId, setSelectedTargetId] = useState("");
  const [selectedType, setSelectedType] =
    useState<Relationship["type"]>("friend");
  const [notes, setNotes] = useState("");

  // get relationships (from character.relationships or empty array)
  const relationships = useMemo(() => {
    return (character.relationships as Relationship[]) || [];
  }, [character.relationships]);

  // get relationship statistics
  const relationshipStats = useMemo(() => {
    const stats: Record<Relationship["type"], number> = {
      mentor: 0,
      friend: 0,
      rival: 0,
      "love interest": 0,
      family: 0,
      enemy: 0,
      colleague: 0,
      acquaintance: 0,
      other: 0,
    };

    relationships.forEach((rel) => {
      stats[rel.type]++;
    });

    return stats;
  }, [relationships]);

  // get breakdown by count
  const breakdownByType = useMemo(() => {
    return Object.entries(relationshipStats)
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1]);
  }, [relationshipStats]);

  // available characters to add (exclude self)
  const availableCharacters = useMemo(() => {
    return allCharacters.filter((c) => c.id !== character.id);
  }, [allCharacters, character.id]);

  // characters already in relationships
  const relatedCharacterIds = useMemo(() => {
    return new Set(relationships.map((r) => r.targetCharacterId));
  }, [relationships]);

  // available characters to add (not already related)
  const unrelatedCharacters = useMemo(() => {
    return availableCharacters.filter((c) => !relatedCharacterIds.has(c.id));
  }, [availableCharacters, relatedCharacterIds]);

  // handle add relationship
  const handleAddRelationship = useCallback(() => {
    if (!selectedTargetId) {
      const error = new Error("Please select a character");
      onError?.(error);
      return;
    }

    const targetCharacter = allCharacters.find(
      (c) => c.id === selectedTargetId,
    );
    if (!targetCharacter) {
      const error = new Error("Character not found");
      onError?.(error);
      return;
    }

    const newRelationship: Relationship = {
      id: `rel-${Date.now()}`,
      characterId: character.id,
      targetCharacterId: selectedTargetId,
      targetCharacterName: targetCharacter.name,
      type: selectedType,
      notes: notes || undefined,
      createdAt: new Date(),
    };

    onAddRelationship?.(newRelationship);

    // reset form
    setSelectedTargetId("");
    setSelectedType("friend");
    setNotes("");
    setIsAddingNew(false);
  }, [
    selectedTargetId,
    selectedType,
    notes,
    allCharacters,
    character.id,
    onAddRelationship,
    onError,
  ]);

  // handle delete relationship
  const handleDeleteRelationship = useCallback(
    (relationshipId: string) => {
      if (confirm("Delete this relationship?")) {
        onDeleteRelationship?.(relationshipId);
      }
    },
    [onDeleteRelationship],
  );

  return (
    <div className="character-relationships">
      {/* Header */}
      <div className="character-relationships__header">
        <h3 className="character-relationships__title">Relationships</h3>
        {isEditable && (
          <Button
            onClick={() => setIsAddingNew(!isAddingNew)}
            className="character-relationships__add-btn"
            aria-label="Add new relationship"
          >
            + Add
          </Button>
        )}
      </div>

      {/* Add Form */}
      {isEditable && isAddingNew && (
        <div className="character-relationships__form">
          <div className="character-relationships__form-group">
            <label
              htmlFor="target-character"
              className="character-relationships__label"
            >
              Character:
            </label>
            <select
              id="target-character"
              value={selectedTargetId}
              onChange={(e) => setSelectedTargetId(e.target.value)}
              className="character-relationships__select"
            >
              <option value="">-- Select Character --</option>
              {unrelatedCharacters.map((char) => (
                <option key={char.id} value={char.id}>
                  {char.name}
                </option>
              ))}
            </select>
          </div>

          <div className="character-relationships__form-group">
            <label
              htmlFor="relationship-type"
              className="character-relationships__label"
            >
              Relationship:
            </label>
            <select
              id="relationship-type"
              value={selectedType}
              onChange={(e) =>
                setSelectedType(e.target.value as Relationship["type"])
              }
              className="character-relationships__select"
            >
              <option value="friend">Friend</option>
              <option value="mentor">Mentor</option>
              <option value="rival">Rival</option>
              <option value="love interest">Love Interest</option>
              <option value="family">Family</option>
              <option value="enemy">Enemy</option>
              <option value="colleague">Colleague</option>
              <option value="acquaintance">Acquaintance</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="character-relationships__form-group">
            <label
              htmlFor="relationship-notes"
              className="character-relationships__label"
            >
              Notes (optional):
            </label>
            <textarea
              id="relationship-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this relationship..."
              className="character-relationships__textarea"
              rows={3}
            />
          </div>

          <div className="character-relationships__form-actions">
            <Button
              onClick={handleAddRelationship}
              className="character-relationships__form-btn character-relationships__form-btn--save"
            >
              Save
            </Button>
            <Button
              onClick={() => setIsAddingNew(false)}
              className="character-relationships__form-btn character-relationships__form-btn--cancel"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Statistics */}
      {relationships.length > 0 && (
        <div className="character-relationships__stats">
          <h4 className="character-relationships__stats-title">Breakdown</h4>
          <div className="character-relationships__stats-grid">
            {breakdownByType.map(([type, count]) => (
              <div key={type} className="character-relationships__stat-item">
                <Badge
                  variant={getVariantForRelationship(
                    type as Relationship["type"],
                  )}
                >
                  {type}
                </Badge>
                <span className="character-relationships__stat-count">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Relationships List */}
      {relationships.length > 0 ? (
        <div className="character-relationships__list">
          {relationships.map((relationship) => (
            <div
              key={relationship.id}
              className="character-relationships__item"
            >
              <div className="character-relationships__item-header">
                <h4 className="character-relationships__item-name">
                  {relationship.targetCharacterName}
                </h4>
                <Badge variant={getVariantForRelationship(relationship.type)}>
                  {relationship.type}
                </Badge>
              </div>

              {relationship.notes && (
                <p className="character-relationships__item-notes">
                  {relationship.notes}
                </p>
              )}

              {relationship.createdAt && (
                <p className="character-relationships__item-date">
                  Added: {new Date(relationship.createdAt).toLocaleDateString()}
                </p>
              )}

              {isEditable && (
                <button
                  onClick={() => handleDeleteRelationship(relationship.id)}
                  className="character-relationships__delete-btn"
                  title="Delete relationship"
                  aria-label={`Delete relationship with ${relationship.targetCharacterName}`}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="character-relationships__empty">
          <p className="character-relationships__empty-text">
            No relationships yet
            {isEditable && '. Click "+ Add" to create one.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CharacterRelationships;
