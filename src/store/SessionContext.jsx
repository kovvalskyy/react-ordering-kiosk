import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [unlockedOptions, setUnlockedOptions] = useState([]);
  const [usedCodes, setUsedCodes] = useState([]);
  const [activeTags, setActiveTags] = useState([]);

  const toggleTag = useCallback((tagId) => {
    setActiveTags((prevTags) => {
      if (prevTags.includes(tagId)) {
        return prevTags.filter((id) => id !== tagId);
      }
      return [...prevTags, tagId];
    });
  }, []);

  const clearFilters = useCallback(() => {
    setActiveTags([]);
  }, []);

  const applyCode = useCallback(
    (rawCode, codeList) => {
      const normalized = String(rawCode || '').trim().toUpperCase();

      if (!normalized) {
        return { status: 'error', messageKey: 'code.errorEmpty' };
      }

      if (usedCodes.includes(normalized)) {
        return { status: 'error', messageKey: 'code.errorUsed' };
      }

      const code = (codeList || []).find((entry) => String(entry.code || '').toUpperCase() === normalized);
      if (!code) {
        return { status: 'error', messageKey: 'code.errorInvalid' };
      }

      if (code.type === 'unlockAddon' && code.addonId) {
        setUnlockedOptions((prevUnlocked) => {
          if (prevUnlocked.includes(code.addonId)) {
            return prevUnlocked;
          }
          return [...prevUnlocked, code.addonId];
        });
      }

      setUsedCodes((prevCodes) => [...prevCodes, normalized]);
      return { status: 'success', messageKey: code.messageKey };
    },
    [usedCodes]
  );

  const value = useMemo(
    () => ({
      unlockedOptions,
      usedCodes,
      activeTags,
      toggleTag,
      clearFilters,
      applyCode
    }),
    [unlockedOptions, usedCodes, activeTags, toggleTag, clearFilters, applyCode]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
}
