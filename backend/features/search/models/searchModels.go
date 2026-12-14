package models

type SearchOptions struct {
	Query      string `json:"query"`
	MatchCase  bool   `json:"matchCase"`
	WholeWord  bool   `json:"wholeWord"`
	UseRegex   bool   `json:"useRegex"`
	MaxResults int    `json:"maxResults"`
}

type SearchMatch struct {
	LineNumber int    `json:"lineNumber"`
	LineText   string `json:"lineText"`
	MatchStart int    `json:"matchStart"`
	MatchEnd   int    `json:"matchEnd"`
}

type SearchFileResult struct {
	Path    string        `json:"path"`
	Name    string        `json:"name"`
	Matches []SearchMatch `json:"matches"`
}

type SearchResponse struct {
	Results      []SearchFileResult `json:"results"`
	TotalMatches int                `json:"totalMatches"`
	TotalFiles   int                `json:"totalFiles"`
}
