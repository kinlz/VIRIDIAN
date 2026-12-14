export interface SearchOptions {
  query: string;
  matchCase: boolean;
  wholeWord: boolean;
  useRegex: boolean;
  maxResults: number;
}

export interface SearchMatch {
  lineNumber: number;
  lineText: string;
  matchStart: number;
  matchEnd: number;
}

export interface SearchFileResult {
  path: string;
  name: string;
  matches: SearchMatch[];
}

export interface SearchResponse {
  results: SearchFileResult[];
  totalMatches: number;
  totalFiles: number;
}
