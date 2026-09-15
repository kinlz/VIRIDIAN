export interface EditorFile {
  id: string;
  path: string;
  name: string;
  language: string;
  content: string;
  isDirty: boolean;
  cursorPosition?: {
    lineNumber: number;
    column: number;
  };
}