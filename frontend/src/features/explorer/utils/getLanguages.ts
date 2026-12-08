import { ExplorerItem } from "../types/editorType";

export function getLanguage(item: ExplorerItem): string {
  const extension = item.extension?.toLowerCase();
  if (!extension) return "plaintext";

  const languageMap: Record<string, string> = {
    ts: "typescript",
    tsx: "typescript",
    js: "javascript",
    jsx: "javascript",
    json: "json",
    md: "markdown",
    html: "html",
    css: "css",
    scss: "scss",
    go: "go",
    py: "python",
    java: "java",
    kt: "kotlin",
    dart: "dart",
    rs: "rust",
    c: "c",
    cpp: "cpp",
    h: "cpp",
    sql: "sql",
    yaml: "yaml",
    yml: "yaml",
    xml: "xml",
  };

  return languageMap[extension] ?? extension;
}
