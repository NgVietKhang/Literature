import { useEffect, useState } from 'react';
import { DATA_MODE } from '../../data/index.js';
import { useTheme } from '../../hooks/useTheme.js';
import FloatingExamTimer from '../practice/FloatingExamTimer.jsx';
import SearchModal from './SearchModal.jsx';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';

export default function AppShell({ children, wide = false }) {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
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

  return (
    <div
      className="app-shell"
      data-sidebar-collapsed={sidebarCollapsed ? 'true' : 'false'}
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
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          onToggleDesktopSidebar={() => setSidebarCollapsed((prev) => !prev)}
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
          <span>
            Cẩm nang Đọc hiểu Ngữ văn 12 — Kỳ thi chung HK1 Sở GD&amp;ĐT TP.HCM
            (2026–2027)
          </span>
          <span className="font-mono">
            Paper &amp; Ink UI • data={DATA_MODE}
          </span>
        </footer>
      </div>

      <FloatingExamTimer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
