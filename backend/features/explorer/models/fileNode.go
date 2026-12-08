package models

type FileNode struct {
	ID        string     `json:"id"`
	Name      string     `json:"name"`
	Path      string     `json:"path"`
	IsDir     bool       `json:"isDir"`
	Children  []FileNode `json:"children,omitempty"`
	Extension string     `json:"extension,omitempty"`
}
