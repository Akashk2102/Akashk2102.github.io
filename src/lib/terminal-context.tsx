"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface TerminalContextValue {
  isOpen: boolean;
  queuedCommand: string | null;
  openTerminal: (command?: string) => void;
  closeTerminal: () => void;
  toggleTerminal: () => void;
  clearQueuedCommand: () => void;
}

const TerminalContext = createContext<TerminalContextValue | null>(null);

export function TerminalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [queuedCommand, setQueuedCommand] = useState<string | null>(null);

  const openTerminal = useCallback((command?: string) => {
    if (command) {
      setQueuedCommand(command);
    }
    setIsOpen(true);
  }, []);

  const closeTerminal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleTerminal = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const clearQueuedCommand = useCallback(() => {
    setQueuedCommand(null);
  }, []);

  return (
    <TerminalContext.Provider
      value={{
        isOpen,
        queuedCommand,
        openTerminal,
        closeTerminal,
        toggleTerminal,
        clearQueuedCommand,
      }}
    >
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) {
    throw new Error("useTerminal must be used inside TerminalProvider");
  }
  return ctx;
}
