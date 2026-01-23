import React, { useMemo } from "react";
import type { Character } from "../../context/CharacterContext";
import { CharacterCard } from "./CharacterCard";
import { Button } from "../shared/Button";
import "../../styles/components/Character/CharacterList.css";

export interface CharacterListProps {
  characters: Character[];
  selectedId?: string | null;
  onSelect?: (characterId: string) => void;
  onEdit?: (character: Character) => void;
  onDelete?: (characterId: string) => void;
  searchQuery?: string;
  roleFilter?: string;
  maxHeight?: string;
  showEmpty?: boolean;
}

/**
 * character list component
 * displays a scrollable list of characters with:
 * - selection highlighting
 * - search and filter support
 * - edit/delete actions
 * - loading state
 * - empty state handling
 */

export const CharacterList: React.FC<CharacterListProps> = ({
  characters,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
  searchQuery = "",
  roleFilter = "all",
  maxHeight = "auto",
  showEmpty = true,
}) => {
  // filter characters based on search and role filter
  const filteredCharacters = useMemo(() => {
    return characters.filter(
      (c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        (roleFilter === "all" || c.role === roleFilter),
    );
  }, [characters, searchQuery, roleFilter]);

  return (
    <div className="character-list" style={{ maxHeight }}>
      {filteredCharacters.length > 0 ? (
        <div className="character-list__grid">
          {filteredCharacters.map((character) => (
            <div
              key={character.id}
              className={`character-list__item ${
                selectedId === character.id
                  ? "character-list__item--selected"
                  : ""
              }`}
              onClick={() => onSelect?.(character.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  onSelect?.(character.id);
                }
              }}
            >
              <CharacterCard
                character={character}
                isSelected={selectedId === character.id}
                onClick={() => onSelect?.(character.id)}
              />

              {/* Edit & Delete Actions */}
              <div className="character-list__actions">
                {onEdit && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(character);
                    }}
                    className="character-list__action-btn character-list__action-btn--edit"
                    aria-label={`Edit ${character.name}`}
                    type="button"
                  >
                    ✏️
                  </Button>
                )}
                {onDelete && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(character.id);
                    }}
                    className="character-list__action-btn character-list__action-btn--delete"
                    aria-label={`Delete ${character.name}`}
                    type="button"
                  >
                    ✕
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        showEmpty && (
          <div className="character-list__empty">
            <p className="character-list__empty-message">
              {searchQuery || roleFilter !== "all"
                ? "No characters match your search or filter."
                : 'No characters yet. Click "+ Add" to create one.'}
            </p>
          </div>
        )
      )}
    </div>
  );
};

export default CharacterList;
