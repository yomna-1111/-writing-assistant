import React, { useState, useCallback } from "react";
import { useStoryContext } from "../../hooks/useStoryContext";
import { useCharacterContext } from "../../hooks/useCharacterContext";
import { LeftColumn } from "./LeftColumn";
import { CenterColumn } from "./CenterColumn";
import { RightColumn } from "./RightColumn";
import { RichTextEditor } from "./RichTextEditor";
import "../../styles/components/Editor/EditorLayout.css";

export interface EditorLayoutProps {
  storyId: string;
}

export interface EditorLayoutProps {
  storyId: string;
}

/**
 * three-column editor layout
 * left: character list
 * center: chapter editor + rich text
 * right: chapter analysis + story planner
 */

export const EditorLayout: React.FC<EditorLayoutProps> = ({ storyId }) => {
  const storyContext = useStoryContext();
  const characterContext = useCharacterContext();

  const [contentChanged, setContentChanged] = useState(false);
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);

  // Get context data
  const {
    chapters,
    selectedChapterId,
    selectChapter,
    addChapter,
    updateChapter,
    deleteChapter,
  } = storyContext || {};

  const {
    characters,
    selectedCharacter,
    selectCharacter,
    deselectCharacter,
    addCharacter,
    updateCharacter,
    deleteCharacter,
  } = characterContext || {};

  // Find selected chapter scenes
  const selectedChapter = chapters?.find((c) => c.id === selectedChapterId);
  const selectedScene = selectedSceneId
    ? selectedChapter?.sceneIds || []
    : null;

  // Handle content changes
  const handleContentChange = useCallback(() => {
    setContentChanged(true);
  }, []);

  // Handle chapter selection
  const handleSelectChapter = useCallback(
    (chapterId: string | null) => {
      selectChapter?.(chapterId);
      setSelectedSceneId(null); // Reset scene selection when chapter changes
      handleContentChange();
    },
    [selectChapter, handleContentChange],
  );

  // Handle chapter create
  const handleCreateChapter = useCallback(
    (chapter: any) => {
      const newChapter = {
        id: `ch-${Date.now()}`,
        ...chapter,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addChapter?.(newChapter);
      handleContentChange();
    },
    [addChapter, handleContentChange],
  );

  return (
    <div className="editor-layout">
      {/* Left Column - Characters */}
      {characterContext && (
        <LeftColumn storyId={storyId} onContentChange={handleContentChange} />
      )}

      {/* Center Column - Chapters */}
      {storyContext && (
        <CenterColumn
          storyId={storyId}
          chapters={chapters || []}
          selectedChapterId={selectedChapterId || null}
          onSelectChapter={handleSelectChapter}
          onCreateChapter={handleCreateChapter}
          onDeleteChapter={(id) => {
            deleteChapter?.(id);
            handleContentChange();
          }}
          onUpdateChapter={(chapter) => {
            updateChapter?.(chapter);
            handleContentChange();
          }}
          onContentChange={handleContentChange}
        />
      )}

      {/* Right Column - Scenes/Content */}
      {storyContext && selectedChapter && (
        <RightColumn
          storyId={storyId}
          chapter={selectedChapter}
          selectedSceneId={selectedSceneId}
          onSelectScene={setSelectedSceneId}
          onContentChange={handleContentChange}
        />
      )}

      {/* Empty State */}
      {!selectedChapter && (
        <div className="editor-layout__empty">
          <div className="editor-layout__empty-content">
            <h2>Select a Chapter to Get Started</h2>
            <p>
              Create a new chapter or select an existing one from the center
              panel.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorLayout;
