import { useState } from "react";
import type { MouseEvent } from "react";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  FileCode2,
  FileJson,
  FileText,
  File,
  Image,
} from "lucide-react";

import "../styles/ExplorerTreeView.scss";
import type { ExplorerItem } from "../types/editorType";

interface ExplorerTreeViewProps {
  items: ExplorerItem[];
  selectedId: string | null;
  onSelect: (item: ExplorerItem) => void;
  showHiddenItems?: boolean;
  onContextMenu?: (item: ExplorerItem, event: MouseEvent) => void;
}

interface TreeNodeProps extends Omit<ExplorerTreeViewProps, "items"> {
  item: ExplorerItem;
  depth: number;
}

export function getFileIcon(item: ExplorerItem) {
  switch (item.extension?.toLowerCase()) {
    case "tsx":
    case "ts":
    case "jsx":
    case "js":
      return <FileCode2 className="tree-file-icon code" />;
    case "json":
      return <FileJson className="tree-file-icon json" />;
    case "md":
      return <FileText className="tree-file-icon markdown" />;
    case "png":
    case "jpg":
    case "jpeg":
    case "svg":
      return <Image className="tree-file-icon image" />;
    default:
      return <File className="tree-file-icon" />;
  }
}

function TreeNode({
  item,
  depth,
  selectedId,
  onSelect,
  showHiddenItems = false,
  onContextMenu,
}: TreeNodeProps) {
  const [expanded, setExpanded] = useState(depth === 0);
  const isFolder = item.type === "folder";
  const isSelected = selectedId === item.id;
  const children = (item.children ?? []).filter(
    (child) => showHiddenItems || !child.hidden,
  );

  const handleClick = () => {
    if (isFolder) setExpanded((previous) => !previous);
    onSelect(item);
  };

  return (
    <div className={`tree-node ${item.hidden ? "hidden-item" : ""}`}>
      <button
        type="button"
        className={`tree-row ${isSelected ? "selected" : ""}`}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
        onClick={handleClick}
        onContextMenu={(event) => onContextMenu?.(item, event)}
        title={item.name}
      >
        <span className="tree-chevron">
          {isFolder &&
            (expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />)}
        </span>

        <span className="tree-icon">
          {isFolder ? (
            expanded ? (
              <FolderOpen className="tree-folder-icon open" />
            ) : (
              <Folder className="tree-folder-icon" />
            )
          ) : (
            getFileIcon(item)
          )}
        </span>

        <span className="tree-name">{item.name}</span>
      </button>

      {isFolder && expanded && item.children && (
        <div className="tree-children">
          {children.map((child) => (
            <TreeNode
              key={child.id}
              item={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              showHiddenItems={showHiddenItems}
              onContextMenu={onContextMenu}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ExplorerTreeView({
  items,
  selectedId,
  onSelect,
  showHiddenItems = false,
  onContextMenu,
}: ExplorerTreeViewProps) {
  const visibleItems = items.filter((item) => showHiddenItems || !item.hidden);

  return (
    <div className="explorer-tree">
      {visibleItems.map((item) => (
        <TreeNode
          key={item.id}
          item={item}
          depth={0}
          selectedId={selectedId}
          onSelect={onSelect}
          showHiddenItems={showHiddenItems}
          onContextMenu={onContextMenu}
        />
      ))}
    </div>
  );
}
