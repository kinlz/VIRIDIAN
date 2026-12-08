import { create } from "zustand";
import type {
  DebugSession,
  DebugThread,
  StackFrame,
  DebugVariable,
  Breakpoint,
  DebugStatus,
  SourceLocation,
} from "../types/debugger.types";

interface DebugSessionState {
  session: DebugSession | null;

  threads: DebugThread[];
  callStack: StackFrame[];
  variables: DebugVariable[];
  breakpoints: Breakpoint[];

  selectedFrameId: number | null;

  setSession: (session: DebugSession | null) => void;
  setStatus: (status: DebugStatus) => void;

  setThreads: (threads: DebugThread[]) => void;
  setCallStack: (frames: StackFrame[]) => void;
  setVariables: (variables: DebugVariable[]) => void;

  setBreakpoints: (breakpoints: Breakpoint[]) => void;
  setCurrentLocation: (location: SourceLocation) => void;

  selectFrame: (frameId: number) => void;
  reset: () => void;
}

export const useDebugSessionStore = create<DebugSessionState>((set) => ({
  session: null,

  threads: [],
  callStack: [],
  variables: [],
  breakpoints: [],

  selectedFrameId: null,

  setSession: (session) => set({ session }),

  setStatus: (status) =>
    set((state) => ({
      session: state.session ? { ...state.session, status } : null,
    })),

  setThreads: (threads) => set({ threads }),

  setCallStack: (callStack) => set({ callStack }),

  setVariables: (variables) => set({ variables }),

  setBreakpoints: (breakpoints) => set({ breakpoints }),

  setCurrentLocation: (currentLocation) =>
    set((state) => ({
      session: state.session ? { ...state.session, currentLocation } : null,
    })),

  selectFrame: (selectedFrameId) => set({ selectedFrameId }),

  reset: () =>
    set({
      session: null,
      threads: [],
      callStack: [],
      variables: [],
      breakpoints: [],
      selectedFrameId: null,
    }),
}));
