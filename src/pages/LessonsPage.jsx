import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import LessonDetail from '../components/lessons/LessonDetail.jsx';
import LessonFilterBar from '../components/lessons/LessonFilterBar.jsx';
import LessonList from '../components/lessons/LessonList.jsx';
import { SlideOverDrawer } from '../components/ui/index.js';
import { lessons } from '../data/index.js';
import { useReadingPreferences } from '../hooks/useReadingPreferences.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';
import {
  formatLessonNumber,
  GENRE_META,
  LEVEL_META,
  matchesVietnameseQuery,
} from '../utils/vietnameseText.js';

const VALID_LEVELS = new Set(['all', 'nhan-biet', 'thong-hieu', 'van-dung']);
const VALID_GENRES = new Set(['all', 'truyen', 'tho', 'nlxh', 'chung']);

const QUICK_LEVEL_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nhan-biet', label: 'Nhận biết' },
  { id: 'thong-hieu', label: 'Thông hiểu' },
  { id: 'van-dung', label: 'Vận dụng' },
];

function buildLessonSearchCorpus(lesson) {
  const levelTerms = LEVEL_META[lesson.level]?.searchTerms ?? '';
  const genreTerms = GENRE_META[lesson.genre]?.searchTerms ?? '';
  const subCasesText = (lesson.subCases ?? [])
    .map((sc) => `${sc.name} ${sc.effect} ${sc.example ?? ''}`)
    .join(' ');
  const stepsText = (lesson.formulaSteps ?? [])
    .map((step) => `${step.label} ${step.template} ${step.tips ?? ''}`)
    .join(' ');

  return [
    `dang ${lesson.number}`,
    `dang ${String(lesson.number).padStart(2, '0')}`,
    lesson.id,
    lesson.title,
    levelTerms,
    genreTerms,
    (lesson.recognitionCues ?? []).join(' '),
    stepsText,
    subCasesText,
    (lesson.pitfalls ?? []).join(' '),
    lesson.workedExample?.question ?? '',
  ].join(' ');
}

