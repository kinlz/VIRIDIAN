import "../styles/debuggerWorkspace.scss";
import ExecutionCanvas from "../visualization/executionCanvas";

function DebuggerWorkspace() {
  return (
    <div className="debugger-workspace">
      <header className="debugger-header">
        <div className="debugger-title">
          <span className="debugger-indicator" />
          Debugger
          <span className="debugger-session">No active session</span>
        </div>
      </header>

      <main className="debugger-main">
        {/* Left sidebar */}
        <aside className="debugger-sidebar">
          <section className="debugger-section">
            <h3>BREAKPOINTS</h3>
            <div className="empty-state">No breakpoints</div>
          </section>

          <section className="debugger-section">
            <h3>THREADS</h3>
            <div className="empty-state">No active threads</div>
          </section>
        </aside>

        {/* Central workspace */}
        <section className="debugger-center">
          <div className="debugger-tabs">
            <button className="active">Source</button>
            <button>2.5D Visualizer</button>
            <button>Split View</button>
          </div>
          <div className="debugger-canvas">
            <ExecutionCanvas />
          </div>
          {/* <div className="debugger-canvas">
            <div className="debugger-placeholder">
              <div className="debugger-placeholder-icon">◇</div>
              <h2>Debug Workspace</h2>
              <p>Start a debugging session to inspect execution.</p>
            </div>
          </div> */}
        </section>

        {/* Right inspector */}
        <aside className="debugger-inspector">
          <section className="debugger-section">
            <h3>VARIABLES</h3>
            <div className="empty-state">No variables available</div>
          </section>

          <section className="debugger-section">
            <h3>WATCH</h3>
            <div className="empty-state">No watch expressions</div>
          </section>

          <section className="debugger-section">
            <h3>CALL STACK</h3>
            <div className="empty-state">No call stack</div>
          </section>
        </aside>
      </main>

      {/* Execution controls */}
      <footer className="debugger-toolbar">
        <button disabled>▶ Continue</button>
        <button disabled>⤵ Step Over</button>
        <button disabled>↳ Step Into</button>
        <button disabled>↰ Step Out</button>
        <button disabled>■ Stop</button>
      </footer>

      {/* Bottom panel */}
      <section className="debugger-bottom">
        <div className="debugger-bottom-tabs">
          <button className="active">DEBUG CONSOLE</button>
          <button>OUTPUT</button>
          <button>EVENTS</button>
        </div>
        <div className="debugger-console">
          <span>Waiting for debugging session...</span>
        </div>
      </section>
    </div>
  );
}

export default DebuggerWorkspace;
