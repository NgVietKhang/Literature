import {
  LEGACY_THEME_STORAGE_KEY,
  useReadingPreferences,
} from './useReadingPreferences.js';

export const THEME_STORAGE_KEY = LEGACY_THEME_STORAGE_KEY;

/**
 * Wrapper tương thích ngược quanh `useReadingPreferences`.
 * Giữ nguyên API `{ theme, isDark, setTheme, toggleTheme }` cho mọi component cũ.
 */
export function useTheme() {
  const { theme, isDark, setTheme, toggleTheme } = useReadingPreferences();

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  };
}
