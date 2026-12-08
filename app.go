package main

import (
	filesystem "VIRIDIAN/backend/features/explorer/infrastructure"
	services "VIRIDIAN/backend/features/explorer/service"
	"context"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type App struct {
	ctx         context.Context
	fileService *services.FileService
}

func NewApp() *App {
	localFS := filesystem.NewLocalFileSystem()

	return &App{
		fileService: services.NewFileService(localFS),
	}
}

func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx
}

// Open workspace folder dialog.
func (a *App) OpenFolder() (string, error) {
	return runtime.OpenDirectoryDialog(
		a.ctx,
		runtime.OpenDialogOptions{
			Title: "Open Workspace",
		},
	)
}

// Read folder.
func (a *App) ReadDirectory(
	path string,
) (interface{}, error) {
	return a.fileService.ReadDirectory(path)
}

// Open file dialog.
func (a *App) OpenFileDialog() (string, error) {
	return runtime.OpenFileDialog(
		a.ctx,
		runtime.OpenDialogOptions{
			Title: "Open File",
		},
	)
}

// Read file.
func (a *App) ReadFile(path string) (string, error) {
	content, err := a.fileService.ReadFile(path)
	if err != nil {
		return "", err
	}

	return string(content), nil
}

// Save existing file.
func (a *App) SaveFile(path string, content string) error {
	return a.fileService.SaveFile(path, []byte(content))
}

// Save As.
func (a *App) SaveFileAs(
	content string,
) (string, error) {
	path, err := runtime.SaveFileDialog(
		a.ctx,
		runtime.SaveDialogOptions{
			Title:           "Save File",
			DefaultFilename: "untitled.txt",
		},
	)

	if err != nil {
		return "", err
	}

	if path == "" {
		return "", nil
	}

	err = a.fileService.SaveFileAs(path, []byte(content))
	if err != nil {
		return "", err
	}

	return path, nil
}

// Create file.
func (a *App) CreateFile(
	path string,
) error {
	return a.fileService.CreateFile(path)
}

// Create folder.
func (a *App) CreateFolder(
	path string,
) error {
	return a.fileService.CreateFolder(path)
}
