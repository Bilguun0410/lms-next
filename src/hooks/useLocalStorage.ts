"use client";

import { useCallback, useEffect, useState } from "react";

type SetValue<T> = (value: T | ((prevValue: T) => T)) => void;

type UseLocalStorageReturn<T> = {
  value: T;
  setValue: SetValue<T>;
  removeValue: () => void;
};

export const useLocalStorage = <T,>(key: string, initialValue: T): UseLocalStorageReturn<T> => {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setValue(JSON.parse(item));
      }
    } catch (error) {
      console.error("useLocalStorage: failed to read storage", error);
    }
  }, [key]);

  const setValueWithStorage: SetValue<T> = useCallback(
    (newValue) => {
      try {
        setValue((prevValue) => {
          const valueToStore = newValue instanceof Function ? newValue(prevValue) : newValue;
          if (typeof window !== "undefined") {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          }
          return valueToStore;
        });
      } catch (error) {
        console.error("useLocalStorage: failed to set storage", error);
      }
    },
    [key],
  );

  const removeValue = useCallback(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(key);
      }
      setValue(initialValue);
    } catch (error) {
      console.error("useLocalStorage: failed to remove storage", error);
    }
  }, [initialValue, key]);

  return {
    value,
    setValue: setValueWithStorage,
    removeValue,
  };
};
