export interface CreateFileInputProps {
  parentPath: string;
  onCreate: (path: string) => Promise<void>;
  onCancel: () => void;
}

export type CreateMode = {
  parentPath: string;
  depth: number;
  kind: "file" | "folder";
};

export interface ExplorerItem {
  id: string;
  name: string;
  path: string;
  type: "folder" | "file";
  children?: ExplorerItem[];
  extension?: string;
  size?: string;
  hidden?: boolean;
}

export interface WorkspaceExplorerSettings {
  workspacePath: string;
  hiddenItems: string[];
}

export type ExplorerViewMode = "tree" | "tile";

export interface ItemContextMenu {
  item: ExplorerItem;
  x: number;
  y: number;
}

export interface ExplorerState {
  workspacePath: string | null;

  items: ExplorerItem[];
  hiddenPaths: Set<string>;

  showHiddenItems: boolean;

  loading: boolean;
  error: string | null;

  setWorkspacePath: (path: string | null) => void;
  refresh: (silent?: boolean) => Promise<void>;

  createEntry: (
    parentPath: string,
    name: string,
    kind: "file" | "folder",
  ) => Promise<string>;

  addItem: (item: ExplorerItem) => void;
  setShowHiddenItems: (show: boolean) => void;
  setItemHidden: (item: ExplorerItem, hidden: boolean) => void;
  toggleItemHidden: (item: ExplorerItem) => void;
  restoreAllHiddenItems: () => void;
  getVisibleItems: () => ExplorerItem[];
}
