import type { MouseEvent } from "react";
import {
  ArrowLeft,
  Folder,
  FileCode2,
  FileJson,
  FileText,
  File,
  Image,
} from "lucide-react";

import "../styles/explorerTileView.scss";
import type { ExplorerItem } from "../types/editorType";

interface ExplorerTileViewProps {
  items: ExplorerItem[];
  selectedId: string | null;
  onSelect: (item: ExplorerItem) => void;
  onOpenFolder: (item: ExplorerItem) => void;
  currentFolderName?: string;
  canGoBack?: boolean;
  onBack?: () => void;
  showHiddenItems?: boolean;
  onContextMenu?: (item: ExplorerItem, event: MouseEvent) => void;
}

function getTileIcon(item: ExplorerItem) {
  if (item.type === "folder") return <Folder className="tile-icon folder" />;

  switch (item.extension?.toLowerCase()) {
    case "tsx":
    case "ts":
    case "jsx":
    case "js":
      return <FileCode2 className="tile-icon code" />;
    case "json":
      return <FileJson className="tile-icon json" />;
    case "md":
      return <FileText className="tile-icon markdown" />;
    case "png":
    case "jpg":
    case "jpeg":
    case "svg":
      return <Image className="tile-icon image" />;
    default:
      return <File className="tile-icon" />;
  }
}

export default function ExplorerTileView({
  items,
  selectedId,
  onSelect,
  onOpenFolder,
  currentFolderName = "Project",
  canGoBack = false,
  onBack,
  showHiddenItems = false,
  onContextMenu,
}: ExplorerTileViewProps) {
  const visibleItems = items.filter(
    (item) => showHiddenItems || !item.hidden,
  );

  return (
    <div className="explorer-tiles">
      <div className="tile-toolbar">
        {canGoBack && (
          <button
            type="button"
            className="tile-back"
            onClick={onBack}
            aria-label="Go back"
          >
            <ArrowLeft size={15} />
          </button>
        )}

        <span className="tile-location">{currentFolderName}</span>
        <span className="tile-count">{visibleItems.length} items</span>
      </div>

      <div className="tile-grid">
        {visibleItems.map((item) => {
          const isFolder = item.type === "folder";
          const isSelected = selectedId === item.id;

          return (
            <button
              type="button"
              key={item.id}
              className={`tile-card ${isSelected ? "selected" : ""} ${item.hidden ? "hidden-item" : ""}`}
              onClick={() => {
                onSelect(item);
                if (isFolder) onOpenFolder(item);
              }}
              onContextMenu={(event) => onContextMenu?.(item, event)}
              title={item.name}
            >
              <div className="tile-preview">
                {getTileIcon(item)}
                {isFolder && item.children && (
                  <span className="tile-badge">{item.children.length}</span>
                )}
              </div>

              <span className="tile-name">{item.name}</span>
              <span className="tile-meta">
                {isFolder
                  ? `${item.children?.length ?? 0} items`
                  : (item.size ?? item.extension ?? "File")}
              </span>
            </button>
          );
        })}

        {visibleItems.length === 0 && (
          <div className="tile-empty">
            {showHiddenItems ? "This folder is empty" : "No visible items"}
          </div>
        )}
      </div>
    </div>
  );
}
