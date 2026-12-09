import { useMemo, useRef } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import LessonDetail from '../components/lessons/LessonDetail.jsx';
import LessonFilterBar from '../components/lessons/LessonFilterBar.jsx';
import LessonList from '../components/lessons/LessonList.jsx';
import { ScorePill } from '../components/ui/index.js';
import { lessons } from '../data/index.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';
import {
  GENRE_META,
  LEVEL_META,
  matchesVietnameseQuery,
} from '../utils/vietnameseText.js';

const VALID_LEVELS = new Set(['all', 'nhan-biet', 'thong-hieu', 'van-dung']);
const VALID_GENRES = new Set(['all', 'truyen', 'tho', 'nlxh', 'chung']);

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
  const listTopRef = useRef(null);
  const { progress, summary, isLessonMastered, toggleMasteredLesson } =
    useStudyProgress();

  const rawLevel = searchParams.get('level') ?? 'all';
  const rawGenre = searchParams.get('genre') ?? 'all';
  const query = searchParams.get('q') ?? '';

  const level = VALID_LEVELS.has(rawLevel) ? rawLevel : 'all';
  const genre = VALID_GENRES.has(rawGenre) ? rawGenre : 'all';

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

  const updateFilterParams = (nextValues) => {
    const params = new URLSearchParams(searchParams);
    for (const [key, val] of Object.entries(nextValues)) {
      if (!val || val === 'all') {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    }
    setSearchParams(params, { replace: true });
  };

  const handleSelectLesson = (nextId) => {
    const qs = searchParams.toString();
    navigate(qs ? `/dang-bai/${nextId}?${qs}` : `/dang-bai/${nextId}`);

    if (window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        document
          .getElementById('lesson-detail-panel')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleResetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const handleBackToList = () => {
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const groupByLevel = level === 'all' && query.trim() === '';

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">Thư viện Kiến thức nền tảng • 20 Dạng chuẩn Sở TP.HCM</div>
            <h1 className="page-title">Thư viện 20 Dạng câu hỏi Đọc hiểu</h1>
            <p className="page-subtitle">
              Trọn bộ 10 dạng Nhận biết (1,0đ), 7 dạng Thông hiểu (2,0đ) và 3 dạng Vận dụng Câu 5
              (2,0đ) kèm công thức điền khuyết tương tác, bảng phân nhánh và đối chiếu bài đạt trọn
              điểm với bài mất điểm oan.
            </p>
            <div className="page-header-meta">
              <ScorePill label="Nhận biết" points="10 dạng" tone="nhan-biet" size="sm" />
              <ScorePill label="Thông hiểu" points="7 dạng" tone="thong-hieu" size="sm" />
              <ScorePill label="Vận dụng" points="3 dạng" tone="van-dung" size="sm" />
              <ScorePill
                label="Đã nắm vững"
                points={`${summary.masteredLessonsCount}/${summary.totalLessons}`}
                tone={summary.masteredLessonsCount > 0 ? 'jade' : 'neutral'}
                size="sm"
              />
            </div>
          </div>
        </div>
      </header>

      <div ref={listTopRef}>
        <LessonFilterBar
          level={level}
          genre={genre}
          query={query}
          levelCounts={levelCounts}
          genreCounts={genreCounts}
          matchedCount={filteredLessons.length}
          totalCount={lessons.length}
          onLevelChange={(nextLevel) => updateFilterParams({ level: nextLevel })}
          onGenreChange={(nextGenre) => updateFilterParams({ genre: nextGenre })}
          onQueryChange={(nextQuery) => updateFilterParams({ q: nextQuery })}
          onReset={handleResetFilters}
        />
      </div>

      <div className="lessons-workspace">
        <aside className="lessons-rail" aria-label="Mục lục các dạng câu hỏi">
          <LessonList
            lessons={filteredLessons}
            activeLessonId={activeLesson?.id}
            masteredLessonIds={progress.masteredLessons}
            groupByLevel={groupByLevel}
            onSelectLesson={handleSelectLesson}
            onResetFilters={handleResetFilters}
          />
        </aside>

        <div className="lessons-detail-column">
          {activeLesson ? (
            <LessonDetail
              lesson={activeLesson}
              prevLesson={prevLesson}
              nextLesson={nextLesson}
              isMastered={isLessonMastered(activeLesson.id)}
              onToggleMastered={() => toggleMasteredLesson(activeLesson.id)}
              onSelectLesson={handleSelectLesson}
              onBackToList={handleBackToList}
            />
          ) : (
            <div className="paper-card lesson-list-empty">
              <h3>Chưa có dạng bài để hiển thị</h3>
              <p className="text-secondary">
                Hãy xóa bộ lọc hoặc nhập từ khóa khác để duyệt lại toàn bộ 20 dạng câu hỏi.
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
    </div>
  );
}
