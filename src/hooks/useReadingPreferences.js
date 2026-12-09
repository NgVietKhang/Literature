import { useCallback, useSyncExternalStore } from 'react';

export const READING_PREFS_STORAGE_KEY = 'literature12_tphcm_reading_prefs_v1';
export const LEGACY_THEME_STORAGE_KEY = 'literature12_tphcm_theme';

export const PAPER_THEMES = ['cream', 'white', 'dark'];
export const FONT_SCALES = ['sm', 'md', 'lg'];
export const LINE_DENSITIES = ['compact', 'airy'];

export const THEME_META_COLORS = {
  cream: '#F7F3EA',
  white: '#FAFAFA',
  dark: '#1B1917',
};

export const READING_PREFS_DEFAULT = Object.freeze({
  theme: 'cream',
  fontScale: 'md',
  lineDensity: 'airy',
  sidebarCollapsed: false,
  focusMode: false,
});

export function normalizeTheme(value) {
  if (value === 'dark') return 'dark';
  if (value === 'white') return 'white';
  if (value === 'cream' || value === 'light') return 'cream';
  return null;
}

function normalizeFontScale(value) {
  return FONT_SCALES.includes(value) ? value : null;
}

function normalizeLineDensity(value) {
  return LINE_DENSITIES.includes(value) ? value : null;
}

function readInitialPreferences() {
  if (typeof window === 'undefined') {
    return { ...READING_PREFS_DEFAULT };
  }

  let parsed = null;
  let legacyTheme = null;
  try {
    const raw = window.localStorage.getItem(READING_PREFS_STORAGE_KEY);
    if (raw) {
      parsed = JSON.parse(raw);
    }
    legacyTheme = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
  } catch {
    // Bỏ qua nếu trình duyệt chặn quyền lưu trữ
  }

  const domDataset = typeof document !== 'undefined' ? document.documentElement.dataset : null;
  const prefersDark = Boolean(
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  const theme =
    normalizeTheme(parsed?.theme) ||
    normalizeTheme(legacyTheme) ||
    normalizeTheme(domDataset?.theme) ||
    (prefersDark ? 'dark' : READING_PREFS_DEFAULT.theme);

  const fontScale =
    normalizeFontScale(parsed?.fontScale) ||
    normalizeFontScale(domDataset?.fontScale) ||
    READING_PREFS_DEFAULT.fontScale;

  const lineDensity =
    normalizeLineDensity(parsed?.lineDensity) ||
    normalizeLineDensity(domDataset?.lineDensity) ||
    READING_PREFS_DEFAULT.lineDensity;

  return {
    theme,
    fontScale,
    lineDensity,
    sidebarCollapsed: Boolean(parsed?.sidebarCollapsed),
    focusMode: Boolean(parsed?.focusMode),
  };
}

function applyPreferencesToDocument(prefs) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.fontScale = prefs.fontScale;
  root.dataset.lineDensity = prefs.lineDensity;
  root.style.colorScheme = prefs.theme === 'dark' ? 'dark' : 'light';

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      'content',
      THEME_META_COLORS[prefs.theme] || THEME_META_COLORS.cream,
    );
  }
}

function persistPreferences(prefs) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(READING_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    window.localStorage.setItem(LEGACY_THEME_STORAGE_KEY, prefs.theme);
  } catch {
    // Bỏ qua lỗi quota hoặc chế độ ẩn danh hạn chế lưu trữ
  }
}

let currentPrefs = readInitialPreferences();
let lastLightTheme = currentPrefs.theme === 'white' ? 'white' : 'cream';
const listeners = new Set();
let storageListenerBound = false;

