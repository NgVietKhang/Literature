import { useLocation } from 'react-router-dom';
import { resolveNavMeta } from './navItems.js';

export default function TopBar({
  isDark,
  onToggleTheme,
  onOpenSearch,
  onOpenMobileMenu,
  sidebarCollapsed,
  onToggleDesktopSidebar,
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
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" />
          </svg>
        </button>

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
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2.75" y="3.5" width="14.5" height="13" rx="2" />
            <path d="M7.5 3.5v13" />
          </svg>
        </button>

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

        <button
          id="theme-toggle-btn"
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={
            isDark
              ? 'Chuyển sang chế độ Giấy sáng (Light Mode)'
              : 'Chuyển sang chế độ Đọc đêm (Dark Mode)'
          }
          title={isDark ? 'Chế độ Giấy sáng' : 'Chế độ Đọc đêm'}
        >
          {isDark ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="3.5" />
              <path d="M10 2.5v1.75M10 15.75v1.75M4.7 4.7l1.24 1.24M14.06 14.06l1.24 1.24M2.5 10h1.75M15.75 10h1.75M4.7 15.3l1.24-1.24M14.06 5.94l1.24-1.24" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16.2 12.2A6.5 6.5 0 0 1 7.8 3.8a6.75 6.75 0 1 0 8.4 8.4Z" />
            </svg>
          )}
          <span className="theme-toggle-label">{isDark ? 'Giấy sáng' : 'Đọc đêm'}</span>
        </button>
      </div>
    </header>
  );
}
