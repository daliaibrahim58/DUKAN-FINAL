// OpenContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type OpenContextType = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

const OpenContext = createContext<OpenContextType | undefined>(undefined);

export const OpenProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);

  return (
    <OpenContext.Provider value={{ open, setOpen }}>
      {children}
    </OpenContext.Provider>
  );
};

// Custom hook to use the context
export const useOpenCartContext = () => {
  const context = useContext(OpenContext);
  if (!context) {
    throw new Error("useOpen must be used within OpenProvider");
  }
  return context;
};
