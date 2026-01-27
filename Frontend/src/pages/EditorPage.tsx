import React, { useState, useCallback } from "react";
import { StoryProvider } from "../context/StoryContext";
import { CharacterProvider } from "../context/CharacterContext";
import { EditorLayout } from "../components/Editor/EditorLayout";
import { Button } from "../components/shared/Button";
import "../styles/pages/EditorPage.css";

export interface EditorPageProps {
  storyId: string;
}

/**
 * EditorPage Component
 * main application layout with two-column design
 * sidebar: character list
 * main: character details and edit forms
 * modals: add, edit, and delete character workflows
 */

export const EditorPage: React.FC<EditorPageProps> = ({ storyId }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Handle save
  const handleSave = useCallback(async () => {
    setIsSaving(true);
    try {
      // TODO: Implement API call to save story
      // const response = await api.saveStory(storyId, data);
      console.log("Saving story:", storyId);
      setLastSaved(new Date());
    } catch (error) {
      console.error("Save failed:", error);
    } finally {
      setIsSaving(false);
    }
  }, [storyId]);

  return (
    <CharacterProvider>
      <StoryProvider>
        <div className="editor-page">
          {/* Top Bar */}
          <div className="editor-page__header">
            <div className="editor-page__header-content">
              <h1 className="editor-page__title">Story Editor</h1>
              <div className="editor-page__header-actions">
                {lastSaved && (
                  <span className="editor-page__last-saved">
                    Last saved: {lastSaved.toLocaleTimeString()}
                  </span>
                )}
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="editor-page__save-btn"
                >
                  {isSaving ? "💾 Saving..." : "💾 Save"}
                </Button>
              </div>
            </div>
          </div>

          {/* Editor Layout */}
          <div className="editor-page__content">
            <EditorLayout storyId={storyId} />
          </div>

          {/* Status Bar */}
          <div className="editor-page__footer">
            <span className="editor-page__status">Story: {storyId}</span>
          </div>
        </div>
      </StoryProvider>
    </CharacterProvider>
  );
};

export default EditorPage;
