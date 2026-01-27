import React, { useCallback, useRef } from "react";
import "../../styles/components/Editor/RichTextEditor.css";

export interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

/**
 * rich text editor component
 * WYSIWYG editor with formatting toolbar:
 * - bold, italic, underline
 * - headings (h1-h3)
 * - lists (bullet and numbered)
 * - text alignment
 * - undo/redo
 * - word count display
 */

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  content,
  onChange,
  placeholder = "Start writing...",
  readOnly = false,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);

  // execute command
  const executeCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  }, []);

  // format with command
  const applyFormat = useCallback(
    (command: string, value?: string) => {
      executeCommand(command, value);
    },
    [executeCommand],
  );

  // handle editor input
  const handleInput = useCallback(
    (text: string) => {
      onChange(text);
    },
    [onChange],
  );

  return (
    <div className="rich-text-editor">
      {/* Toolbar */}
      <div className="rich-text-editor__toolbar">
        <div className="rich-text-editor__toolbar-group">
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("bold")}
            title="Bold (Ctrl+B)"
            type="button"
            aria-label="Bold"
          >
            <strong>B</strong>
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("italic")}
            title="Italic (Ctrl+I)"
            type="button"
            aria-label="Italic"
          >
            <em>I</em>
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("underline")}
            title="Underline (Ctrl+U)"
            type="button"
            aria-label="Underline"
          >
            <u>U</u>
          </button>
        </div>

        <div className="rich-text-editor__toolbar-group">
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("formatBlock", "<h1>")}
            title="Heading 1"
            type="button"
            aria-label="Heading 1"
          >
            H1
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("formatBlock", "<h2>")}
            title="Heading 2"
            type="button"
            aria-label="Heading 2"
          >
            H2
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("formatBlock", "<h3>")}
            title="Heading 3"
            type="button"
            aria-label="Heading 3"
          >
            H3
          </button>
        </div>

        <div className="rich-text-editor__toolbar-group">
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("insertUnorderedList")}
            title="Bullet List"
            type="button"
            aria-label="Bullet List"
          >
            •
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("insertOrderedList")}
            title="Numbered List"
            type="button"
            aria-label="Numbered List"
          >
            1.
          </button>
        </div>

        <div className="rich-text-editor__toolbar-group">
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("justifyLeft")}
            title="Align Left"
            type="button"
            aria-label="Align Left"
          >
            ←
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("justifyCenter")}
            title="Align Center"
            type="button"
            aria-label="Align Center"
          >
            ↔
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("justifyRight")}
            title="Align Right"
            type="button"
            aria-label="Align Right"
          >
            →
          </button>
        </div>

        <div className="rich-text-editor__toolbar-group">
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("undo")}
            title="Undo (Ctrl+Z)"
            type="button"
            aria-label="Undo"
          >
            ↶
          </button>
          <button
            className="rich-text-editor__toolbar-btn"
            onClick={() => applyFormat("redo")}
            title="Redo (Ctrl+Y)"
            type="button"
            aria-label="Redo"
          >
            ↷
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div
        ref={editorRef}
        className="rich-text-editor__content"
        contentEditable={!readOnly}
        onInput={(e) => handleInput(e.currentTarget.textContent || "")}
        role="textbox"
        aria-label="Editor content"
        aria-multiline="true"
        suppressContentEditableWarning={true}
        data-placeholder={placeholder}
      >
        {content}
      </div>

      {/* Stats Bar */}
      <div className="rich-text-editor__stats">
        <span className="rich-text-editor__word-count">
          Words: {content.split(/\s+/).filter((w) => w.length > 0).length}
        </span>
        <span className="rich-text-editor__char-count">
          Characters: {content.length}
        </span>
      </div>
    </div>
  );
};

export default RichTextEditor;
