import React, { useState, useCallback, useMemo } from "react";
import type { Character, Relationship } from "../../context/CharacterContext";
import { CharacterRelationships } from "./CharacterRelationships";
import { Button } from "../shared/Button";
import "../../styles/components/Character/CharacterEdit.css";

// type definitions
interface FormErrors {
  name?: string;
  role?: string;
  age?: string;
  description?: string;
}

interface FormTouched {
  name?: boolean;
  role?: boolean;
  age?: boolean;
  description?: boolean;
  species?: boolean;
  vitalityStatus?: boolean;
}

interface CharacterEditProps {
  character?: Character | null;
  allCharacters?: Character[];
  onSave: (character: Partial<Character>) => Promise<void>;
  onCancel: () => void;
  onGenerateAvatar?: (characterId: string) => Promise<string>;
  onUploadAvatar?: (file: File) => Promise<string>;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * character edit component
 * form for creating/editing character details with backend integration ready
 *
 * TODO: Backend Integration Points
 * 1. onSave handler: Send POST /api/characters (create) or PUT /api/characters/{id} (update)
 * 2. form validation happens before API call
 * 3. error handling: Display errors from backend
 * 4. loading states: Disable form during submission
 *
 * example:
 * const handleSave = async (formData: Partial<Character>) => {
 *   try {
 *     const url = character ? `/api/characters/${character.id}` : '/api/characters';
 *     const method = character ? 'PUT' : 'POST';
 *     const response = await fetch(url, {
 *       method,
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify(formData),
 *     });
 *     if (!response.ok) throw new Error('Save failed');
 *     const saved = await response.json();
 *     updateCharacter(saved);
 *   } catch (err) {
 *     setError(err.message);
 *   }
 * };
 */

export const CharacterEdit: React.FC<CharacterEditProps> = ({
  character = null,
  allCharacters = [],
  onSave,
  onCancel,
  onGenerateAvatar,
  onUploadAvatar,
  isLoading = false,
  error = null,
}) => {
  // form state
  const [formData, setFormData] = useState<Partial<Character>>(
    character || {
      name: "",
      age: 20,
      species: "Human",
      role: "",
      vitalityStatus: "Alive",
      description: "",
      avatar: undefined,
      traits: [],
      skills: [],
      relationships: [],
    },
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<FormTouched>({});
  const [activeTab, setActiveTab] = useState<
    "basic" | "avatar" | "relationships"
  >("basic");
  const [avatarLoading, setAvatarLoading] = useState(false);

  // validation logic
  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name?.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.role?.trim()) {
      newErrors.role = "Role is required";
    }

    if (formData.age !== undefined) {
      if (formData.age < 0 || formData.age > 150) {
        newErrors.age = "Age must be between 0 and 150";
      }
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = "Description must not exceed 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // handle field changes
  const handleFieldChange = useCallback(
    (field: keyof Character, value: string | number | undefined) => {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // clear error for this field when user starts typing
      if (
        touched[field as keyof FormTouched] &&
        errors[field as keyof FormErrors]
      ) {
        setErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    },
    [errors, touched],
  );

  // handle field blur (mark as touched)
  const handleFieldBlur = useCallback((field: keyof FormTouched) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }, []);

  // handle form submission with error handling
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (validateForm()) {
        try {
          // TODO: Backend Integration - onSave will handle API call
          await onSave(formData);
        } catch (err) {
          console.error("Failed to save character:", err);
          // error will be displayed via the 'error' prop from parent
        }
      }
    },
    [formData, validateForm, onSave],
  );

  // handle avatar generation
  const handleGenerateAvatar = useCallback(async () => {
    if (!onGenerateAvatar || !character?.id) return;

    setAvatarLoading(true);
    try {
      const avatarUrl = await onGenerateAvatar(character.id);
      handleFieldChange("avatar", avatarUrl);
    } catch (error) {
      console.error("Avatar generation failed:", error);
    } finally {
      setAvatarLoading(false);
    }
  }, [character, onGenerateAvatar, handleFieldChange]);

