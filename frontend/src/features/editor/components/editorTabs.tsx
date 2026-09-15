import { useEditorStore } from "../stores/editorStore";

const EditorTabs = () => {
  const { files, activeFileId, setActiveFile } = useEditorStore();

  return (
    <div className="editor-tabs">
      {files.map((file) => (
        <button
          key={file.id}
          className={activeFileId === file.id ? "active" : ""}
          onClick={() => setActiveFile(file.id)}
        >
          {file.name}
        </button>
      ))}
    </div>
  );
};

export default EditorTabs;
