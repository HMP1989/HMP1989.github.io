"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type ReadyState = { ready: boolean; setReady: (value: boolean) => void };

const ReadyContext = createContext<ReadyState>({ ready: true, setReady: () => {} });

/** Signals when the loader has finished so hero animations can start. */
export function ReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <ReadyContext.Provider value={{ ready, setReady }}>{children}</ReadyContext.Provider>
  );
}

export const useReady = () => useContext(ReadyContext);
