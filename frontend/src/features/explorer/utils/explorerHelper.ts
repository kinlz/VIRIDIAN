import { ExplorerItem } from "../types/editorType";

export function insertItemIntoTree(
  items: ExplorerItem[],
  parentPath: string,
  newItem: ExplorerItem,
): ExplorerItem[] {
  if (parentPath === "") {
    return sortExplorerItems([...items, newItem]);
  }

  return items.map((item) => {
    if (item.path === parentPath && item.type === "folder") {
      return {
        ...item,
        children: sortExplorerItems([...(item.children ?? []), newItem]),
      };
    }

    if (item.children) {
      return {
        ...item,
        children: insertItemIntoTree(item.children, parentPath, newItem),
      };
    }

    return item;
  });
}

function sortExplorerItems(items: ExplorerItem[]): ExplorerItem[] {
  return [...items].sort((a, b) => {
    if (a.type !== b.type) {
      return a.type === "folder" ? -1 : 1;
    }

    return a.name.localeCompare(b.name);
  });
}

export function removeItemFromTree(
  items: ExplorerItem[],
  path: string,
): ExplorerItem[] {
  return items
    .filter((item) => item.path !== path)
    .map((item) => ({
      ...item,
      children: item.children
        ? removeItemFromTree(item.children, path)
        : item.children,
    }));
}

export function settingsKey(workspacePath: string) {
  return `viridian:explorer:hidden:${workspacePath}`;
}

export function readHiddenPaths(workspacePath: string): Set<string> {
  try {
    const raw = localStorage.getItem(settingsKey(workspacePath));
    const parsed: unknown = raw ? JSON.parse(raw) : [];

    return new Set(
      Array.isArray(parsed)
        ? parsed.filter((value): value is string => typeof value === "string")
        : [],
    );
  } catch {
    return new Set<string>();
  }
}

export function persistHiddenPaths(workspacePath: string, paths: Set<string>) {
  localStorage.setItem(settingsKey(workspacePath), JSON.stringify([...paths]));
}

export function applyHidden(
  items: ExplorerItem[],
  hiddenPaths: Set<string>,
): ExplorerItem[] {
  return items.map((item) => ({
    ...item,
    hidden: hiddenPaths.has(item.path),
    children: item.children
      ? applyHidden(item.children, hiddenPaths)
      : item.children,
  }));
}

export function filterExplorerItems(
  items: ExplorerItem[],
  showHiddenItems: boolean,
): ExplorerItem[] {
  return items
    .filter((item) => showHiddenItems || !item.hidden)
    .map((item) => ({
      ...item,
      children: item.children
        ? filterExplorerItems(item.children, showHiddenItems)
        : item.children,
    }));
}

export function getParentPath(path: string): string {
  const normalized = path.replace(/[\\/]+$/, "");

  const index = Math.max(
    normalized.lastIndexOf("/"),
    normalized.lastIndexOf("\\"),
  );

  return index < 0 ? "" : normalized.substring(0, index);
}
