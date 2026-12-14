package main

import (
	"context"

	filesystem "VIRIDIAN/backend/features/explorer/infrastructure"
	services "VIRIDIAN/backend/features/explorer/service"
	searchModels "VIRIDIAN/backend/features/search/models"
	searchServices "VIRIDIAN/backend/features/search/service"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type App struct {
	ctx           context.Context
	fileService   *services.FileService
	searchService *searchServices.SearchService
}

func NewApp() *App {
	localFS := filesystem.NewLocalFileSystem()

	return &App{
		fileService:   services.NewFileService(localFS),
		searchService: &searchServices.SearchService{},
	}
}

func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *App) OpenFolder() (string, error) {
	return runtime.OpenDirectoryDialog(
		a.ctx,
		runtime.OpenDialogOptions{
			Title: "Open Workspace",
		},
	)
}

func (a *App) ReadDirectory(path string) (interface{}, error) {
	return a.fileService.ReadDirectory(path)
}

func (a *App) OpenFileDialog() (string, error) {
	return runtime.OpenFileDialog(
		a.ctx,
		runtime.OpenDialogOptions{
			Title: "Open File",
		},
	)
}

func (a *App) ReadFile(path string) (string, error) {
	content, err := a.fileService.ReadFile(path)
	if err != nil {
		return "", err
	}

	return string(content), nil
}

func (a *App) SaveFile(path string, content string) error {
	return a.fileService.SaveFile(path, []byte(content))
}

func (a *App) SaveFileAs(content string) (string, error) {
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

func (a *App) CreateFile(path string) error {
	return a.fileService.CreateFile(path)
}

func (a *App) CreateFolder(path string) error {
	return a.fileService.CreateFolder(path)
}

func (a *App) SearchWorkspace(
	root string,
	options searchModels.SearchOptions,
) (searchModels.SearchResponse, error) {
	return a.searchService.SearchWorkspace(root, options)
}
