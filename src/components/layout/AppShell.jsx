import { useEffect, useState } from 'react';
import { useReadingPreferences } from '../../hooks/useReadingPreferences.js';
import FloatingExamTimer from '../practice/FloatingExamTimer.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import SearchModal from './SearchModal.jsx';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';

export default function AppShell({ children, wide = false }) {
  const {
    sidebarCollapsed,
    toggleSidebarCollapsed,
    focusMode,
    setFocusMode,
  } = useReadingPreferences();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Phím tắt toàn cục Ctrl+K / Cmd+K mở hộp tìm kiếm nhanh
  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [mobileMenuOpen]);

  const handleSkipToMain = (event) => {
    event.preventDefault();
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus();
      mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="app-shell"
      data-sidebar-collapsed={sidebarCollapsed ? 'true' : 'false'}
      data-focus-mode={focusMode ? 'true' : 'false'}
    >
      <a
        href="#main-content"
        className="skip-link"
        onClick={handleSkipToMain}
      >
        Chuyển tới nội dung chính
      </a>

      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div
        className="app-sidebar-backdrop"
        data-open={mobileMenuOpen ? 'true' : 'false'}
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
      />

      <div className="app-main-column">
        <TopBar
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          onToggleDesktopSidebar={toggleSidebarCollapsed}
          focusMode={focusMode}
          onExitFocusMode={() => setFocusMode(false)}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className={['app-content', wide ? 'app-content--wide' : '']
            .filter(Boolean)
            .join(' ')}
        >
          {children}
        </main>

        <footer className="app-footer">
          <span className="app-footer-info">
            Cẩm nang Đọc hiểu Ngữ văn 12 — Ôn thi HK1 Sở GD&amp;ĐT TP.HCM
            (2026–2027)
          </span>
          <div className="app-footer-actions">
            <span className="app-footer-goal">Mục tiêu 5,0/5,0 điểm</span>
            <button
              type="button"
              className="app-footer-top-btn"
              onClick={handleScrollTop}
              aria-label="Cuộn lên đầu trang"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 15V5M5.5 9.5 10 5l4.5 4.5" />
              </svg>
              <span>Đầu trang</span>
            </button>
          </div>
        </footer>
      </div>

      <MobileBottomNav
        mobileMenuOpen={mobileMenuOpen}
        onOpenMore={() => setMobileMenuOpen((prev) => !prev)}
      />

      <FloatingExamTimer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
