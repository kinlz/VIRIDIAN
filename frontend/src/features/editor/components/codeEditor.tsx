import Editor from "@monaco-editor/react";
import { useEditorStore } from "../stores/editorStore";
import { useEffect } from "react";

export function CodeEditor() {
  const files = useEditorStore((state) => state.files);
  const activeFileId = useEditorStore((state) => state.activeFileId);
  const loadingFiles = useEditorStore((state) => state.loadingFiles);
  const updateContent = useEditorStore((state) => state.updateContent);

  const activeFile = files.find((file) => file.id === activeFileId);
  const isLoading = activeFileId ? loadingFiles.includes(activeFileId) : false;

  const saveFile = useEditorStore((state) => state.saveFile);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "s") {
        event.preventDefault();

        if (activeFileId) {
          saveFile(activeFileId).catch(() => {
            // Save error is handled by the store.
          });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeFileId, saveFile]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        Loading file...
      </div>
    );
  }

  if (!activeFile) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-gray-400">No file opened</p>
          <p className="mt-1 text-xs text-gray-500">
            Select a file from Explorer to start coding
          </p>
        </div>
      </div>
    );
  }

  return (
    <Editor
      height="100%"
      width="100%"
      theme="vs-dark"
      language={activeFile.language}
      value={activeFile.content}
      onChange={(value) => {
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
        wordWrap: "off",
        scrollBeyondLastLine: false,
        padding: {
          top: 12,
        },
        renderWhitespace: "selection",
        bracketPairColorization: {
          enabled: true,
        },
      }}
    />
  );
}
