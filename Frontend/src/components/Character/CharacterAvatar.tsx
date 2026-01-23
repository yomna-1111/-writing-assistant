import React, { useState, useCallback } from "react";
import type { Character } from "../../context/CharacterContext";
import "../../styles/components/Character/CharacterAvatar.css";

export interface CharacterAvatarProps {
  character: Character;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  shape?: "circle" | "square";
  isEditable?: boolean;
  isGenerating?: boolean;
  onGenerate?: (characterId: string) => Promise<string>;
  onUpload?: (file: File) => Promise<string>;
  onError?: (error: Error) => void;
}

/**
 * character avatar component
 * displays character avatar with:
 * - ai-generated avatar (via gemini 3.0 api from backend)
 * initials fallback
 * file upload option
 * ai generation button
 * loading states
 * error handling
 */

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  character,
  size = "md",
  shape = "circle",
  isEditable = false,
  isGenerating = false,
  onGenerate,
  onUpload,
  onError,
}) => {
  const [imageError, setImageError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isGeneratingLocal, setIsGeneratingLocal] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // generate initials from character name
  const getInitials = useCallback(() => {
    const names = character.name.split(" ");
    return names
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }, [character.name]);

  // handle file upload
  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      // validate file type
      if (!file.type.startsWith("image/")) {
        const error = new Error("Please select an image file");
        onError?.(error);
        return;
      }

      // validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        const error = new Error("File size must be less than 5MB");
        onError?.(error);
        return;
      }

      setIsUploading(true);
      try {
        if (onUpload) {
          await onUpload(file);
          // clear error state on successful upload
          setImageError(false);
        }
      } catch (error) {
        const err = error instanceof Error ? error : new Error("Upload failed");
        onError?.(err);
      } finally {
        setIsUploading(false);
      }
    },
    [onUpload, onError],
  );

  // handle AI avatar generation
  const handleGenerateAvatar = useCallback(async () => {
    if (!onGenerate) return;

    setIsGeneratingLocal(true);
    try {
      // call backend to generate avatar with Gemini 3.0 API
      const avatarUrl = await onGenerate(character.id);
      // URL will be set on character object via context
      // clear error state on successful generation
      setImageError(false);
    } catch (error) {
      const err =
        error instanceof Error ? error : new Error("Generation failed");
      onError?.(err);
    } finally {
      setIsGeneratingLocal(false);
    }
  }, [onGenerate, character.id, onError]);

  // handle image load error
  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  // get avatar source
  const avatarSrc = character.avatar && !imageError ? character.avatar : null;

  const isLoading = isUploading || isGeneratingLocal || isGenerating;

  return (
    <div
      className={`character-avatar character-avatar--${size} character-avatar--${shape}`}
      onMouseEnter={() => isEditable && setIsHovering(true)}
      onMouseLeave={() => isEditable && setIsHovering(false)}
    >
      {/* Avatar Display Area */}
      <div className="character-avatar__display">
        {avatarSrc ? (
          // Image Avatar
          <img
            src={avatarSrc}
            alt={character.name}
            className="character-avatar__image"
            onError={handleImageError}
          />
        ) : (
          // Initials Fallback
          <div className="character-avatar__initials">{getInitials()}</div>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <div className="character-avatar__loading">
            <div className="character-avatar__spinner" />
            <span className="character-avatar__loading-text">
              {isUploading && "Uploading..."}
              {(isGeneratingLocal || isGenerating) && "Generating..."}
            </span>
          </div>
        )}
      </div>

      {/* Editable Actions (Edit Mode Only) */}
      {isEditable && isHovering && !isLoading && (
        <div className="character-avatar__actions">
          {/* Upload Button */}
          <label
            className="character-avatar__action-btn character-avatar__action-btn--upload"
            title="Upload image"
            aria-label={`Upload avatar for ${character.name}`}
          >
            <span>📷</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              disabled={isLoading}
              style={{ display: "none" }}
              aria-label="Select image file for avatar"
            />
          </label>

          {/* AI Generate Button (if handler provided) */}
          {onGenerate && (
            <button
              className="character-avatar__action-btn character-avatar__action-btn--generate"
              onClick={handleGenerateAvatar}
              disabled={isLoading}
              title="Generate with AI (Gemini 3.0)"
              aria-label={`Generate AI avatar for ${character.name} using Gemini`}
            >
              <span>✨</span>
            </button>
          )}
        </div>
      )}

      {/* Avatar Info (Non-Editable) */}
      {!isEditable && (
        <div className="character-avatar__info">
          <h4 className="character-avatar__name">{character.name}</h4>
          {character.role && (
            <p className="character-avatar__role">{character.role}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default CharacterAvatar;
