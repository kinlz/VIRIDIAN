import {
  Search,
  CaseSensitive,
  WholeWord,
  Regex,
  FileCode,
  Loader2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { useCallback, useEffect, useState } from "react";

import { useFileActions } from "../../../shared/hooks/useFileActions";

import "../style/search.scss";
import { searchService } from "../services/searchService";
import { SearchFileResult, SearchResponse } from "../types/searchType";

interface GlobalSearchProps {
  onOpenFile: (path: string, lineNumber: number, column: number) => void;
}

export default function SearchSideBar({ onOpenFile }: GlobalSearchProps) {
  const { workspacePath } = useFileActions();

  //todo change this to use zustand store instead of local state so that the search results persist when switching between files
  const [query, setQuery] = useState("");
  const [matchCase, setMatchCase] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const runSearch = useCallback(async () => {
    if (!workspacePath || !query.trim()) {
      setResponse(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await searchService.search(workspacePath, {
        query,
        matchCase,
        wholeWord,
        useRegex,
        maxResults: 1000,
      });

      setResponse(result);

      setExpanded(new Set(result.results.map((file) => file.path)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed.");
    } finally {
      setLoading(false);
    }
  }, [workspacePath, query, matchCase, wholeWord, useRegex]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void runSearch();
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [runSearch]);

  const toggleFile = (path: string) => {
    setExpanded((previous) => {
      const next = new Set(previous);

      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }

      return next;
    });
  };

  return (
    <aside className="global-search">
      <header className="global-search-header">
        <span>SEARCH</span>
      </header>

      <div className="global-search-input-wrapper">
        <Search size={15} />

        <input
          autoFocus
          value={query}
          placeholder="Search in workspace"
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              void runSearch();
            }
          }}
        />
      </div>

      <div className="global-search-options">
        <button
          className={matchCase ? "active" : ""}
          title="Match Case"
          onClick={() => setMatchCase((value) => !value)}
        >
          <CaseSensitive size={15} />
        </button>

        <button
          className={wholeWord ? "active" : ""}
          title="Match Whole Word"
          onClick={() => setWholeWord((value) => !value)}
        >
          <WholeWord size={15} />
        </button>

        <button
          className={useRegex ? "active" : ""}
          title="Use Regular Expression"
          onClick={() => setUseRegex((value) => !value)}
        >
          <Regex size={15} />
        </button>
      </div>

      <div className="global-search-summary">
        {!workspacePath
          ? "Open a workspace to search."
          : loading
            ? "Searching workspace..."
            : response
              ? `${response.totalMatches} results in ${response.totalFiles} files`
              : "Type to search across your workspace."}
      </div>

      {loading && <Loader2 className="search-spinner" size={16} />}

      {error && <div className="global-search-error">{error}</div>}

      <div className="global-search-results">
        {response?.results.map((file: SearchFileResult) => {
          const isExpanded = expanded.has(file.path);

          return (
            <div className="search-file" key={file.path}>
              <button
                className="search-file-header"
                onClick={() => toggleFile(file.path)}
              >
                {isExpanded ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}

                <FileCode size={15} />

                <span>{file.name}</span>

                <span className="search-match-count">
                  {file.matches.length}
                </span>
              </button>

              {isExpanded && (
                <div className="search-file-matches">
                  {file.matches.map((match, index) => (
                    <button
                      className="search-match"
                      key={`${file.path}-${match.lineNumber}-${index}`}
                      title={file.path}
                      onClick={() =>
                        onOpenFile(
                          file.path,
                          match.lineNumber,
                          match.matchStart + 1,
                        )
                      }
                    >
                      <span className="search-line-number">
                        {match.lineNumber}
                      </span>

                      <span className="search-line-content">
                        {match.lineText.trimStart()}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {response && response.results.length === 0 && !loading && (
          <div className="search-empty">No results found.</div>
        )}
      </div>
    </aside>
  );
}
