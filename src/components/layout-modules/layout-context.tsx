"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface LayoutContextType {
  isFluid: boolean;
  toggleFluid: () => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [isFluid, setIsFluid] = useState(false);

  // Optional: Persist preference to localStorage
  useEffect(() => {
    const stored = localStorage.getItem("layout-preference");
    if (stored) {
      setIsFluid(stored === "fluid");
    }
  }, []);

  const toggleFluid = () => {
    setIsFluid((prev) => {
      const newValue = !prev;
      localStorage.setItem("layout-preference", newValue ? "fluid" : "fixed");
      return newValue;
    });
  };

  return (
    <LayoutContext.Provider value={{ isFluid, toggleFluid }}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (context === undefined) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
}
