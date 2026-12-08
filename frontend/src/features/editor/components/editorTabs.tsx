import { X } from "lucide-react";
import { useEditorStore } from "../stores/editorStore";
import "../styles/editorTabs.scss";

const EditorTabs = () => {
  const files = useEditorStore((state) => state.files);
  const activeFileId = useEditorStore((state) => state.activeFileId);
  const setActiveFile = useEditorStore((state) => state.setActiveFile);
  const closeFile = useEditorStore((state) => state.closeFile);

  return (
    <div className="editor-tabs">
      {files.map((file) => (
        <div
          key={file.id}
          className={`editor-tab ${activeFileId === file.id ? "active" : ""}`}
        >
          <button
            className="editor-tab-name"
            onClick={() => setActiveFile(file.id)}
            title={file.path}
          >
            {file.name}
            {file.isDirty && <span className="dirty-indicator" />}
          </button>
          <span
            className="editor-tab-close"
            onClick={() => closeFile(file.id)}
            title={`Close ${file.name}`}
            aria-label={`Close ${file.name}`}
          >
            <X size={14} />
          </span>
        </div>
      ))}
    </div>
  );
};

export default EditorTabs;
