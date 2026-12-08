import { useState } from "react";
import DebuggerWorkspace from "../../features/debugger/components/debugWorkspace";
import { CodeEditor } from "../../features/editor/components/codeEditor";
import EditorTabs from "../../features/editor/components/editorTabs";
import ExplorerSideBar from "../../features/explorer/components/explorerSideBar";
import { FileActionsProvider } from "../../shared/hooks/useFileActions";
import NavBar from "../navigation/navbar";
import { RightBar } from "../navigation/rightSideBar";
import "./workSpacePage.scss";

export function WorkSpacePage() {
  const [activeView, setActiveView] = useState("code");
  const [collapsed, setCollapsed] = useState(true);

  return (
    <FileActionsProvider>
      <div className="workspace-page">
        <NavBar />
        <div className="workspace-layout">
          <div className="explorer-sidebar">
            <ExplorerSideBar />
          </div>
          <div className="workspace-main">
            <div className="workspace-view">
              {activeView === "code" && (
                <>
                  <EditorTabs />
                  <CodeEditor />
                </>
              )}
              {activeView === "visualization" && <DebuggerWorkspace />}
            </div>
            <RightBar
              activeView={activeView}
              onViewChange={setActiveView}
              collapsed={collapsed}
              onToggle={() => setCollapsed(!collapsed)}
            />
          </div>
        </div>
      </div>
    </FileActionsProvider>
  );
}
