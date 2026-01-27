import React, { useState, useMemo, useCallback } from "react";
import { useCharacterContext } from "../../hooks/useCharacterContext";
import { CharacterList } from "../Character/CharacterList";
import { CharacterEdit } from "../Character/CharacterEdit";
import { Button } from "../shared/Button";
import type { Character } from "../../context/CharacterContext";
import "../../styles/components/Editor/EditorLayout.css";

export interface LeftColumnProps {
  storyId: string;
  onContentChange?: () => void;
}

/**
 * left column - character list with search & filter
 * displays all characters in the story with:
 * - search by name
 * - filter by role (Protagonist, Antagonist, Supporting)
 * - character selection tracking
 * - add character button
 */

export const LeftColumn: React.FC<LeftColumnProps> = ({
  storyId,
  onContentChange,
}) => {
  const {
    characters,
    selectedCharacter,
    selectCharacter,
    deselectCharacter,
    deleteCharacter,
    addCharacter,
    updateCharacter,
  } = useCharacterContext();

  // local state for search and filter
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [editingCharacter, setEditingCharacter] = useState<Character | null>(
    null,
  );
  const [isCreating, setIsCreating] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);

  // get unique roles from characters
  const uniqueRoles = useMemo(() => {
    const roles = new Set(characters.map((c) => c.role));
    return Array.from(roles).sort();
  }, [characters]);

  // handle character selection (receives character ID as string)
  const handleSelectCharacter = useCallback(
    (characterId: string) => {
      if (selectedCharacter?.id === characterId) {
        deselectCharacter();
      } else {
        selectCharacter(characterId); // <- pass ID to context
        onContentChange?.();
      }
    },
    [selectedCharacter, selectCharacter, deselectCharacter, onContentChange],
  );

  // handle character delete (receives character ID as string)
  const handleDeleteCharacter = useCallback(
    (characterId: string) => {
      if (confirm("Delete this character? This cannot be undone.")) {
        deleteCharacter(characterId); // <- pass ID to context
        onContentChange?.();
      }
    },
    [deleteCharacter, onContentChange],
  );

  // handle add character button
  const handleAddCharacter = useCallback(() => {
    setIsCreating(true);
    setEditingCharacter(null);
    onContentChange?.();
  }, [onContentChange]);

  // handle edit character
  const handleEditCharacter = useCallback(
    (character: Character) => {
      setEditingCharacter(character);
      setIsCreating(false);
      onContentChange?.();
    },
    [onContentChange],
  );

  // handle save (for both create and edit)
  const handleSaveCharacter = useCallback(
    async (formData: Partial<Character>) => {
      setIsEditLoading(true);
      try {
        if (isCreating) {
          // create new character
          const newCharacter: Character = {
            id: `char-${Date.now()}`,
            name: formData.name || "",
            age: formData.age || 20,
            species: formData.species || "Human",
            role: formData.role || "",
            vitalityStatus: formData.vitalityStatus || "Alive",
            description: formData.description || "",
            avatar: formData.avatar,
            traits: formData.traits || [],
            skills: formData.skills || [],
            relationships: formData.relationships || [],
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          addCharacter(newCharacter);
        } else if (editingCharacter) {
          // update existing character
          const updated: Character = {
            ...editingCharacter,
            ...formData,
            updatedAt: new Date(),
          };
          updateCharacter(updated);
        }

        // close modal
        setEditingCharacter(null);
        setIsCreating(false);
        onContentChange?.();
      } finally {
        setIsEditLoading(false);
      }
    },
    [
      isCreating,
      editingCharacter,
      addCharacter,
      updateCharacter,
      onContentChange,
    ],
  );

  // handle cancel
  const handleCancel = useCallback(() => {
    setEditingCharacter(null);
    setIsCreating(false);
  }, []);

  // handle avatar generation (placeholder)
  const handleGenerateAvatar = useCallback(
    async (characterId: string): Promise<string> => {
      console.log("Generating avatar for character:", characterId);
      throw new Error("Avatar generation not yet implemented");
    },
    [],
  );

  // handle avatar upload (placeholder)
  const handleUploadAvatar = useCallback(
    async (file: File): Promise<string> => {
      console.log("Uploading avatar:", file.name);
      throw new Error("Avatar upload not yet implemented");
    },
    [],
  );

  return (
    <div className="left-column">
      {/* Header */}
      <div className="left-column__header">
        <h2 className="left-column__title">Characters</h2>
        <Button
          onClick={handleAddCharacter}
          className="left-column__add-btn"
          aria-label="Add new character"
        >
          + Add
        </Button>
      </div>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search characters..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="left-column__search-input"
        aria-label="Search characters by name"
      />

      {/* Role Filter */}
      <div className="left-column__filter-group">
        <label htmlFor="role-filter" className="left-column__filter-label">
          Filter by Role:
        </label>
        <select
          id="role-filter"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="left-column__filter-select"
          aria-label="Filter characters by role"
        >
          <option value="all">All Roles</option>
          {uniqueRoles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      {/* Character List Component - PROPER TYPE */}
      <CharacterList
        characters={characters}
        selectedId={selectedCharacter?.id || null}
        searchQuery={searchQuery}
        roleFilter={roleFilter}
        onSelect={handleSelectCharacter}
        onEdit={handleEditCharacter}
        onDelete={handleDeleteCharacter}
        maxHeight="calc(100vh - 280px)"
        showEmpty={true}
      />

      {/* Stats Footer */}
      <div className="left-column__stats">
        <div className="left-column__stat">
          <span className="left-column__stat-label">Total:</span>
          <span className="left-column__stat-value">{characters.length}</span>
        </div>
        <div className="left-column__stat">
          <span className="left-column__stat-label">Showing:</span>
          <span className="left-column__stat-value">
            {
              characters.filter(
                (c) =>
                  c.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                  (roleFilter === "all" || c.role === roleFilter),
              ).length
            }
          </span>
        </div>
      </div>

      {/* Edit Character Modal */}
      {(editingCharacter || isCreating) && (
        <div
          className="left-column__modal"
          onClick={handleCancel}
          role="dialog"
          aria-label={
            editingCharacter
              ? `Edit ${editingCharacter.name}`
              : "Create new character"
          }
        >
          <div
            className="left-column__modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="left-column__modal-header">
              <h3 className="left-column__modal-title">
                {isCreating
                  ? "Add New Character"
                  : `Edit ${editingCharacter?.name}`}
              </h3>
              <button
                onClick={handleCancel}
                className="left-column__modal-close-btn"
                aria-label="Close modal"
                type="button"
              >
                ✕
              </button>
            </div>

            {/* Character Edit Component */}
            <CharacterEdit
              character={editingCharacter || null}
              allCharacters={characters}
              onSave={handleSaveCharacter}
              onCancel={handleCancel}
              onGenerateAvatar={handleGenerateAvatar}
              onUploadAvatar={handleUploadAvatar}
              isLoading={isEditLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftColumn;
