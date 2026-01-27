import React, { useState } from "react";
import { Modal } from "../shared/Modal";

interface AppSettings {
  theme: "light" | "dark" | "auto";
  fontSize: "sm" | "md" | "lg";
  notifications: boolean;
  autoSave: boolean;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: AppSettings) => Promise<void>;
  initialSettings?: AppSettings;
}

/**
 * settings modal component
 * application settings and preferences with async save
 * supports backend API calls for settings persistence
 */
export const SettingsModal = ({
  isOpen,
  onClose,
  onSave,
  initialSettings = {
    theme: "auto",
    fontSize: "md",
    notifications: true,
    autoSave: true,
  },
}: SettingsModalProps) => {
  const [settings, setSettings] = useState<AppSettings>(initialSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (key: keyof AppSettings, value: AppSettings[keyof AppSettings]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setError(null);
      setSuccessMessage(null);
      setIsLoading(true);
      await onSave(settings);
      setSuccessMessage("Settings saved successfully!");
      setTimeout(() => {
        onClose();
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Settings"
      size="md"
      closeOnOverlayClick={!isLoading}
      closeOnEscape={!isLoading}
      footer={
        <div className="modal__footer-actions">
          <button
            className="btn btn--secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className="btn btn--primary"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save Settings"}
          </button>
        </div>
      }
    >
      <form className="settings-form" onSubmit={handleSubmit}>
        {error && <div className="form-error-message">{error}</div>}
        {successMessage && (
          <div className="form-success-message">{successMessage}</div>
        )}

        <div className="settings-section">
          <h3 className="settings-section__title">Appearance</h3>

          <div className="form-group">
            <label className="form-label" htmlFor="theme">
              Theme
            </label>
            <select
              id="theme"
              className="form-control"
              value={settings.theme}
              onChange={(e) =>
                handleChange("theme", e.target.value as AppSettings["theme"])
              }
              disabled={isLoading}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto (System)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="fontSize">
              Font Size
            </label>
            <select
              id="fontSize"
              className="form-control"
              value={settings.fontSize}
              onChange={(e) =>
                handleChange(
                  "fontSize",
                  e.target.value as AppSettings["fontSize"],
                )
              }
              disabled={isLoading}
            >
              <option value="sm">Small</option>
              <option value="md">Medium</option>
              <option value="lg">Large</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="settings-section__title">Preferences</h3>

          <div className="form-group">
            <label className="form-checkbox">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) =>
                  handleChange("notifications", e.target.checked)
                }
                disabled={isLoading}
              />
              <span className="form-checkbox__label">Enable Notifications</span>
            </label>
          </div>

          <div className="form-group">
            <label className="form-checkbox">
              <input
                type="checkbox"
                checked={settings.autoSave}
                onChange={(e) => handleChange("autoSave", e.target.checked)}
                disabled={isLoading}
              />
              <span className="form-checkbox__label">Auto Save</span>
            </label>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default SettingsModal;
