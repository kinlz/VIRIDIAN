import { useState } from "react";
import {
  Files,
  Search,
  GitBranch,
  Bug,
  Blocks,
  Settings,
  Ellipsis,
} from "lucide-react";

import ExplorerSideBar from "../../features/explorer/components/explorerSideBar";
import SearchSideBar from "../../features/search/components/globalSearch";
import "./leftSideBar.scss";

type SidebarView =
  | "explorer"
  | "search"
  | "sourceControl"
  | "debug"
  | "extensions";

const LeftBar = () => {
  const [activeView, setActiveView] = useState<SidebarView>("explorer");

  const items = [
    { id: "explorer", icon: Files, label: "Explorer" },
    { id: "search", icon: Search, label: "Search" },
    { id: "sourceControl", icon: GitBranch, label: "Source Control" },
    { id: "debug", icon: Bug, label: "Run and Debug" },
    { id: "extensions", icon: Blocks, label: "Extensions" },
  ] as const;

  const renderView = () => {
    switch (activeView) {
      case "explorer":
        return <ExplorerSideBar />;

      case "search":
        return <SearchSideBar onOpenFile={() => {}} />;

      case "sourceControl":
        return <div>Source Control coming soon</div>;

      case "debug":
        return <div>Debugger coming soon</div>;

      case "extensions":
        return <div>Extensions coming soon</div>;

      default:
        return null;
    }
  };

  return (
    <div className="ide-sidebar-layout">
      <nav className="activity-bar">
        <div className="activity-bar-top">
          {items.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              title={label}
              className={activeView === id ? "active" : ""}
              onClick={() => setActiveView(id)}
            >
              <Icon size={22} strokeWidth={1.7} />
            </button>
          ))}
        </div>

        <div className="activity-bar-bottom">
          <button title="Settings">
            <Settings size={22} />
          </button>
        </div>
      </nav>

      <aside className="left-sidebar">
        <header className="sidebar-header">
          <span>{activeView.toUpperCase()}</span>

          <button title="More Actions">
            <Ellipsis size={18} />
          </button>
        </header>

        <div className="sidebar-content">{renderView()}</div>
      </aside>
    </div>
  );
};

export default LeftBar;
