export type DebugStatus =
  | "idle"
  | "initializing"
  | "running"
  | "paused"
  | "terminated"
  | "error";

export interface SourceLocation {
  filePath: string;
  line: number;
  column?: number;
}

export interface DebugThread {
  id: number;
  name: string;
  stopped: boolean;
}

export interface StackFrame {
  id: number;
  name: string;
  source?: SourceLocation;
  threadId: number;
}

export interface DebugVariable {
  name: string;
  value: string;
  type: string;
  variablesReference: number;
  evaluateName?: string;
  children?: DebugVariable[];
  childrenLoaded: boolean;
}

export interface Breakpoint {
  id: string;
  filePath: string;
  line: number;
  enabled: boolean;
  condition?: string;
  hitCondition?: string;
  logMessage?: string;
}

export interface DebugSession {
  id: string;
  name: string;
  language: string;
  status: DebugStatus;
  currentThreadId?: number;
  currentFrameId?: number;
  currentLocation?: SourceLocation;
  error?: string;
}
