import { CharacterProvider } from "@/context";
import { StoryProvider } from "@/context";
import { EditorPage } from "@/pages";

function App() {
  return (
    <CharacterProvider>
      <StoryProvider>
        <EditorPage />
      </StoryProvider>
    </CharacterProvider>
  );
}

export default App;
