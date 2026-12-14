package services

import (
	"VIRIDIAN/backend/features/search/models"
	"bufio"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

type SearchService struct{}

var ignoredDirs = map[string]bool{
	".git":         true,
	"node_modules": true,
	"dist":         true,
	"build":        true,
	"vendor":       true,
	".dart_tool":   true,
	".idea":        true,
}

func (s *SearchService) SearchWorkspace(
	root string,
	options models.SearchOptions,
) (models.SearchResponse, error) {

	response := models.SearchResponse{
		Results: []models.SearchFileResult{},
	}

	query := options.Query
	if strings.TrimSpace(query) == "" {
		return response, nil
	}

	if options.MaxResults <= 0 {
		options.MaxResults = 1000
	}

	pattern := regexp.QuoteMeta(query)

	if options.UseRegex {
		pattern = query
	}

	if options.WholeWord {
		pattern = `\b(?:` + pattern + `)\b`
	}

	flags := ""
	if !options.MatchCase {
		flags = "(?i)"
	}

	re, err := regexp.Compile(flags + pattern)
	if err != nil {
		return response, err
	}

	err = filepath.WalkDir(root, func(
		path string,
		entry os.DirEntry,
		walkErr error,
	) error {

		if walkErr != nil {
			return nil
		}

		if entry.IsDir() {
			if path != root && ignoredDirs[entry.Name()] {
				return filepath.SkipDir
			}
			return nil
		}

		if !entry.Type().IsRegular() {
			return nil
		}

		if response.TotalMatches >= options.MaxResults {
			return filepath.SkipAll
		}

		file, err := os.Open(path)
		if err != nil {
			return nil
		}
		defer file.Close()

		scanner := bufio.NewScanner(file)
		scanner.Buffer(make([]byte, 64*1024), 2*1024*1024)

		matches := []models.SearchMatch{}
		lineNumber := 0

		for scanner.Scan() {
			lineNumber++
			line := scanner.Text()

			if !strings.ContainsRune(line, '\x00') {
				locations := re.FindAllStringIndex(line, -1)

				for _, location := range locations {
					if response.TotalMatches >= options.MaxResults {
						break
					}

					matches = append(matches, models.SearchMatch{
						LineNumber: lineNumber,
						LineText:   line,
						MatchStart: location[0],
						MatchEnd:   location[1],
					})

					response.TotalMatches++
				}
			}

			if response.TotalMatches >= options.MaxResults {
				break
			}
		}

		if len(matches) > 0 {
			response.Results = append(response.Results, models.SearchFileResult{
				Path:    path,
				Name:    entry.Name(),
				Matches: matches,
			})
			response.TotalFiles++
		}

		return nil
	})

	return response, err
}
