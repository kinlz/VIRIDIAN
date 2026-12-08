package services

import (
	filesystem "VIRIDIAN/backend/features/explorer/infrastructure"
	"VIRIDIAN/backend/features/explorer/models"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

type FileService struct {
	fs filesystem.FileSystem
}

func NewFileService(fs filesystem.FileSystem) *FileService {
	return &FileService{
		fs: fs,
	}
}

// ReadDirectory validates the workspace path and returns
// the complete recursive directory tree.
func (s *FileService) ReadDirectory(
	path string,
) ([]models.FileNode, error) {
	path = strings.TrimSpace(path)

	if path == "" {
		return nil, errors.New("directory path is empty")
	}

	info, err := s.fs.Stat(path)
	if err != nil {
		return nil, err
	}

	if !info.IsDir() {
		return nil, errors.New("path is not a directory")
	}

	return s.readDirectoryTree(path)
}

var skipRecursion = map[string]bool{"node_modules": true, ".git": true}

func (s *FileService) readDirectoryTree(path string) ([]models.FileNode, error) {
	nodes, err := s.fs.ReadDirectory(path)
	if err != nil {
		return nil, err
	}

	for i := range nodes {
		if !nodes[i].IsDir || skipRecursion[nodes[i].Name] {
			continue
		}
		children, err := s.readDirectoryTree(nodes[i].Path)
		if err != nil {
			return nil, err
		}
		nodes[i].Children = children
	}
	return nodes, nil
}

func (s *FileService) CreateFolder(path string) error {
	path = strings.TrimSpace(path)
	if path == "" {
		return errors.New("folder path is empty")
	}

	exists, err := s.fs.Exists(path)
	if err != nil {
		return err
	}
	if exists {
		return os.ErrExist
	}
	return s.fs.CreateFolder(path)
}

func (s *FileService) ReadFile(path string) ([]byte, error) {
	path = strings.TrimSpace(path)

	if path == "" {
		return nil, errors.New("file path is empty")
	}

	info, err := s.fs.Stat(path)
	if err != nil {
		return nil, err
	}

	if info.IsDir() {
		return nil, errors.New("path is a directory")
	}

	return s.fs.ReadFile(path)
}

func (s *FileService) SaveFile(
	path string,
	content []byte,
) error {
	path = strings.TrimSpace(path)

	if path == "" {
		return errors.New("file path is empty")
	}

	info, err := s.fs.Stat(path)
	if err != nil {
		return err
	}

	if info.IsDir() {
		return errors.New("path is a directory")
	}

	return s.fs.WriteFile(path, content)
}

func (s *FileService) SaveFileAs(
	path string,
	content []byte,
) error {
	path = strings.TrimSpace(path)

	if path == "" {
		return errors.New("file path is empty")
	}

	return s.fs.WriteFile(path, content)
}

func (s *FileService) CreateFile(path string) error {
	path = strings.TrimSpace(path)

	if path == "" {
		return errors.New("file path is empty")
	}

	return s.fs.CreateFile(path)
}

func (s *FileService) Exists(path string) (bool, error) {
	path = strings.TrimSpace(path)

	if path == "" {
		return false, errors.New("path is empty")
	}

	return s.fs.Exists(filepath.Clean(path))
}

func (s *FileService) ValidatePath(path string) error {
	path = strings.TrimSpace(path)

	if path == "" {
		return errors.New("path is empty")
	}

	_, err := s.fs.Stat(path)
	if err != nil {
		return fmt.Errorf("invalid path: %w", err)
	}

	return nil
}
