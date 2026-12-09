import { lazy, Suspense, useEffect } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import {
  getExamById,
  getLessonById,
  getVietnameseTopicById,
} from './data/index.js';
import HomePage from './pages/HomePage.jsx';

const LessonsPage = lazy(() => import('./pages/LessonsPage.jsx'));
const VietnamesePage = lazy(() => import('./pages/VietnamesePage.jsx'));
const ExamsPage = lazy(() => import('./pages/ExamsPage.jsx'));
const PracticePage = lazy(() => import('./pages/PracticePage.jsx'));
const CramPage = lazy(() => import('./pages/CramPage.jsx'));

const DEFAULT_META = {
  title: 'Đọc hiểu Ngữ văn 12 TP.HCM — Mục tiêu 5,0/5,0 điểm',
  description:
    'Cẩm nang học và luyện thi Đọc hiểu Ngữ văn 12 theo ma trận Sở GD&ĐT TP.HCM (HK1 2026–2027): 20 dạng câu hỏi, 4 chuyên đề Tiếng Việt, 9 đề mẫu soi ba-rem từng 0,25 điểm.',
};

function resolveRouteMeta(pathname, search) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/') {
    return DEFAULT_META;
  }

  if (cleanPath === '/dang-bai' || cleanPath.startsWith('/dang-bai/')) {
    const lessonId = cleanPath.startsWith('/dang-bai/')
      ? cleanPath.slice('/dang-bai/'.length)
      : null;
    const lesson = lessonId ? getLessonById(lessonId) : null;
    if (lesson) {
      return {
        title: `Dạng ${lesson.number}: ${lesson.title} — Đọc hiểu Văn 12 TP.HCM`,
        description: `Công thức điền khuyết, dấu hiệu nhận diện và bài mẫu trọn điểm cho Dạng ${lesson.number} (${lesson.title} • ${lesson.targetScore}) theo ma trận Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM.`,
      };
    }
    return {
      title: 'Thư viện 20 Dạng câu hỏi Đọc hiểu — Ngữ văn 12 TP.HCM',
      description:
        'Trọn bộ 20 dạng câu hỏi Đọc hiểu Ngữ văn 12 (10 Nhận biết, 7 Thông hiểu, 3 Vận dụng Câu 5) kèm công thức điền khuyết, bẫy mất điểm và so sánh mực đỏ giám khảo.',
    };
  }

  if (cleanPath === '/tieng-viet' || cleanPath.startsWith('/tieng-viet/')) {
    const topicId = cleanPath.startsWith('/tieng-viet/')
      ? cleanPath.slice('/tieng-viet/'.length)
      : params.get('topic');
    const topic = topicId ? getVietnameseTopicById(topicId) : null;
    if (topic) {
      const cleanSubtitle = topic.subtitle.replace(/\.+$/, '');
      return {
        title: `${topic.title} — Chuyên đề Tiếng Việt Ngữ văn 12 TP.HCM`,
        description: `${cleanSubtitle}. Dấu hiệu nhận diện, sơ đồ 3 bước phân tích – viết lại trọn câu và ví dụ chuẩn ba-rem Đọc hiểu Ngữ văn 12 TP.HCM.`,
      };
    }
    return {
      title: '4 Chuyên đề Tiếng Việt (Phụ lục 6) — Đọc hiểu Ngữ văn 12 TP.HCM',
      description:
        'Chuyên đề Tiếng Việt lớp 12 trọng tâm (Phụ lục 6): Nói mỉa, Nghịch ngữ, 4 kiểu Lỗi logic và 2 kiểu Lỗi câu mơ hồ kèm sơ đồ sửa câu trọn điểm.',
    };
  }

  if (cleanPath === '/de-mau' || cleanPath.startsWith('/de-mau/')) {
    const examId = cleanPath.startsWith('/de-mau/')
      ? cleanPath.slice('/de-mau/'.length)
      : null;
    const exam = examId ? getExamById(examId) : null;
    if (exam) {
      const cauNum = Number(params.get('cau'));
      const hasValidCau =
        Number.isInteger(cauNum) &&
        cauNum >= 1 &&
        cauNum <= exam.questions.length;
      const prefix = hasValidCau ? `Câu ${cauNum} • ` : '';
      return {
        title: `${prefix}${exam.title} (${exam.subGenre}) — Đề mẫu Đọc hiểu Văn 12`,
        description: `Phòng Soi Split-Pane đề mẫu ${exam.subGenre} “${exam.title}” (${exam.wordCount} chữ, 5 câu = 5,0đ): gợi ý công thức, từ khóa ăn điểm và đồng bộ highlight dẫn chứng.`,
      };
    }
    return {
      title: 'Phòng Soi 9 Đề Đọc hiểu mẫu Split-Pane — Ngữ văn 12 TP.HCM',
      description:
        'Soi chi tiết 9 đề Đọc hiểu mẫu chuẩn ma trận Sở GD&ĐT TP.HCM (3 Truyện, 3 Thơ, 3 NLXH) với giao diện chia đôi, đồng bộ highlight dẫn chứng và ba-rem từng 0,25 điểm.',
    };
  }

  if (cleanPath === '/luyen-tap') {
    const tab = params.get('tab');
    if (tab === 'error') {
      return {
        title: 'Luyện Sửa lỗi Tiếng Việt (16 bài) — Phòng Luyện tập Văn 12 TP.HCM',
        description:
          'Thực hành tự gõ trọn câu sửa 16 bài tập Lỗi logic, Câu mơ hồ, Nói mỉa và Nghịch ngữ, đối chiếu trực tiếp với đáp án mẫu và tiêu chí chấm điểm Sở GD&ĐT TP.HCM.',
      };
    }
    if (tab === 'essay') {
      return {
        title: 'Xưởng viết & Tự chấm Câu 5 (2,0đ) — Phòng Luyện tập Văn 12 TP.HCM',
        description:
          'Luyện viết đoạn Câu 5 (8–12 dòng, 2,0 điểm) với thước đo dung lượng trực quan, tự động lưu nháp và bảng checkbox tự chấm ba-rem từng 0,25 điểm.',
      };
    }
    return {
      title: 'Phòng Luyện tập Tự chấm Ba-rem — Đọc hiểu Ngữ văn 12 TP.HCM',
      description:
        'Thực hành 20 câu trắc nghiệm phản xạ Nhận biết & Tiếng Việt, 16 bài sửa lỗi chuyên sâu và 6 đề Xưởng viết Câu 5 (2,0đ) có tự chấm ba-rem và tự động lưu tiến độ.',
    };
  }

  if (cleanPath === '/on-cap-toc') {
    return {
      title: 'Ôn cấp tốc: Flashcard 3D, Đồng hồ 30p & Checklist 3 phút — Văn 12 TP.HCM',
      description:
        'Bộ công cụ ôn cấp tốc trước giờ thi Đọc hiểu Ngữ văn 12 TP.HCM: 37 thẻ Flashcard 3D công thức, đồng hồ thi thử 30 phút 4 chặng, Checklist 3 phút soát bài và sao lưu tiến độ JSON.',
    };
  }

  return DEFAULT_META;
}

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

