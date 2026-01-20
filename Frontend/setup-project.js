#!/usr/bin/env node

/**
 * Fiction Writing Assistant - Frontend Directory Setup
 * Cross-platform setup script (macOS, Linux, Windows)
 * Usage: node setup-project.js
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = process.cwd();

// Define directory structure
const directories = [
  "src/components/shared",
  "src/components/Character",
  "src/components/Story",
  "src/components/Modals",
  "src/components/Editor",
  "src/components/Navigation",
  "src/pages",
  "src/hooks",
  "src/context",
  "src/styles/themes",
  "src/types",
  "src/utils",
  "src/assets/icons",
  "src/assets/images",
  "src/assets/fonts",
  "public",
];

// Define files to create
const files = {
  // Shared components
  "src/components/shared/Button.tsx": "",
  "src/components/shared/Modal.tsx": "",
  "src/components/shared/Input.tsx": "",
  "src/components/shared/Dropdown.tsx": "",
  "src/components/shared/Card.tsx": "",
  "src/components/shared/Badge.tsx": "",
  "src/components/shared/Tag.tsx": "",
  "src/components/shared/Tabs.tsx": "",
  "src/components/shared/Layout.tsx": "",
  "src/components/shared/index.ts": "// Shared UI Components\n",

  // Character components
  "src/components/Character/CharacterDetails.tsx": "",
  "src/components/Character/CharacterEdit.tsx": "",
  "src/components/Character/CharacterList.tsx": "",
  "src/components/Character/CharacterCard.tsx": "",
  "src/components/Character/CharacterAvatar.tsx": "",
  "src/components/Character/VitalityStatusBadge.tsx": "",
  "src/components/Character/CharacterRelationships.tsx": "",
  "src/components/Character/index.ts": "// Character Components\n",

  // Story components
  "src/components/Story/StoryAnalytics.tsx": "",
  "src/components/Story/StoryOverview.tsx": "",
  "src/components/Story/ChapterPlanner.tsx": "",
  "src/components/Story/SceneManager.tsx": "",
  "src/components/Story/TimelineView.tsx": "",
  "src/components/Story/index.ts": "// Story Components\n",

  // Modal components
  "src/components/Modals/CharacterDetailsModal.tsx": "",
  "src/components/Modals/EditCharacterModal.tsx": "",
  "src/components/Modals/FindScenesModal.tsx": "",
  "src/components/Modals/ConfirmDeleteModal.tsx": "",
  "src/components/Modals/SettingsModal.tsx": "",
  "src/components/Modals/index.ts": "// Modal Components\n",

  // Editor components
  "src/components/Editor/EditorLayout.tsx": "",
  "src/components/Editor/Sidebar.tsx": "",
  "src/components/Editor/RichTextEditor.tsx": "",
  "src/components/Editor/QuickActions.tsx": "",
  "src/components/Editor/index.ts": "// Editor Components\n",

  // Navigation components
  "src/components/Navigation/Header.tsx": "",
  "src/components/Navigation/Navbar.tsx": "",
  "src/components/Navigation/SideMenu.tsx": "",
  "src/components/Navigation/index.ts": "// Navigation Components\n",

  // Main components index
  "src/components/index.ts": "// Main Components Export\n",

  // Pages
  "src/pages/EditorPage.tsx": "",
  "src/pages/CharactersPage.tsx": "",
  "src/pages/StoryPage.tsx": "",
  "src/pages/SettingsPage.tsx": "",
  "src/pages/index.ts": "// Pages\n",

  // Hooks
  "src/hooks/useCharacter.ts": "",
  "src/hooks/useStory.ts": "",
  "src/hooks/useModal.ts": "",
  "src/hooks/useEditor.ts": "",
  "src/hooks/useTheme.ts": "",
  "src/hooks/index.ts": "// Custom Hooks\n",

  // Context
  "src/context/CharacterContext.tsx": "",
  "src/context/StoryContext.tsx": "",
  "src/context/ThemeContext.tsx": "",
  "src/context/EditorContext.tsx": "",
  "src/context/index.ts": "// Context Providers\n",

  // Styles
  "src/styles/globals.css": "/* Global Styles */\n",
  "src/styles/designSystem.css": "/* Design System Variables */\n",
  "src/styles/variables.css": "/* CSS Variables */\n",
  "src/styles/animations.css": "/* Animation Classes */\n",
  "src/styles/responsive.css": "/* Responsive Design */\n",
  "src/styles/themes/light.css": "/* Light Theme */\n",
  "src/styles/themes/dark.css": "/* Dark Theme */\n",

  // Types
  "src/types/character.ts": "// Character Types\n",
  "src/types/story.ts": "// Story Types\n",
  "src/types/editor.ts": "// Editor Types\n",
  "src/types/ui.ts": "// UI Types\n",
  "src/types/index.ts": "// Type Exports\n",

  // Utils
  "src/utils/api.ts": "// API Utilities\n",
  "src/utils/formatting.ts": "// Formatting Utilities\n",
  "src/utils/validation.ts": "// Validation Utilities\n",
  "src/utils/storage.ts": "// Storage Utilities\n",
  "src/utils/helpers.ts": "// Helper Functions\n",
  "src/utils/constants.ts": "// Application Constants\n",

  // Root files
  "src/App.tsx": "// Main App Component\n",
  "src/App.css": "/* App Styles */\n",
  "src/main.tsx": "// App Entry Point\n",
  "src/index.css": "/* Global Styles */\n",
  "public/index.html": "<!-- HTML Entry Point -->\n",

  // Config files
  ".env.example": "# Environment Variables\n",
  ".gitignore": "node_modules/\ndist/\n.env\n.DS_Store\n",
  "eslint.config.js": "// ESLint Configuration\n",
  "tsconfig.json": "// TypeScript Configuration\n",
  "vite.config.ts": "// Vite Configuration\n",
  "README.md": "# Fiction Writing Assistant\n",
};

console.log(
  "\n🚀 Setting up Fiction Writing Assistant Frontend structure...\n",
);

// Create directories
console.log("📁 Creating directories...");
directories.forEach((dir) => {
  const fullPath = path.join(projectRoot, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});
console.log("✅ Directories created\n");

// Create files
console.log("📄 Creating files...");
let fileCount = 0;
Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(projectRoot, filepath);
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, content);
    fileCount++;
  }
});
console.log(`✅ ${fileCount} files created\n`);

// Summary
console.log("🎉 Complete! Your project structure is ready.\n");
console.log("📂 Directory structure created with:");
console.log(
  "   - 7 component folders (shared, Character, Story, Modals, Editor, Navigation)",
);
console.log("   - 31 React component files (.tsx)");
console.log("   - 5 custom hooks");
console.log("   - 4 context providers");
console.log("   - 6 utility modules");
console.log("   - 4 TypeScript type files");
console.log("   - 7 CSS style files");
console.log("   - 1 pages folder with 4 page components\n");
console.log("✨ Next steps:");
console.log("   1. npm install");
console.log("   2. Start filling in the files with your team");
console.log("   3. npm run dev\n");