export default function LessonsPage() {
  const { lessonId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { progress, summary, isLessonMastered, toggleMasteredLesson } =
    useStudyProgress();
  const { sidebarCollapsed, focusMode, setSidebarCollapsed } =
    useReadingPreferences();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [catalogPinned, setCatalogPinned] = useState(false);
  const [isWideDesktop, setIsWideDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1280px)').matches
      : false,
  );
  const autoCollapsedSidebarRef = useRef(false);

  // Theo dõi ngưỡng Desktop rộng (>= 1280px) để hỗ trợ Ghim Mục lục bên trái
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 1280px)');
    const handleChange = (event) => {
      setIsWideDesktop(event.matches);
      if (!event.matches) {
        setCatalogPinned(false);
        if (autoCollapsedSidebarRef.current) {
          autoCollapsedSidebarRef.current = false;
          setSidebarCollapsed(false);
        }
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [setSidebarCollapsed]);

  // Khi rời trang, trả lại trạng thái AppSidebar nếu trang này đã tự động thu gọn nó
  useEffect(() => {
    return () => {
      if (autoCollapsedSidebarRef.current) {
        autoCollapsedSidebarRef.current = false;
        setSidebarCollapsed(false);
      }
    };
  }, [setSidebarCollapsed]);

  // Bảo đảm TUYỆT ĐỐI không bao giờ hiển thị 2 sidebar song song:
  // Nếu AppSidebar đang mở (!sidebarCollapsed && !focusMode), mục lục ghim lập tức ẩn.
  const isPinnedVisible =
    catalogPinned && isWideDesktop && (sidebarCollapsed || focusMode);

  const handleTogglePinCatalog = useCallback(() => {
    if (!isWideDesktop) return;

    if (isPinnedVisible) {
      setCatalogPinned(false);
      if (autoCollapsedSidebarRef.current) {
        autoCollapsedSidebarRef.current = false;
        setSidebarCollapsed(false);
      }
      return;
    }

    if (!sidebarCollapsed && !focusMode) {
      autoCollapsedSidebarRef.current = true;
      setSidebarCollapsed(true);
    }
    setCatalogPinned(true);
    setDrawerOpen(false);
  }, [focusMode, isPinnedVisible, isWideDesktop, setSidebarCollapsed, sidebarCollapsed]);

  const rawLevel = searchParams.get('level') ?? 'all';
  const rawGenre = searchParams.get('genre') ?? 'all';
  const query = searchParams.get('q') ?? '';
  const viewMode = searchParams.get('view') === 'quick' ? 'quick' : 'deep';

  const level = VALID_LEVELS.has(rawLevel) ? rawLevel : 'all';
  const genre = VALID_GENRES.has(rawGenre) ? rawGenre : 'all';
  const hasActiveFilters =
    level !== 'all' || genre !== 'all' || query.trim() !== '';

  const indexedLessons = useMemo(
    () =>
      lessons.map((lesson) => ({
        lesson,
        corpus: buildLessonSearchCorpus(lesson),
      })),
    [],
  );

  const queryMatched = useMemo(
    () =>
      indexedLessons.filter(({ corpus }) =>
        matchesVietnameseQuery(corpus, query),
      ),
    [indexedLessons, query],
  );

  const filteredLessons = useMemo(() => {
    return queryMatched
      .filter(({ lesson }) => {
        if (level !== 'all' && lesson.level !== level) return false;
        if (genre !== 'all' && lesson.genre !== genre) return false;
        return true;
      })
      .map(({ lesson }) => lesson);
  }, [queryMatched, level, genre]);

  const levelCounts = useMemo(() => {
    const byGenre = queryMatched.filter(
      ({ lesson }) => genre === 'all' || lesson.genre === genre,
    );
    const counts = {
      all: byGenre.length,
      'nhan-biet': 0,
      'thong-hieu': 0,
      'van-dung': 0,
    };
    for (const { lesson } of byGenre) {
      if (counts[lesson.level] !== undefined) counts[lesson.level] += 1;
    }
    return counts;
  }, [queryMatched, genre]);

  const genreCounts = useMemo(() => {
    const byLevel = queryMatched.filter(
      ({ lesson }) => level === 'all' || lesson.level === level,
    );
    const counts = {
      all: byLevel.length,
      truyen: 0,
      tho: 0,
      nlxh: 0,
      chung: 0,
    };
    for (const { lesson } of byLevel) {
      if (counts[lesson.genre] !== undefined) counts[lesson.genre] += 1;
    }
    return counts;
  }, [queryMatched, level]);

  const activeLesson = useMemo(() => {
    if (filteredLessons.length === 0) return null;
    if (lessonId) {
      const exact = filteredLessons.find((item) => item.id === lessonId);
      if (exact) return exact;
    }
    return filteredLessons[0];
  }, [filteredLessons, lessonId]);

  const activeIdx = activeLesson
    ? filteredLessons.findIndex((item) => item.id === activeLesson.id)
    : -1;
  const prevLesson = activeIdx > 0 ? filteredLessons[activeIdx - 1] : null;
  const nextLesson =
    activeIdx >= 0 && activeIdx < filteredLessons.length - 1
      ? filteredLessons[activeIdx + 1]
      : null;

  const updateParams = (nextValues) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, val] of Object.entries(nextValues)) {
      if (!val || val === 'all' || (key === 'view' && val === 'deep')) {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    }
    setSearchParams(params, { replace: true });
  };

  const handleSelectLesson = (nextId) => {
    const qs = searchParams.toString();
    setDrawerOpen(false);
    navigate(qs ? `/dang-bai/${nextId}?${qs}` : `/dang-bai/${nextId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    const params = new URLSearchParams();
    if (viewMode === 'quick') {
      params.set('view', 'quick');
    }
    setSearchParams(params, { replace: true });
  };

  const groupByLevel = level === 'all' && query.trim() === '';

  const triggerLabel = activeLesson
    ? `Dạng ${formatLessonNumber(activeLesson.number)}/20 · ${activeLesson.title}`
    : `Mục lục 20 Dạng (${filteredLessons.length}/20)`;

  return (
    <div className="lessons-page">
      {/* Workspace Bar gọn (~54px): Mục lục 20 Dạng + Lọc nhanh Mức độ + Ghim trái + Chuyển dạng */}
      <div className="lessons-workspace-bar" role="region" aria-label="Thanh điều hướng 20 dạng câu hỏi">
        <div className="lessons-bar-left">
          <button
            id="lessons-catalog-trigger"
            type="button"
            className="lessons-drawer-trigger"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="lessons-catalog-drawer"
          >
            <svg
              className="lessons-drawer-icon"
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
              <path d="M4 5.5h12M4 10h12M4 14.5h8" />
            </svg>
            <span className="lessons-drawer-label">{triggerLabel}</span>
            {hasActiveFilters && (
              <span className="lessons-filter-dot" aria-label="Đang bật bộ lọc" />
            )}
            <svg
              className="lessons-drawer-chevron"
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
              <path d="m5.5 7.75 4.5 4.5 4.5-4.5" />
            </svg>
          </button>

          <div
            className="lessons-quick-levels"
            role="group"
            aria-label="Lọc nhanh theo mức độ nhận thức"
          >
            {QUICK_LEVEL_TABS.map((tab) => {
              const active = level === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className="lessons-quick-level-btn"
                  data-tone={tab.id}
                  aria-pressed={active}
                  onClick={() => updateParams({ level: tab.id })}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono lessons-quick-level-count">
                    {levelCounts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lessons-bar-right">
          <span
            className="lessons-mastery-stat font-mono"
            title="Số dạng câu hỏi bạn đã đánh dấu nắm vững"
          >
            ✓ {summary.masteredLessonsCount}/{summary.totalLessons}
          </span>

          {isWideDesktop && (
            <button
              id="lessons-pin-catalog-btn"
              type="button"
              className={`btn btn-sm lessons-pin-btn ${
                isPinnedVisible ? 'btn-active' : 'btn-ghost'
              }`}
              aria-pressed={isPinnedVisible}
              onClick={handleTogglePinCatalog}
              title={
                isPinnedVisible
                  ? 'Bỏ ghim Mục lục và khôi phục thanh điều hướng chính'
                  : 'Ghim Mục lục 20 Dạng bên trái (tự động ẩn thanh điều hướng chính)'
              }
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.75" y="3.5" width="14.5" height="13" rx="2" />
                <path d="M7.5 3.5v13" />
              </svg>
              <span>{isPinnedVisible ? 'Bỏ ghim mục lục' : 'Ghim mục lục'}</span>
            </button>
          )}

          <div className="lessons-bar-arrows" role="group" aria-label="Chuyển dạng nhanh">
            <button
              type="button"
              className="btn-icon lessons-arrow-btn"
              disabled={!prevLesson}
              onClick={() => prevLesson && handleSelectLesson(prevLesson.id)}
              aria-label={
                prevLesson
                  ? `Dạng trước: Dạng ${prevLesson.number}`
                  : 'Không có dạng trước'
              }
              title={prevLesson ? `Dạng trước: Dạng ${prevLesson.number}` : 'Đang ở dạng đầu'}
            >
              <svg
                width="16"
                height="16"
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
            </button>
            <button
              type="button"
              className="btn-icon lessons-arrow-btn"
              disabled={!nextLesson}
              onClick={() => nextLesson && handleSelectLesson(nextLesson.id)}
              aria-label={
                nextLesson
                  ? `Dạng sau: Dạng ${nextLesson.number}`
                  : 'Không có dạng sau'
              }
              title={nextLesson ? `Dạng sau: Dạng ${nextLesson.number}` : 'Đang ở dạng cuối'}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m7.5 5 5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Không gian học bài giảng (1 cột đọc sách thoáng, hoặc 2 cột 256px + bài giảng khi Ghim >= 1280px) */}
      <div
        className={[
          'lessons-workspace',
          isPinnedVisible ? 'lessons-workspace--pinned' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {isPinnedVisible && (
          <aside
            className="lessons-pinned-rail"
            aria-label="Mục lục 20 dạng câu hỏi đã ghim"
          >
            <div className="lessons-pinned-head">
              <span className="lessons-pinned-title">Mục lục 20 Dạng</span>
              <button
                type="button"
                className="lessons-pinned-close"
                onClick={handleTogglePinCatalog}
                aria-label="Bỏ ghim mục lục"
                title="Bỏ ghim mục lục"
              >
                ×
              </button>
            </div>
            <LessonFilterBar
              compact
              inputId="lesson-search-pinned"
              level={level}
              genre={genre}
              query={query}
              levelCounts={levelCounts}
              genreCounts={genreCounts}
              matchedCount={filteredLessons.length}
              totalCount={lessons.length}
              onLevelChange={(nextLevel) => updateParams({ level: nextLevel })}
              onGenreChange={(nextGenre) => updateParams({ genre: nextGenre })}
              onQueryChange={(nextQuery) => updateParams({ q: nextQuery })}
              onReset={handleResetFilters}
            />
            <div className="lessons-pinned-scroll">
              <LessonList
                lessons={filteredLessons}
                activeLessonId={activeLesson?.id}
                masteredLessonIds={progress.masteredLessons}
                groupByLevel={groupByLevel}
                onSelectLesson={handleSelectLesson}
                onResetFilters={handleResetFilters}
              />
            </div>
          </aside>
        )}

        <div className="lessons-detail-column">
          {activeLesson ? (
            <LessonDetail
              lesson={activeLesson}
              prevLesson={prevLesson}
              nextLesson={nextLesson}
              viewMode={viewMode}
              isMastered={isLessonMastered(activeLesson.id)}
              onViewModeChange={(nextView) => updateParams({ view: nextView })}
              onToggleMastered={() => toggleMasteredLesson(activeLesson.id)}
              onSelectLesson={handleSelectLesson}
            />
          ) : (
            <div className="paper-card lesson-empty-state">
              <h1 className="lesson-detail-title">
                Chưa có dạng câu hỏi khớp bộ lọc
              </h1>
              <p className="text-secondary">
                Hãy xóa bộ lọc hoặc nhập từ khóa ngắn hơn để mở lại toàn bộ 20 dạng
                câu hỏi Đọc hiểu Ngữ văn 12 TP.HCM.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleResetFilters}
              >
                Hiện toàn bộ 20 dạng
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Ngăn kéo trượt (Desktop Side Drawer / Mobile Bottom Sheet) chọn & lọc 20 Dạng */}
      <SlideOverDrawer
        id="lessons-catalog-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        size="md"
        title="Mục lục 20 Dạng câu hỏi"
        subtitle={`Đã nắm vững ${summary.masteredLessonsCount}/${summary.totalLessons} dạng · Ma trận Sở GD&ĐT TP.HCM`}
        headerExtra={
          isWideDesktop && !isPinnedVisible ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleTogglePinCatalog}
            >
              Ghim trái
            </button>
          ) : null
        }
      >
        <div className="lessons-drawer-content">
          <LessonFilterBar
            inputId="lesson-search-drawer"
            level={level}
            genre={genre}
            query={query}
            levelCounts={levelCounts}
            genreCounts={genreCounts}
            matchedCount={filteredLessons.length}
            totalCount={lessons.length}
            onLevelChange={(nextLevel) => updateParams({ level: nextLevel })}
            onGenreChange={(nextGenre) => updateParams({ genre: nextGenre })}
            onQueryChange={(nextQuery) => updateParams({ q: nextQuery })}
            onReset={handleResetFilters}
          />

          <LessonList
            lessons={filteredLessons}
            activeLessonId={activeLesson?.id}
            masteredLessonIds={progress.masteredLessons}
            groupByLevel={groupByLevel}
            onSelectLesson={handleSelectLesson}
            onResetFilters={handleResetFilters}
          />
        </div>
      </SlideOverDrawer>
    </div>
  );
}
