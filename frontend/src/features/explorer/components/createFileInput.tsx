import { useState } from "react";
import { CreateFileInputProps } from "../types/editorType";

export default function CreateFileInput({
  parentPath,
  onCreate,
  onCancel,
}: CreateFileInputProps) {
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    const name = fileName.trim();

    if (!name || loading) return;

    // Prevent directory traversal and nested paths.
    if (
      name.includes("/") ||
      name.includes("\\") ||
      name === "." ||
      name === ".."
    ) {
      alert("Invalid filename");
      return;
    }

    const path = `${parentPath}/${name}`;

    try {
      setLoading(true);
      await onCreate(path);
    } catch (error) {
      console.error("Failed to create file:", error);
      alert("Unable to create file. Check whether it already exists.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-file-input">
      <span>📄</span>

      <input
        autoFocus
        value={fileName}
        disabled={loading}
        placeholder="filename.ext"
        onChange={(e) => setFileName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleCreate();
          if (e.key === "Escape") onCancel();
        }}
      />

      <button disabled={loading} onClick={handleCreate}>
        ✓
      </button>

      <button disabled={loading} onClick={onCancel}>
        ✕
      </button>
    </div>
  );
}
