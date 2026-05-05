"use client";

import { atomWithStorage } from "jotai/utils";

// token is stored in localStorage under "token" key, using JSON-safe behaviour
export const tokenAtom = atomWithStorage<string | null>(
  "token",
  null,
  {
    getItem: (key) => {
      if (typeof window === "undefined") {
        return null;
      }
      const raw = window.localStorage.getItem(key);
      if (!raw) {
        return null;
      }
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    },
    setItem: (key, newValue) => {
      if (typeof window === "undefined") {
        return;
      }
      if (newValue === null) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(newValue));
      }
    },
    removeItem: (key) => {
      if (typeof window === "undefined") {
        return;
      }
      window.localStorage.removeItem(key);
    },
  },
);
