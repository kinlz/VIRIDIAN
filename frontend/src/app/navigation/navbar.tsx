import { useFileActions } from "../../shared/hooks/useFileActions";
import "./navbar.scss";

const menuItems = ["File", "Edit", "View", "Navigate", "Run", "Help"];

export default function NavBar() {
  const { workspacePath, openFolder } = useFileActions();

  return (
    <header className="top-navigation">
      <div className="top-navigation__brand">
        <div className="top-navigation__logo">
          <i className="icon-code" />
        </div>
        <span className="top-navigation__brand-name">7thCore</span>
        <span className="top-navigation__brand-label">Visual IDE</span>
      </div>
      <button onClick={openFolder}>Open Folder</button>
      <nav className="top-navigation__menu">
        {menuItems.map((item) => (
          <button key={item} className="top-navigation__menu-item">
            {item}
          </button>
        ))}
      </nav>
      <div className="top-navigation__workspace">
        <button className="workspace-selector">
          <span className="workspace-selector__icon">
            <i className="icon-folder-code" />
          </span>
          <span className="workspace-selector__name">
            {workspacePath
              ? workspacePath.split(/[\\/]/).pop()
              : "No Workspace"}
          </span>

          <i className="icon-chevron-down" />
        </button>
      </div>
      <div className="top-navigation__command">
        <button className="command-button">
          <i className="icon-search" />
          <span>Search commands...</span>
          <kbd>Ctrl</kbd>
          <kbd>K</kbd>
        </button>
      </div>
      <div className="top-navigation__actions">
        <button className="nav-action" title="Debugger">
          <i className="icon-bug" />
        </button>
        <button className="nav-action" title="Visual debugger">
          <i className="icon-workflow" />
        </button>
        <button className="nav-action" title="Toggle right panel">
          <i className="icon-panel-right" />
        </button>
        <div className="top-navigation__divider" />
        <button className="nav-action" title="Settings">
          <i className="icon-settings" />
        </button>
      </div>
    </header>
  );
}
