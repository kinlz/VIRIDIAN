import { useEffect } from "react";
import { useEditorStore } from "../features/editor/stores/editorStore";
import { CodeEditor } from "../features/editor/components/codeEditor";
import EditorTabs from "../features/editor/components/editorTabs";

export function WorkSpacePage() {
  const openFile = useEditorStore((state) => state.openFile);

  useEffect(() => {
    openFile({
      id: "demo-main",
      path: "main.go",
      name: "main.go",
      language: "go",
      content: `package main

import "fmt"

func main() {
    fmt.Println("Hello, WaterIDE")
}
`,
      isDirty: false,
    });
  }, [openFile]);

  return (
    <div style={{ height: "100vh" }}>
      <EditorTabs />
      <CodeEditor />
    </div>
  );
}
