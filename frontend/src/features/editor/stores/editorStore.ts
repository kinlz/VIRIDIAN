import { create } from "zustand";
import { EditorFile } from "../types/editorType";

interface EditorState {
  files: EditorFile[];
  activeFileId: string | null;

  openFile: (file: EditorFile) => void;
  closeFile: (fileId: string) => void;
  updateContent: (fileId: string, content: string) => void;
  setActiveFile: (fileId: string) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  files: [],
  activeFileId: null,

  openFile: (file) =>
    set((state) => {
      const exists = state.files.some((item) => item.id === file.id);

      return {
        files: exists ? state.files : [...state.files, file],
        activeFileId: file.id,
      };
    }),

  closeFile: (fileId) =>
    set((state) => {
      const remaining = state.files.filter((file) => file.id !== fileId);

      return {
        files: remaining,
        activeFileId:
          state.activeFileId === fileId
            ? (remaining.at(-1)?.id ?? null)
            : state.activeFileId,
      };
    }),

  updateContent: (fileId, content) =>
    set((state) => ({
      files: state.files.map((file) =>
        file.id === fileId ? { ...file, content, isDirty: true } : file,
      ),
    })),

  setActiveFile: (fileId) =>
    set({
      activeFileId: fileId,
    }),
}));
