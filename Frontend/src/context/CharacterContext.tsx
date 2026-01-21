import React, { createContext, useState, useCallback } from "react";
import "../styles/context/CharacterContext.css";

/**
 * character type definition
 */

export interface Character {
  id: string;
  name: string;
  age: number;
  species: string;
  role: string;
  vitalityStatus: "Alive" | "Dead" | "Missing" | "Undead" | "Unknown";
  description: string;
  avatar?: string;
  traits: string[];
  skills: Skill[];
  relationships: Relationship[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  description?: string;
}

export interface Relationship {
  characterId: string;
  type:
    | "mentor"
    | "friend"
    | "rival"
    | "love interest"
    | "family"
    | "enemy"
    | "colleague"
    | "acquaintance"
    | "other";
  notes?: string;
}

/**
 * character context type
 */
export interface CharacterContextType {
  characters: Character[];
  selectedCharacter: Character | null;
  error: string | null;
  addCharacter: (character: Character) => void;
  updateCharacter: (character: Character) => void;
  deleteCharacter: (id: string) => void;
  selectCharacter: (id: string) => void;
  deselectCharacter: () => void;
  getCharacterById: (id: string) => Character | undefined;
  clearError: () => void;
}

/**
 * create character context
 */
const CharacterContext = createContext<CharacterContextType | undefined>(
  undefined,
);

/**
 * character provider component
 */
interface CharacterProviderProps {
  children: React.ReactNode;
  initialCharacters?: Character[];
}

export const CharacterProvider: React.FC<CharacterProviderProps> = ({
  children,
  initialCharacters = [],
}) => {
  const [characters, setCharacters] = useState<Character[]>(initialCharacters);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  const addCharacter = useCallback((character: Character) => {
    setCharacters((prev) => [...prev, character]);
    setError(null);
  }, []);

  const updateCharacter = useCallback(
    (character: Character) => {
      setCharacters((prev) =>
        prev.map((c) => (c.id === character.id ? character : c)),
      );

      // update selected character if it's the one being updated
      if (selectedCharacter?.id === character.id) {
        setSelectedCharacter(character);
      }
      setError(null);
    },
    [selectedCharacter?.id],
  );

  const deleteCharacter = useCallback(
    (id: string) => {
      setCharacters((prev) => prev.filter((c) => c.id !== id));

      // clear selection if deleted character was selected
      if (selectedCharacter?.id === id) {
        setSelectedCharacter(null);
      }
      setError(null);
    },
    [selectedCharacter?.id],
  );

  const selectCharacter = useCallback((id: string) => {
    setCharacters((prev) => {
      const character = prev.find((c) => c.id === id);
      if (character) {
        setSelectedCharacter(character);
        setError(null);
      } else {
        setError(`Character with id ${id} not found`);
      }
      return prev;
    });
  }, []);

  const deselectCharacter = useCallback(() => {
    setSelectedCharacter(null);
  }, []);

  const getCharacterById = useCallback(
    (id: string) => {
      return characters.find((c) => c.id === id);
    },
    [characters],
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: CharacterContextType = {
    characters,
    selectedCharacter,
    error,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    selectCharacter,
    deselectCharacter,
    getCharacterById,
    clearError,
  };

  return (
    <CharacterContext.Provider value={value}>
      {children}
    </CharacterContext.Provider>
  );
};

export { CharacterContext };
