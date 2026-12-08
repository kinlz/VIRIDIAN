import { OpenFolder, ReadFile, SaveFile } from "../../../wailsjs/go/main/App";

export const fileApi = {
  openFolder: async (): Promise<string> => {
    return await OpenFolder();
  },
  readFile: async (filePath: string): Promise<string | null> => {
    return await ReadFile(filePath);
  },
  saveFile: async (filePath: string, content: string): Promise<void> => {
    await SaveFile(filePath, content);
  },
};

export class FileService {
  async openFolder(): Promise<string | null> {
    const folderPath = await fileApi.openFolder();

    if (!folderPath) {
      return null;
    }

    return folderPath;
  }
  async readFile(filePath: string): Promise<string | null> {
    const fileContent = await fileApi.readFile(filePath);
    return fileContent;
  }
  async saveFile(filePath: string, content: string): Promise<void> {
    await fileApi.saveFile(filePath, content);
  }
}

export const fileService = new FileService();
