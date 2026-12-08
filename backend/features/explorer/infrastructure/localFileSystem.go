package filesystem

import (
	"VIRIDIAN/backend/features/explorer/models"
	"io/fs"
	"os"
	"path/filepath"
	"sort"
)

type FileSystem interface {
	ReadDirectory(path string) ([]models.FileNode, error)
	ReadFile(path string) ([]byte, error)
	WriteFile(path string, content []byte) error
	CreateFile(path string) error
	CreateFolder(path string) error
	Exists(path string) (bool, error)
	Stat(path string) (fs.FileInfo, error)
}

type LocalFileSystem struct{}

func NewLocalFileSystem() *LocalFileSystem {
	return &LocalFileSystem{}
}

func (fs *LocalFileSystem) ReadDirectory(
	path string,
) ([]models.FileNode, error) {
	entries, err := os.ReadDir(path)
	if err != nil {
		return nil, err
	}
	nodes := make([]models.FileNode, 0, len(entries))

	for _, entry := range entries {
		fullPath := filepath.Join(path, entry.Name())
		node := models.FileNode{
			ID:    fullPath,
			Name:  entry.Name(),
			Path:  fullPath,
			IsDir: entry.IsDir(),
		}
		if !entry.IsDir() {
			node.Extension = filepath.Ext(entry.Name())
		}
		nodes = append(nodes, node)
	}

	// Sort directories first, then alphabetically.
	sort.Slice(nodes, func(i, j int) bool {
		if nodes[i].IsDir != nodes[j].IsDir {
			return nodes[i].IsDir
		}
		return nodes[i].Name < nodes[j].Name
	})
	return nodes, nil
}

func (fs *LocalFileSystem) ReadFile(path string) ([]byte, error) {
	return os.ReadFile(path)
}

func (fs *LocalFileSystem) WriteFile(
	path string,
	content []byte,
) error {
	return os.WriteFile(path, content, 0644)
}

func (fs *LocalFileSystem) CreateFile(path string) error {
	file, err := os.Create(path)
	if err != nil {
		return err
	}
	return file.Close()
}

func (fs *LocalFileSystem) CreateFolder(path string) error {
	return os.MkdirAll(path, 0755)
}

func (fs *LocalFileSystem) Exists(path string) (bool, error) {
	_, err := os.Stat(path)
	if err == nil {
		return true, nil
	}
	if os.IsNotExist(err) {
		return false, nil
	}
	return false, err
}

func (fs *LocalFileSystem) Stat(path string) (fs.FileInfo, error) {
	return os.Stat(path)
}
