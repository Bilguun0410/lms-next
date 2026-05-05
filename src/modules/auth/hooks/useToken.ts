"use client";

import { useAtom } from "jotai";
import { useCallback } from "react";
import { tokenAtom } from "@/states/token";

export const useToken = () => {
  const [token, setTokenAtom] = useAtom(tokenAtom);

  const setToken = useCallback(
    (value: string | null) => {
      setTokenAtom(value === "" ? null : value);
    },
    [setTokenAtom],
  );

  const clearToken = useCallback(() => {
    setTokenAtom(null);
  }, [setTokenAtom]);

  return {
    token,
    setToken,
    clearToken,
  };
};