  // handle avatar upload
  const handleUploadAvatar = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!onUploadAvatar || !e.target.files?.[0]) return;

      setAvatarLoading(true);
      try {
        const avatarUrl = await onUploadAvatar(e.target.files[0]);
        handleFieldChange("avatar", avatarUrl);
      } catch (error) {
        console.error("Avatar upload failed:", error);
      } finally {
        setAvatarLoading(false);
      }
    },
    [onUploadAvatar, handleFieldChange],
  );

  // handle add relationship
  const handleAddRelationship = useCallback((relationship: Relationship) => {
    setFormData((prev) => ({
      ...prev,
      relationships: [...(prev.relationships || []), relationship],
    }));
  }, []);

  // handle delete relationship
  const handleDeleteRelationship = useCallback((relationshipId: string) => {
    setFormData((prev) => ({
      ...prev,
      relationships: (prev.relationships || []).filter(
        (r) => r.id !== relationshipId,
      ),
    }));
  }, []);

  // get other characters (exclude self)
  const otherCharacters = useMemo(() => {
    if (!character?.id) return allCharacters;
    return allCharacters.filter((c) => c.id !== character.id);
  }, [allCharacters, character?.id]);

  const vitalityOptions = ["Alive", "Dead", "Missing", "Undead", "Unknown"];
  const speciesOptions = [
    "Human",
    "Elf",
    "Dwarf",
    "Orc",
    "Goblin",
    "Halfling",
    "Other",
  ];

  return (
    <div className="character-edit">
      {/* Error Display */}
      {error && (
        <div className="character-edit__error" role="alert">
          ⚠️ {error}
        </div>
      )}

      {/* Tabs */}
      <div className="character-edit__tabs">
        <button
          className={`character-edit__tab ${
            activeTab === "basic" ? "character-edit__tab--active" : ""
          }`}
          onClick={() => setActiveTab("basic")}
          type="button"
        >
          Basic Info
        </button>
        <button
          className={`character-edit__tab ${
            activeTab === "avatar" ? "character-edit__tab--active" : ""
          }`}
          onClick={() => setActiveTab("avatar")}
          type="button"
        >
          Avatar
        </button>
        <button
          className={`character-edit__tab ${
            activeTab === "relationships" ? "character-edit__tab--active" : ""
          }`}
          onClick={() => setActiveTab("relationships")}
          type="button"
        >
          Relationships
        </button>
      </div>

      <form onSubmit={handleSubmit} className="character-edit__form">
        {/* Basic Info Tab */}
        {activeTab === "basic" && (
          <div className="character-edit__tab-content">
            {/* Name Field */}
            <div className="character-edit__form-group">
              <label htmlFor="character-name" className="character-edit__label">
                Name <span className="character-edit__required">*</span>
              </label>
              <input
                id="character-name"
                type="text"
                value={formData.name || ""}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                onBlur={() => handleFieldBlur("name")}
                placeholder="Enter character name"
                disabled={isLoading}
                className={`character-edit__input ${
                  touched.name && errors.name
                    ? "character-edit__input--error"
                    : ""
                }`}
              />
              {touched.name && errors.name && (
                <span className="character-edit__error">{errors.name}</span>
              )}
            </div>

            {/* Age Field */}
            <div className="character-edit__form-group">
              <label htmlFor="character-age" className="character-edit__label">
                Age
              </label>
              <input
                id="character-age"
                type="number"
                value={formData.age || 20}
                onChange={(e) =>
                  handleFieldChange("age", parseInt(e.target.value, 10))
                }
                onBlur={() => handleFieldBlur("age")}
                min="0"
                max="150"
                disabled={isLoading}
                className={`character-edit__input ${
                  touched.age && errors.age
                    ? "character-edit__input--error"
                    : ""
                }`}
              />
              {touched.age && errors.age && (
                <span className="character-edit__error">{errors.age}</span>
              )}
            </div>

            {/* Species Field */}
            <div className="character-edit__form-group">
              <label
                htmlFor="character-species"
                className="character-edit__label"
              >
                Species
              </label>
              <select
                id="character-species"
                value={formData.species || "Human"}
                onChange={(e) => handleFieldChange("species", e.target.value)}
                onBlur={() => handleFieldBlur("species")}
                disabled={isLoading}
                className="character-edit__select"
              >
                {speciesOptions.map((species) => (
                  <option key={species} value={species}>
                    {species}
                  </option>
                ))}
              </select>
            </div>

            {/* Role Field */}
            <div className="character-edit__form-group">
              <label htmlFor="character-role" className="character-edit__label">
                Role <span className="character-edit__required">*</span>
              </label>
              <input
                id="character-role"
                type="text"
                value={formData.role || ""}
                onChange={(e) => handleFieldChange("role", e.target.value)}
                onBlur={() => handleFieldBlur("role")}
                placeholder="e.g., Warrior, Mage, Ranger"
                disabled={isLoading}
                className={`character-edit__input ${
                  touched.role && errors.role
                    ? "character-edit__input--error"
                    : ""
                }`}
              />
              {touched.role && errors.role && (
                <span className="character-edit__error">{errors.role}</span>
              )}
            </div>

            {/* Vitality Status Field */}
            <div className="character-edit__form-group">
              <label
                htmlFor="character-vitality"
                className="character-edit__label"
              >
                Vitality Status
              </label>
              <select
                id="character-vitality"
                value={formData.vitalityStatus || "Alive"}
                onChange={(e) =>
                  handleFieldChange("vitalityStatus", e.target.value)
                }
                onBlur={() => handleFieldBlur("vitalityStatus")}
                disabled={isLoading}
                className="character-edit__select"
              >
                {vitalityOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Description Field */}
            <div className="character-edit__form-group">
              <label
                htmlFor="character-description"
                className="character-edit__label"
              >
                Description
              </label>
              <textarea
                id="character-description"
                value={formData.description || ""}
                onChange={(e) =>
                  handleFieldChange("description", e.target.value)
                }
                onBlur={() => handleFieldBlur("description")}
                placeholder="Tell us about this character..."
                maxLength={500}
                disabled={isLoading}
                className={`character-edit__textarea ${
                  touched.description && errors.description
                    ? "character-edit__textarea--error"
                    : ""
                }`}
                rows={4}
              />
              <div className="character-edit__char-count">
                {formData.description?.length || 0}/500 characters
              </div>
              {touched.description && errors.description && (
                <span className="character-edit__error">
                  {errors.description}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Avatar Tab */}
        {activeTab === "avatar" && (
          <div className="character-edit__tab-content">
            <div className="character-edit__avatar-section">
              {/* Avatar Preview */}
              {formData.avatar && (
                <div className="character-edit__avatar-preview">
                  <img
                    src={formData.avatar}
                    alt={formData.name || "Character avatar"}
                    className="character-edit__avatar-image"
                  />
                </div>
              )}

              {/* Avatar Actions */}
              <div className="character-edit__avatar-actions">
                {onGenerateAvatar && character?.id && (
                  <Button
                    onClick={handleGenerateAvatar}
                    disabled={avatarLoading || isLoading}
                    className="character-edit__avatar-btn"
                  >
                    {avatarLoading ? "✨ Generating..." : "✨ Generate with AI"}
                  </Button>
                )}

                {onUploadAvatar && (
                  <label className="character-edit__avatar-btn character-edit__avatar-upload">
                    📷 Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadAvatar}
                      disabled={avatarLoading || isLoading}
                      className="character-edit__file-input"
                    />
                  </label>
                )}
              </div>

              {!formData.avatar && (
                <p className="character-edit__avatar-placeholder">
                  No avatar selected. Generate one with AI or upload an image.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Relationships Tab */}
        {activeTab === "relationships" && character && (
          <div className="character-edit__tab-content">
            <CharacterRelationships
              character={{
                ...character,
                relationships: formData.relationships || [],
              }}
              allCharacters={otherCharacters}
              isEditable={true}
              onAddRelationship={handleAddRelationship}
              onDeleteRelationship={handleDeleteRelationship}
            />
          </div>
        )}

        {/* Form Actions */}
        <div className="character-edit__actions">
          <Button
            onClick={onCancel}
            type="button"
            className="character-edit__btn character-edit__btn--cancel"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="character-edit__btn character-edit__btn--save"
            disabled={isLoading}
          >
            {isLoading
              ? "Saving..."
              : character
                ? "Update Character"
                : "Create Character"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CharacterEdit;
