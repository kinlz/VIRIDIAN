import { useEffect } from "react";
import { useExplorerStore } from "../stores/explorerStore";

export function useExplorer(workspacePath: string | null) {
  const setWorkspacePath = useExplorerStore((state) => state.setWorkspacePath);
  const refresh = useExplorerStore((state) => state.refresh);

  useEffect(() => {
    setWorkspacePath(workspacePath);

    if (workspacePath) {
      void refresh();
    }
  }, [workspacePath, setWorkspacePath, refresh]);

  useEffect(() => {
    const onFocus = () => {
      void refresh(true);
    };

    window.addEventListener("focus", onFocus);

    return () => {
      window.removeEventListener("focus", onFocus);
    };
  }, [refresh]);
}
