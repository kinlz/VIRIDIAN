import {
  ChevronLeft,
  ChevronRight,
  Code,
  ChartNoAxesCombined,
} from "lucide-react";

interface RightBarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export const RightBar = ({
  activeView,
  onViewChange,
  collapsed,
  onToggle,
}: RightBarProps) => {
  const views = [
    { id: "code", label: "Code", icon: Code },
    {
      id: "visualization",
      label: "Visualization",
      icon: ChartNoAxesCombined,
    },
  ];

  return (
    <aside className={`right-bar ${collapsed ? "collapsed" : ""}`}>
      <button className="right-bar-toggle" onClick={onToggle}>
        {collapsed ? <ChevronLeft /> : <ChevronRight />}
      </button>

      {!collapsed && <div className="right-bar-title">Tools</div>}

      {views.map((view) => {
        const Icon = view.icon;

        return (
          <button
            key={view.id}
            className={`right-bar-item ${
              activeView === view.id ? "active" : ""
            }`}
            onClick={() => onViewChange(view.id)}
            title={view.label}
          >
            <Icon size={18} />
            {!collapsed && <span>{view.label}</span>}
          </button>
        );
      })}
    </aside>
  );
};
