import { useState } from "react";

import DebuggerWorkspace from "../../features/debugger/components/debugWorkspace";
import { CodeEditor } from "../../features/editor/components/codeEditor";
import EditorTabs from "../../features/editor/components/editorTabs";

import { FileActionsProvider } from "../../shared/hooks/useFileActions";

import { NavBar } from "../navigation/navbar";
import { RightBar } from "../navigation/rightSideBar";

import "./workSpacePage.scss";
import LeftBar from "../navigation/leftSideBar";

export function WorkSpacePage() {
  const [activeView, setActiveView] = useState("code");
  const [collapsed, setCollapsed] = useState(true);

  return (
    <FileActionsProvider>
      <div className="workspace-page">
        <NavBar />

        <div className="workspace-layout">
          <LeftBar />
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
