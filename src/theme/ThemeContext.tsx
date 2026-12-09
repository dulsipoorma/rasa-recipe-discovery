import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { storage, StorageKeys } from '@/utils/storage';
import { darkColors, lightColors, type AppColors } from './tokens';

type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
  mode: ThemeMode;
  colors: AppColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSavedTheme(): ThemeMode | null {
  const saved = storage.getString(StorageKeys.THEME_MODE);
  return saved === 'light' || saved === 'dark' ? saved : null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [override, setOverride] = useState<ThemeMode | null>(getSavedTheme);
  const mode: ThemeMode = override ?? (systemScheme === 'dark' ? 'dark' : 'light');

  const value = useMemo(
    () => ({
      mode,
      colors: mode === 'dark' ? darkColors : lightColors,
      toggleTheme: () => {
        const next: ThemeMode = mode === 'dark' ? 'light' : 'dark';
        storage.set(StorageKeys.THEME_MODE, next);
        setOverride(next);
      },
    }),
    [mode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
