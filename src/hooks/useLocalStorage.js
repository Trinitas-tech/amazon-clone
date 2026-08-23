import { useState, useEffect } from 'react';

// Hook personnalisé : un useState synchronisé avec le localStorage
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // stockage indisponible (mode privé, etc.) : on ignore
    }
  }, [key, value]);

  return [value, setValue];
}
