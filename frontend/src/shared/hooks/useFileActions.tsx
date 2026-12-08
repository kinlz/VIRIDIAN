import { createContext, useContext, useState, ReactNode } from "react";
import { fileService } from "../api/filesApi";

interface FileActionsContextValue {
  workspacePath: string | null;
  openFolder: () => Promise<void>;
}

const FileActionsContext = createContext<FileActionsContextValue | null>(null);

export function FileActionsProvider({ children }: { children: ReactNode }) {
  const [workspacePath, setWorkspacePath] = useState<string | null>(null);

  const openFolder = async () => {
    try {
      const path = await fileService.openFolder();
      if (!path) return;
      setWorkspacePath(path);
    } catch (error) {
      console.error("Failed to open folder:", error);
    }
  };

  return (
    <FileActionsContext.Provider value={{ workspacePath, openFolder }}>
      {children}
    </FileActionsContext.Provider>
  );
}

export function useFileActions() {
  const ctx = useContext(FileActionsContext);
  if (!ctx) {
    throw new Error("useFileActions must be used within a FileActionsProvider");
  }
  return ctx;
}
