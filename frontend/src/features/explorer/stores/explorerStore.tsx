import { create } from "zustand";
import { explorerService } from "../services/explorer.service";
import type { ExplorerState } from "../types/editorType";
import {
  applyHidden,
  filterExplorerItems,
  getParentPath,
  insertItemIntoTree,
  persistHiddenPaths,
  readHiddenPaths,
} from "../utils/explorerHelper";

export const useExplorerStore = create<ExplorerState>((set, get) => ({
  workspacePath: null,
  items: [],
  hiddenPaths: new Set<string>(),
  showHiddenItems: false,
  loading: false,
  error: null,

  setWorkspacePath: (path) => {
    if (get().workspacePath === path) return;
    set({
      workspacePath: path,
      items: [],
      hiddenPaths: path ? readHiddenPaths(path) : new Set<string>(),
      error: null,
      loading: false,
    });
  },

  refresh: async (silent = false) => {
    const workspacePath = get().workspacePath;
    if (!workspacePath) {
      set({ items: [], loading: false });
      return;
    }
    if (!silent) {
      set({ loading: true });
    }
    set({ error: null });
    try {
      const directoryItems = await explorerService.readDirectory(workspacePath);
      if (get().workspacePath !== workspacePath) return;
      const currentHidden = readHiddenPaths(workspacePath);
      const next = applyHidden(directoryItems, currentHidden);
      set((state) => ({
        hiddenPaths: currentHidden,
        items:
          JSON.stringify(state.items) === JSON.stringify(next)
            ? state.items
            : next,
      }));
    } catch (err) {
      if (get().workspacePath !== workspacePath) return;
      set({
        error:
          err instanceof Error
            ? err.message
            : "Unable to read workspace directory.",
      });
    } finally {
      if (get().workspacePath === workspacePath) {
        set({ loading: false });
      }
    }
  },

  createEntry: async (parentPath, name, kind) => {
    const workspacePath = get().workspacePath;
    if (!workspacePath) {
      throw new Error("No workspace is currently open.");
    }
    const separator = parentPath.includes("\\") ? "\\" : "/";
    const path = `${parentPath}${separator}${name}`;
    const nested = /[\\/]/.test(name);
    if (!nested) {
      set((state) => ({
        items: insertItemIntoTree(state.items, parentPath, {
          id: path,
          path,
          name,
          type: kind,
          children: kind === "folder" ? [] : undefined,
        }),
      }));
    }

    try {
      if (kind === "file") {
        await explorerService.createFile(path);
      } else {
        await explorerService.createFolder(path);
      }
      if (nested) {
        await get().refresh(true);
      }

      return path;
    } catch (err) {
      await get().refresh(true);
      throw err;
    }
  },

  addItem: (item) => {
    set((state) => ({
      items: insertItemIntoTree(state.items, getParentPath(item.path), item),
    }));
  },

  setShowHiddenItems: (show) => {
    set({ showHiddenItems: show });
  },

  setItemHidden: (item, hidden) => {
    const { workspacePath, hiddenPaths } = get();
    if (!workspacePath) return;
    const next = new Set(hiddenPaths);
    if (hidden) {
      next.add(item.path);
    } else {
      next.delete(item.path);
    }
    set({
      hiddenPaths: next,
      items: applyHidden(get().items, next),
    });
    persistHiddenPaths(workspacePath, next);
  },

  toggleItemHidden: (item) => {
    get().setItemHidden(item, !item.hidden);
  },

  restoreAllHiddenItems: () => {
    const workspacePath = get().workspacePath;
    if (!workspacePath) return;
    const empty = new Set<string>();
    set({
      hiddenPaths: empty,
      items: applyHidden(get().items, empty),
    });
    persistHiddenPaths(workspacePath, empty);
  },
  getVisibleItems: () => {
    const { items, showHiddenItems } = get();
    return filterExplorerItems(items, showHiddenItems);
  },
}));
