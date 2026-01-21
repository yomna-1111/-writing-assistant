import React, { useState, useCallback } from "react";
import type { Character } from "../../context/CharacterContext";
import { Button } from "../shared/Button";
import "../../styles/components/Character/CharacterEdit.css";

interface CharacterEditProps {
  character?: Character;
  onSave: (character: Partial<Character>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

/**
 * character edit component
 * form for editing character details
 */

export const CharacterEdit: React.FC<CharacterEditProps> = ({
  character,
  onSave,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<Partial<Character>>(
    character || {
      name: "",
      age: 20,
      species: "Human",
      role: "",
      vitalityStatus: "Alive",
      description: "",
      traits: [],
      skills: [],
      relationships: [],
    },
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // validation logic
  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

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
    (field: keyof Character, value: string | number) => {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // clear error for this field when user starts typing
      if (touched[field] && errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: "",
        }));
      }
    },
    [errors, touched],
  );

  // handle field blur (mark as touched)
  const handleFieldBlur = useCallback((field: keyof Character) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }, []);

  // handle form submission
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      if (validateForm()) {
        onSave(formData);
      }
    },
    [formData, validateForm, onSave],
  );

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
    <form onSubmit={handleSubmit} className="character-edit">
      {/* Name Field */}
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Name *
        </label>
        <input
          id="name"
          type="text"
          className={`form-control ${
            touched.name && errors.name ? "form-control--error" : ""
          }`}
          value={formData.name || ""}
          onChange={(e) => handleFieldChange("name", e.target.value)}
          onBlur={() => handleFieldBlur("name")}
          placeholder="Enter character name"
          disabled={isLoading}
        />
        {touched.name && errors.name && (
          <span className="form-error">{errors.name}</span>
        )}
      </div>

      {/* Age Field */}
      <div className="form-group">
        <label htmlFor="age" className="form-label">
          Age
        </label>
        <input
          id="age"
          type="number"
          className={`form-control ${
            touched.age && errors.age ? "form-control--error" : ""
          }`}
          value={formData.age || 20}
          onChange={(e) =>
            handleFieldChange("age", parseInt(e.target.value, 10))
          }
          onBlur={() => handleFieldBlur("age")}
          min="0"
          max="150"
          disabled={isLoading}
        />
        {touched.age && errors.age && (
          <span className="form-error">{errors.age}</span>
        )}
      </div>

      {/* Species Field */}
      <div className="form-group">
        <label htmlFor="species" className="form-label">
          Species
        </label>
        <select
          id="species"
          className="form-control"
          value={formData.species || "Human"}
          onChange={(e) => handleFieldChange("species", e.target.value)}
          onBlur={() => handleFieldBlur("species")}
          disabled={isLoading}
        >
          {speciesOptions.map((species) => (
            <option key={species} value={species}>
              {species}
            </option>
          ))}
        </select>
      </div>

      {/* Role Field */}
      <div className="form-group">
        <label htmlFor="role" className="form-label">
          Role *
        </label>
        <input
          id="role"
          type="text"
          className={`form-control ${
            touched.role && errors.role ? "form-control--error" : ""
          }`}
          value={formData.role || ""}
          onChange={(e) => handleFieldChange("role", e.target.value)}
          onBlur={() => handleFieldBlur("role")}
          placeholder="e.g., Warrior, Mage, Ranger"
          disabled={isLoading}
        />
        {touched.role && errors.role && (
          <span className="form-error">{errors.role}</span>
        )}
      </div>

      {/* Vitality Status Field */}
      <div className="form-group">
        <label htmlFor="vitalityStatus" className="form-label">
          Vitality Status
        </label>
        <select
          id="vitalityStatus"
          className="form-control"
          value={formData.vitalityStatus || "Alive"}
          onChange={(e) => handleFieldChange("vitalityStatus", e.target.value)}
          onBlur={() => handleFieldBlur("vitalityStatus")}
          disabled={isLoading}
        >
          {vitalityOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* Description Field */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          className={`form-control form-control--textarea ${
            touched.description && errors.description
              ? "form-control--error"
              : ""
          }`}
          value={formData.description || ""}
          onChange={(e) => handleFieldChange("description", e.target.value)}
          onBlur={() => handleFieldBlur("description")}
          placeholder="Tell us about this character..."
          maxLength={500}
          disabled={isLoading}
        />
        <div className="form-help">
          {formData.description?.length || 0}/500 characters
        </div>
        {touched.description && errors.description && (
          <span className="form-error">{errors.description}</span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="character-edit__actions">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
          type="button"
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          type="submit"
          disabled={isLoading}
          isLoading={isLoading}
        >
          {character ? "Update Character" : "Create Character"}
        </Button>
      </div>
    </form>
  );
};

export default CharacterEdit;
