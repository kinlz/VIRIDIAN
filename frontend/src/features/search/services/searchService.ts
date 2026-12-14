import { SearchWorkspace } from "../../../../wailsjs/go/main/App";
import { SearchOptions, SearchResponse } from "../types/searchType";

export const searchService = {
  search(
    workspacePath: string,
    options: SearchOptions,
  ): Promise<SearchResponse> {
    return SearchWorkspace(workspacePath, options);
  },
};
