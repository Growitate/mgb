import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'mgb_realty_saved_properties_v1';

export function useSavedProperties() {
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, [savedIds]);

  const toggleSave = useCallback((id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const isSaved = useCallback((id) => savedIds.includes(id), [savedIds]);

  return { savedIds, toggleSave, isSaved };
}
