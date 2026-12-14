import {
  ReadDirectory,
  ReadFile,
  CreateFile,
  CreateFolder,
} from "../../../../wailsjs/go/main/App";
import type { ExplorerItem } from "../types/editorType";

interface BackendFileNode {
  name: string;
  path: string;
  isDir: boolean;
  children?: BackendFileNode[];
}

function mapFileNode(node: BackendFileNode): ExplorerItem {
  return {
    id: node.path,
    name: node.name,
    path: node.path,
    type: node.isDir ? "folder" : "file",
    children: node.isDir ? (node.children ?? []).map(mapFileNode) : undefined,
  };
}

export const explorerService = {
  async readDirectory(path: string): Promise<ExplorerItem[]> {
    const nodes = (await ReadDirectory(path)) as BackendFileNode[];

    return nodes.map(mapFileNode);
  },

  async readFile(path: string): Promise<string> {
    return ReadFile(path);
  },
  async createFile(path: string): Promise<void> {
    return CreateFile(path);
  },
  async createFolder(path: string): Promise<void> {
    return CreateFolder(path);
  },
};
