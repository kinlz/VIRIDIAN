import { create } from "zustand";
import { EditorFile, EditorState } from "../types/editorType";
import { fileService } from "../../../shared/api/filesApi";
import { getLanguage } from "../utils/getLanguage";

export const useEditorStore = create<EditorState>((set, get) => ({
  files: [],
  activeFileId: null,
  loadingFiles: [],

  openFile: async (file) => {
    const existing = get().files.find((item) => item.id === file.id);
    if (existing) {
      set({ activeFileId: file.id });
      return;
    }
    if (get().loadingFiles.includes(file.id)) {
      set({ activeFileId: file.id });
      return;
    }
    set((state) => ({
      activeFileId: file.id,
      loadingFiles: [...state.loadingFiles, file.id],
    }));
    try {
      const content = await fileService.readFile(file.path);
      if (content === null) {
        throw new Error(`Unable to read file: ${file.path}`);
      }
      const editorFile: EditorFile = {
        ...file,
        content,
        language: getLanguage(file.name),
        isDirty: false,
      };
      set((state) => ({
        files: [...state.files, editorFile],
      }));
    } catch (error) {
      console.error("Failed to open file:", error);
      set((state) => ({
        activeFileId:
          state.activeFileId === file.id ? null : state.activeFileId,
      }));
    } finally {
      set((state) => ({
        loadingFiles: state.loadingFiles.filter((id) => id !== file.id),
      }));
    }
  },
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
  setActiveFile: (fileId) => set({ activeFileId: fileId }),
  saveFile: async (fileId) => {
    const file = get().files.find((item) => item.id === fileId);
    if (!file || !file.isDirty) return;
    const contentToSave = file.content;
    try {
      await fileService.saveFile(file.path, contentToSave);
      set((state) => ({
        files: state.files.map((item) =>
          item.id === fileId
            ? {
                ...item,
                isDirty: item.content !== contentToSave,
              }
            : item,
        ),
      }));
      console.log(`Saved: ${file.name}`);
    } catch (error) {
      console.error(`Failed to save ${file.name}:`, error);
      throw error;
    }
  },
}));
