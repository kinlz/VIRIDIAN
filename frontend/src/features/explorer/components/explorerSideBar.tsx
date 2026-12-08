import { useEffect, useMemo, useState } from "react";
import {
  FilePlus2,
  FolderPlus,
  RefreshCw,
  Eye,
  EyeOff,
  RotateCcw,
  Check,
  X,
  ListTree,
  LayoutGrid,
} from "lucide-react";
import type { FormEvent, MouseEvent } from "react";
import type { ExplorerItem } from "../types/editorType";
import { useExplorerStore } from "../stores/explorerStore";
import { filterExplorerItems } from "../utils/explorerHelper";
import { useExplorer } from "../hooks/useExplorer";
import { useFileActions } from "../../../shared/hooks/useFileActions";
import ExplorerTreeView from "./explorerTreeView";
import ExplorerTileView from "./explorerTileView";
import "../styles/explorerSideBar.scss";
import { useEditorStore } from "../../editor/stores/editorStore";
type CreateKind = "file" | "folder";
type ExplorerView = "tree" | "tile";

function findFolder(
  items: ExplorerItem[],
  path: string,
): ExplorerItem | undefined {
  for (const item of items) {
    if (item.path === path && item.type === "folder") return item;

    if (item.children) {
      const found = findFolder(item.children, path);
      if (found) return found;
    }
  }
  return undefined;
}

