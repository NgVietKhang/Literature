import { useLocation } from 'react-router-dom';
import { resolveNavMeta } from './navItems.js';
import ReadingSettingsPopover from './ReadingSettingsPopover.jsx';

export default function TopBar({
  onOpenSearch,
  onOpenMobileMenu,
  sidebarCollapsed,
  onToggleDesktopSidebar,
  focusMode,
  onExitFocusMode,
}) {
  const { pathname } = useLocation();
  const navMeta = resolveNavMeta(pathname);

  return (
    <header className="app-topbar">
      <div className="topbar-left">
        <button
          id="mobile-menu-toggle"
          type="button"
          className="btn-icon topbar-mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Mở thanh điều hướng"
          aria-controls="primary-sidebar"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" />
          </svg>
        </button>

        {focusMode ? (
          <button
            id="exit-focus-mode-btn"
            type="button"
            className="topbar-focus-exit"
            onClick={onExitFocusMode}
            title="Thoát Chế độ Tập trung và hiện lại thanh điều hướng"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12.5 5 7.5 10l5 5" />
            </svg>
            <span className="topbar-focus-exit-label">Thoát Tập trung</span>
          </button>
        ) : (
          <button
            id="desktop-sidebar-toggle"
            type="button"
            className="btn-icon topbar-desktop-collapse-btn"
            onClick={onToggleDesktopSidebar}
            aria-label={sidebarCollapsed ? 'Hiện thanh bên' : 'Thu gọn thanh bên'}
            aria-pressed={sidebarCollapsed}
            title={sidebarCollapsed ? 'Hiện thanh bên' : 'Thu gọn thanh bên'}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2.75" y="3.5" width="14.5" height="13" rx="2" />
              <path d="M7.5 3.5v13" />
            </svg>
          </button>
        )}

        <div className="topbar-breadcrumb" aria-label="Vị trí trang hiện tại">
          <span className="topbar-section">{navMeta.section}</span>
          <span className="topbar-sep" aria-hidden="true">
            /
          </span>
          <span className="topbar-current">{navMeta.label}</span>
        </div>
      </div>

      <div className="topbar-right">
        <button
          id="quick-search-trigger"
          type="button"
          className="topbar-search-trigger"
          onClick={onOpenSearch}
          aria-label="Tìm kiếm nhanh (Ctrl+K)"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.75" />
            <path d="m13.5 13.5 3.25 3.25" />
          </svg>
          <span className="topbar-search-placeholder">Tìm dạng bài, đề mẫu...</span>
          <span className="kbd topbar-search-kbd">Ctrl K</span>
        </button>

        <ReadingSettingsPopover />
      </div>
    </header>
  );
}
