import { ExplorerItem } from "../../explorer/types/editorType";

export interface EditorFile {
  id: string;
  path: string;
  name: string;
  language: string;
  content: string;
  isDirty: boolean;
  cursorPosition?: {
    lineNumber: number;
    column: number;
  };
}

export interface EditorState {
  files: EditorFile[];
  activeFileId: string | null;
  loadingFiles: string[];
  openFile: (file: ExplorerItem) => Promise<void>;
  closeFile: (fileId: string) => void;
  updateContent: (fileId: string, content: string) => void;
  setActiveFile: (fileId: string) => void;
  saveFile: (fileId: string) => Promise<void>;
}