const ExplorerSideBar = () => {
  const { workspacePath } = useFileActions();
  const openFile = useEditorStore((s) => s.openFile);

  useExplorer(workspacePath);

  const items = useExplorerStore((s) => s.items);
  const loading = useExplorerStore((s) => s.loading);
  const error = useExplorerStore((s) => s.error);
  const showHiddenItems = useExplorerStore((s) => s.showHiddenItems);
  const refresh = useExplorerStore((s) => s.refresh);
  const createEntry = useExplorerStore((s) => s.createEntry);
  const setShowHiddenItems = useExplorerStore((s) => s.setShowHiddenItems);
  const restoreAllHiddenItems = useExplorerStore(
    (s) => s.restoreAllHiddenItems,
  );

  const [view, setView] = useState<ExplorerView>("tree");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentFolderPath, setCurrentFolderPath] = useState("");
  const [createKind, setCreateKind] = useState<CreateKind | null>(null);
  const [newEntryName, setNewEntryName] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    setCurrentFolderPath(workspacePath ?? "");
    setSelectedId(null);
  }, [workspacePath]);

  const visibleItems = useMemo(
    () => filterExplorerItems(items, showHiddenItems),
    [items, showHiddenItems],
  );

  const currentFolder = useMemo(
    () => findFolder(visibleItems, currentFolderPath),
    [visibleItems, currentFolderPath],
  );

  const currentItems =
    currentFolder?.children ??
    (currentFolderPath === workspacePath ? visibleItems : []);

  const workspaceName = useMemo(
    () =>
      workspacePath
        ?.replace(/[\\/]+$/, "")
        .split(/[\\/]/)
        .pop() || "Workspace",
    [workspacePath],
  );

  const currentFolderName = useMemo(
    () =>
      currentFolderPath
        .replace(/[\\/]+$/, "")
        .split(/[\\/]/)
        .pop() || workspaceName,
    [currentFolderPath, workspaceName],
  );

  const canGoBack = !!workspacePath && currentFolderPath !== workspacePath;

  const handleSelect = (item: ExplorerItem) => {
    setSelectedId(item.id);

    if (item.type === "file") {
      openFile(item);
    }
  };

  const handleOpenFolder = (item: ExplorerItem) => {
    setCurrentFolderPath(item.path);
  };

  const handleBack = () => {
    if (!canGoBack) return;
    const separator = currentFolderPath.includes("\\") ? "\\" : "/";
    const parent = currentFolderPath.replace(/[\\/]+$/, "");
    const index = parent.lastIndexOf(separator);
    setCurrentFolderPath(
      index < 0 || parent.substring(0, index).length < workspacePath!.length
        ? workspacePath!
        : parent.substring(0, index),
    );
  };

  const startCreate = (kind: CreateKind) => {
    if (!workspacePath || creating) return;
    setCreateKind(kind);
    setNewEntryName("");
    setCreateError(null);
  };

  const cancelCreate = () => {
    setCreateKind(null);
    setNewEntryName("");
    setCreateError(null);
  };

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newEntryName.trim();
    if (!name || !workspacePath || !createKind || creating) return;
    if (/[<>:"|?*]/.test(name)) {
      setCreateError("Invalid file or folder name.");
      return;
    }
    const parentPath = view === "tile" ? currentFolderPath : workspacePath;
    setCreating(true);
    setCreateError(null);
    try {
      const path = await createEntry(parentPath, name, createKind);
      if (createKind === "file") {
        setSelectedId(path);
      } else if (view === "tile") {
        setCurrentFolderPath(parentPath);
      }
      cancelCreate();
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : "Unable to create entry.",
      );
    } finally {
      setCreating(false);
      refresh();
    }
  };

  const handleContextMenu = (item: ExplorerItem, event: MouseEvent) => {
    // onContextMenu?.(item, event);
  };

  return (
    <aside className="explorer-sidebar">
      <div className="explorer-header">
        <h2>EXPLORER</h2>

        <div className="explorer-actions">
          <button
            type="button"
            onClick={() => setShowHiddenItems(!showHiddenItems)}
          >
            {showHiddenItems ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>

          <button
            type="button"
            title="New File"
            disabled={!workspacePath}
            onClick={() => startCreate("file")}
          >
            <FilePlus2 />
          </button>

          <button
            type="button"
            title="New Folder"
            disabled={!workspacePath}
            onClick={() => startCreate("folder")}
          >
            <FolderPlus />
          </button>
          <button
            type="button"
            title="Restore hidden files"
            onClick={restoreAllHiddenItems}
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            title="Refresh"
            disabled={!workspacePath || loading}
            onClick={() => void refresh()}
          >
            <RefreshCw className={loading ? "is-spinning" : ""} />
          </button>
        </div>
      </div>

      <div className="explorer-view-switch">
        <button
          type="button"
          className={view === "tree" ? "active" : ""}
          onClick={() => setView("tree")}
        >
          <ListTree size={15} />
          <span>Tree View</span>
        </button>

        <button
          type="button"
          className={view === "tile" ? "active" : ""}
          onClick={() => setView("tile")}
        >
          <LayoutGrid size={15} />
          <span>Tile View</span>
        </button>
      </div>
      {createKind && (
        <form className="explorer-create-form" onSubmit={handleCreate}>
          <div className="explorer-create-input">
            <input
              autoFocus
              value={newEntryName}
              placeholder={
                createKind === "file" ? "File name..." : "Folder name..."
              }
              disabled={creating}
              onChange={(e) => setNewEntryName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") cancelCreate();
              }}
            />
            <button type="submit" disabled={!newEntryName.trim() || creating}>
              <Check size={14} />
            </button>
            <button type="button" disabled={creating} onClick={cancelCreate}>
              <X size={14} />
            </button>
          </div>
          {createError && (
            <div className="explorer-create-error">{createError}</div>
          )}
        </form>
      )}
      {error && (
        <div className="explorer-error">
          {error}
          <button type="button" onClick={() => void refresh()}>
            Retry
          </button>
        </div>
      )}
      <div className="explorer-content">
        {!workspacePath ? (
          <div className="explorer-empty">Open a folder to get started.</div>
        ) : loading && items.length === 0 ? (
          <div className="explorer-loading">Loading workspace...</div>
        ) : view === "tree" ? (
          <ExplorerTreeView
            items={items}
            selectedId={selectedId}
            onSelect={handleSelect}
            showHiddenItems={showHiddenItems}
            onContextMenu={handleContextMenu}
          />
        ) : (
          <ExplorerTileView
            items={currentItems}
            selectedId={selectedId}
            onSelect={handleSelect}
            onOpenFolder={handleOpenFolder}
            currentFolderName={currentFolderName}
            canGoBack={canGoBack}
            onBack={handleBack}
            showHiddenItems={showHiddenItems}
            onContextMenu={handleContextMenu}
          />
        )}
      </div>
      <div className="explorer-status">
        <span>{workspaceName}</span>
        <strong>
          {items.length} root items
          {loading ? " · Syncing..." : ""}
        </strong>
      </div>
    </aside>
  );
};

export default ExplorerSideBar;
