import { useEffect } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import CramPage from './pages/CramPage.jsx';
import ExamsPage from './pages/ExamsPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LessonsPage from './pages/LessonsPage.jsx';
import PracticePage from './pages/PracticePage.jsx';
import VietnamesePage from './pages/VietnamesePage.jsx';

function RoutedAppShell() {
  const { pathname } = useLocation();
  const isWide =
    pathname.startsWith('/de-mau') ||
    pathname.startsWith('/dang-bai') ||
    pathname.startsWith('/luyen-tap');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <AppShell wide={isWide}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dang-bai" element={<LessonsPage />} />
        <Route path="/dang-bai/:lessonId" element={<LessonsPage />} />
        <Route path="/tieng-viet" element={<VietnamesePage />} />
        <Route path="/tieng-viet/:topicId" element={<VietnamesePage />} />
        <Route path="/de-mau" element={<ExamsPage />} />
        <Route path="/de-mau/:examId" element={<ExamsPage />} />
        <Route path="/luyen-tap" element={<PracticePage />} />
        <Route path="/on-cap-toc" element={<CramPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RoutedAppShell />
    </HashRouter>
  );
}
