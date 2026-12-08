import { useEffect, useRef } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";

import "@xterm/xterm/css/xterm.css";
import "../styles/terminal.scss";

function TerminalView() {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!terminalRef.current) return;

    const terminal = new Terminal({
      cursorBlink: true,
      fontSize: 13,
      fontFamily: "Cascadia Code, Consolas, monospace",
      theme: {
        background: "#111318",
        foreground: "#D4D4D4",
        cursor: "#7C9EFF",
        selectionBackground: "#264F78",
      },
    });

    const fitAddon = new FitAddon();
    terminal.loadAddon(fitAddon);

    terminal.open(terminalRef.current);
    fitAddon.fit();

    terminal.writeln("7thCore Terminal");
    terminal.writeln("Ready to execute commands.");
    terminal.write("\r\n$ ");

    return () => {
      terminal.dispose();
    };
  }, []);

  return <div className="terminal-view" ref={terminalRef} />;
}

export default TerminalView;
