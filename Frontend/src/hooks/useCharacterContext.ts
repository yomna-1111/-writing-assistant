import { useContext } from "react";
import {
  CharacterContext,
  type CharacterContextType,
} from "../context/CharacterContext";

/**
 * custom hook to use Character Context
 * @throws Error if used outside of CharacterProvider
 *
 * @example
 * ```tsx
 * const { characters, selectCharacter } = useCharacterContext();
 * ```
 */
export const useCharacterContext = (): CharacterContextType => {
  const context = useContext(CharacterContext);
  if (context === undefined) {
    throw new Error(
      "useCharacterContext must be used within a CharacterProvider",
    );
  }
  return context;
};
