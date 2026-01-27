// Character Types
/**
 * skill type definition
 */
export interface Skill {
  id: string;
  name: string;
  level: number;
  description?: string;
}

/**
 * relationship type definition
 */
export interface Relationship {
  id: string;
  characterId: string; // who created/owns the relationship
  targetCharacterId: string; // related character
  targetCharacterName: string; // name of related character (denormalized for display)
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
  createdAt?: Date;
}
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

/**
 * Character Edit Form Data
 * For form submissions and updates
 */
export interface CharacterEditFormData {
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