if (typeof document !== 'undefined') {
  applyPreferencesToDocument(currentPrefs);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function updatePreferences(updater) {
  const prev = currentPrefs;
  const patch = typeof updater === 'function' ? updater(prev) : updater;
  if (!patch || typeof patch !== 'object') return;

  const nextTheme =
    patch.theme !== undefined
      ? normalizeTheme(patch.theme) ?? prev.theme
      : prev.theme;
  const nextFontScale =
    patch.fontScale !== undefined
      ? normalizeFontScale(patch.fontScale) ?? prev.fontScale
      : prev.fontScale;
  const nextLineDensity =
    patch.lineDensity !== undefined
      ? normalizeLineDensity(patch.lineDensity) ?? prev.lineDensity
      : prev.lineDensity;
  const nextSidebarCollapsed =
    patch.sidebarCollapsed !== undefined
      ? Boolean(patch.sidebarCollapsed)
      : prev.sidebarCollapsed;
  const nextFocusMode =
    patch.focusMode !== undefined ? Boolean(patch.focusMode) : prev.focusMode;

  if (
    nextTheme === prev.theme &&
    nextFontScale === prev.fontScale &&
    nextLineDensity === prev.lineDensity &&
    nextSidebarCollapsed === prev.sidebarCollapsed &&
    nextFocusMode === prev.focusMode
  ) {
    return;
  }

  if (nextTheme === 'cream' || nextTheme === 'white') {
    lastLightTheme = nextTheme;
  }

  currentPrefs = {
    theme: nextTheme,
    fontScale: nextFontScale,
    lineDensity: nextLineDensity,
    sidebarCollapsed: nextSidebarCollapsed,
    focusMode: nextFocusMode,
  };

  applyPreferencesToDocument(currentPrefs);
  persistPreferences(currentPrefs);
  emitChange();
}

function handleStorageEvent(event) {
  if (
    event.key !== READING_PREFS_STORAGE_KEY &&
    event.key !== LEGACY_THEME_STORAGE_KEY
  ) {
    return;
  }
  const synced = readInitialPreferences();
  if (synced.theme === 'cream' || synced.theme === 'white') {
    lastLightTheme = synced.theme;
  }
  currentPrefs = synced;
  applyPreferencesToDocument(currentPrefs);
  emitChange();
}

function subscribe(listener) {
  listeners.add(listener);
  if (typeof window !== 'undefined' && !storageListenerBound) {
    window.addEventListener('storage', handleStorageEvent);
    storageListenerBound = true;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== 'undefined' && storageListenerBound) {
      window.removeEventListener('storage', handleStorageEvent);
      storageListenerBound = false;
    }
  };
}

function getSnapshot() {
  return currentPrefs;
}

function getServerSnapshot() {
  return READING_PREFS_DEFAULT;
}

/**
 * Hook quản lý cài đặt đọc toàn cục (Warm Editorial 2.0):
 * - 3 chế độ giấy: `cream` (Giấy kem) | `white` (Giấy trắng) | `dark` (Đọc đêm)
 * - 3 cỡ chữ đọc: `sm` | `md` | `lg`
 * - 2 mật độ giãn dòng: `compact` | `airy`
 * - Trạng thái thu gọn thanh bên & Chế độ Tập trung (`focusMode`)
 */
export function useReadingPreferences() {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((nextTheme) => {
    updatePreferences({ theme: nextTheme });
  }, []);

  const toggleTheme = useCallback(() => {
    updatePreferences((prev) => ({
      theme: prev.theme === 'dark' ? lastLightTheme : 'dark',
    }));
  }, []);

  const setFontScale = useCallback((nextScale) => {
    updatePreferences({ fontScale: nextScale });
  }, []);

  const setLineDensity = useCallback((nextDensity) => {
    updatePreferences({ lineDensity: nextDensity });
  }, []);

  const setSidebarCollapsed = useCallback((collapsed) => {
    updatePreferences((prev) => ({
      sidebarCollapsed:
        typeof collapsed === 'function' ? collapsed(prev.sidebarCollapsed) : collapsed,
    }));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    updatePreferences((prev) => ({ sidebarCollapsed: !prev.sidebarCollapsed }));
  }, []);

  const setFocusMode = useCallback((enabled) => {
    updatePreferences((prev) => ({
      focusMode: typeof enabled === 'function' ? enabled(prev.focusMode) : enabled,
    }));
  }, []);

  const toggleFocusMode = useCallback(() => {
    updatePreferences((prev) => ({ focusMode: !prev.focusMode }));
  }, []);

  const resetPreferences = useCallback(() => {
    lastLightTheme = 'cream';
    updatePreferences({ ...READING_PREFS_DEFAULT });
  }, []);

  const isDefault =
    prefs.theme === READING_PREFS_DEFAULT.theme &&
    prefs.fontScale === READING_PREFS_DEFAULT.fontScale &&
    prefs.lineDensity === READING_PREFS_DEFAULT.lineDensity &&
    prefs.focusMode === READING_PREFS_DEFAULT.focusMode;

  return {
    prefs,
    theme: prefs.theme,
    isDark: prefs.theme === 'dark',
    fontScale: prefs.fontScale,
    lineDensity: prefs.lineDensity,
    sidebarCollapsed: prefs.sidebarCollapsed,
    focusMode: prefs.focusMode,
    isDefault,
    setTheme,
    toggleTheme,
    setFontScale,
    setLineDensity,
    setSidebarCollapsed,
    toggleSidebarCollapsed,
    setFocusMode,
    toggleFocusMode,
    resetPreferences,
  };
}