function updateDocumentMeta({ title, description }) {
  document.title = title;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
}

function PageLoadingFallback() {
  return (
    <section
      className="route-loading-sheet"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="route-loading-bar" aria-hidden="true" />
      <div className="route-loading-header">
        <span className="route-loading-seal" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
            <circle cx="48" cy="16" r="6" fill="var(--accent-vermilion)" />
            <path
              d="M20 46L15 50L19 44L34 19L45 30L20 46Z"
              fill="var(--ink-primary)"
            />
            <path d="M34 19L40 13L51 24L45 30L34 19Z" fill="var(--accent-jade)" />
          </svg>
        </span>
        <div>
          <div className="route-loading-title">Đang mở trang học liệu…</div>
          <div className="route-loading-subtitle">
            Chuẩn bị công thức, ngữ liệu và ba-rem chấm điểm
          </div>
        </div>
      </div>

      <div className="route-loading-lines" aria-hidden="true">
        <div className="route-loading-line route-loading-line--eyebrow" />
        <div className="route-loading-line route-loading-line--heading" />
        <div className="route-loading-line route-loading-line--body" />
        <div className="route-loading-line route-loading-line--short" />
      </div>
    </section>
  );
}

function RoutedAppShell() {
  const { pathname, search } = useLocation();
  const isWide =
    pathname.startsWith('/de-mau') ||
    pathname.startsWith('/dang-bai') ||
    pathname.startsWith('/luyen-tap');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    updateDocumentMeta(resolveRouteMeta(pathname, search));
  }, [pathname, search]);

  const routeGroupKey = pathname.split('/')[1] || 'home';

  return (
    <AppShell wide={isWide}>
      <Suspense fallback={<PageLoadingFallback />}>
        <div key={routeGroupKey} className="page-stage">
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
        </div>
      </Suspense>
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
