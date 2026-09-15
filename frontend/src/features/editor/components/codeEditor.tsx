import Editor from "@monaco-editor/react";
import { useEditorStore } from "../stores/editorStore";

export function CodeEditor() {
  const files = useEditorStore((state) => state.files);
  const activeFileId = useEditorStore((state) => state.activeFileId);
  const updateContent = useEditorStore((state) => state.updateContent);

  const activeFile = files.find((file) => file.id === activeFileId);

  if (!activeFile) {
    return <div>No file opened</div>;
  }

  return (
    <Editor
      height="100%"
      theme="vs-dark"
      language={activeFile.language}
      value={activeFile.content}
      onChange={(value: string | undefined) => {
        updateContent(activeFile.id, value ?? "");
      }}
      options={{
        automaticLayout: true,
        minimap: {
          enabled: true,
        },
        fontSize: 14,
        smoothScrolling: true,
        tabSize: 2,
      }}
    />
  );
}
