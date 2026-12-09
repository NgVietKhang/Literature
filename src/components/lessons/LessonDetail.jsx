import { Link } from 'react-router-dom';
import { getExamById } from '../../data/index.js';
import {
  CollapsibleSection,
  ComparisonSplit,
  FormulaBox,
  ScorePill,
} from '../ui/index.js';
import {
  EXAM_GROUP_META,
  formatLessonNumber,
  GENRE_META,
  LEVEL_META,
} from '../../utils/vietnameseText.js';

const LEVEL_INLINE_TONE = {
  'nhan-biet': 'meta-inline-item--jade',
  'thong-hieu': 'meta-inline-item--ochre',
  'van-dung': 'meta-inline-item--vermilion',
};

/**
 * Khung bài giảng chuẩn sách học thuật (Warm Editorial 2.0):
 * - Chiều rộng đọc tối ưu (max-width: 78ch), 1 dòng metadata tinh gọn + nút Đã nắm vững
 * - Công tắc Học sâu (Đủ 6 phần) ↔ Xem nhanh (Công thức & Bẫy) đồng bộ ?view=quick
 * - Mini TOC nhẹ điều hướng trong bài khi ở chế độ Học sâu
 * - Bảng subCases thoáng (28% / 72%), FormulaBox 2.0, ComparisonSplit 2.0
 */
export default function LessonDetail({
  lesson,
  prevLesson,
  nextLesson,
  isMastered = false,
  viewMode = 'deep',
  onViewModeChange,
  onToggleMastered,
  onSelectLesson,
}) {
  if (!lesson) return null;

  const isQuickView = viewMode === 'quick';
  const genreMeta = GENRE_META[lesson.genre] ?? GENRE_META.chung;
  const levelMeta = LEVEL_META[lesson.level] ?? LEVEL_META['nhan-biet'];
  const levelToneClass = LEVEL_INLINE_TONE[lesson.level] ?? '';
  const subCases = lesson.subCases ?? [];

  const relatedExams = (lesson.relatedExamIds ?? [])
    .map((examId) => {
      const exam = getExamById(examId);
      if (!exam) return null;
      const matchingQuestions = exam.questions.filter((q) =>
        q.linkedLessonIds.includes(lesson.id),
      );
      return { exam, matchingQuestions };
    })
    .filter(Boolean);

  const tocItems = [
    { id: 'lesson-sec-cues', label: 'Nhận diện' },
    { id: 'lesson-sec-formula', label: 'Công thức' },
    ...(subCases.length > 0
      ? [{ id: 'lesson-sec-subcases', label: `Phân nhánh (${subCases.length})` }]
      : []),
    { id: 'lesson-sec-comparison', label: 'So sánh bài mẫu' },
    { id: 'lesson-sec-pitfalls', label: 'Bẫy mất điểm' },
    ...(relatedExams.length > 0
      ? [{ id: 'lesson-sec-exams', label: `Đề mẫu (${relatedExams.length})` }]
      : []),
  ];

  const handleJumpToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="lesson-detail-panel"
      className="lesson-detail"
      aria-labelledby="lesson-detail-heading"
    >
      {/* Đầu mục bài giảng tinh gọn (1 dòng metadata + H1 + công tắc chế độ đọc & nắm vững) */}
      <header className="lesson-header">
        <div className="meta-inline lesson-meta-line">
          <span className="font-mono lesson-meta-num">
            Dạng {formatLessonNumber(lesson.number)}/20
          </span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span className={levelToneClass}>{levelMeta.label}</span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span className="font-mono">{lesson.targetScore}</span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span className="font-mono">{lesson.timeBudget}</span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span>{genreMeta.fullLabel}</span>
        </div>

        <h1 id="lesson-detail-heading" className="lesson-detail-title">
          Dạng {lesson.number}: {lesson.title}
        </h1>

        <div className="lesson-header-controls">
          {onViewModeChange && (
            <div
              className="segmented-tabs lesson-view-switch"
              role="group"
              aria-label="Chế độ đọc bài giảng"
            >
              <button
                type="button"
                id="lesson-mode-deep"
                className="segmented-tab"
                aria-pressed={!isQuickView}
                onClick={() => onViewModeChange('deep')}
              >
                Học sâu (Đủ 6 phần)
              </button>
              <button
                type="button"
                id="lesson-mode-quick"
                className="segmented-tab"
                aria-pressed={isQuickView}
                onClick={() => onViewModeChange('quick')}
              >
                Xem nhanh (Công thức &amp; Bẫy)
              </button>
            </div>
          )}

          {onToggleMastered && (
            <button
              type="button"
              id="lesson-mastery-toggle"
              className={`btn btn-sm lesson-mastery-btn ${
                isMastered ? 'btn-active' : 'btn-secondary'
              }`}
              aria-pressed={isMastered}
              onClick={onToggleMastered}
            >
              {isMastered ? '✓ Đã nắm vững' : '○ Đánh dấu đã nắm vững'}
            </button>
          )}
        </div>

        {/* Mini TOC nhẹ khi ở chế độ Học sâu */}
        {!isQuickView && (
          <nav className="lesson-mini-toc" aria-label="Mục lục nhanh trong bài">
            {tocItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lesson-mini-toc-link"
                onClick={() => handleJumpToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* 1. Dấu hiệu nhận diện (chỉ hiện trong chế độ Học sâu) */}
      {!isQuickView && (
        <section
          id="lesson-sec-cues"
          className="lesson-section lesson-cues-section"
          aria-labelledby="lesson-cues-heading"
        >
          <h2 id="lesson-cues-heading" className="lesson-section-heading">
            Dấu hiệu nhận diện nhanh trong đề thi
          </h2>
          <ul className="bullet-list lesson-cues-list">
            {lesson.recognitionCues.map((cue, idx) => (
              <li key={idx}>{cue}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 2. Hộp Công thức điền khuyết 2.0 (hiện ở cả 2 chế độ) */}
      <div id="lesson-sec-formula" className="lesson-section">
        <FormulaBox
          key={lesson.id}
          title={`Công thức điền khuyết — Dạng ${lesson.number}`}
          subtitle="Bấm vào từng vùng điền để xem gợi ý, hoặc bật “Điền sẵn ví dụ” để xem câu hoàn chỉnh."
          totalScore={lesson.targetScore}
          tone={lesson.level}
          steps={lesson.formulaSteps}
        />
      </div>

      {/* 3. Bảng phân nhánh con (`subCases` — chế độ Học sâu) */}
      {!isQuickView && subCases.length > 0 && (
        <section
          id="lesson-sec-subcases"
          className="paper-card lesson-section subcases-card"
          aria-labelledby="lesson-subcases-heading"
        >
          <div className="subcases-header">
            <div>
              <span className="section-kicker">Bảng phân nhánh học thuật</span>
              <h2 id="lesson-subcases-heading" className="subcases-title">
                Phân loại &amp; đặc trưng từng nhánh áp dụng
              </h2>
            </div>
            <span className="meta-inline font-mono">{subCases.length} nhánh</span>
          </div>

          <div className="subcases-table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th scope="col" className="editorial-table-col-name">
                    Phân loại / Nhánh con
                  </th>
                  <th scope="col" className="editorial-table-col-effect">
                    Đặc trưng nhận diện &amp; Tác dụng ăn điểm
                  </th>
                </tr>
              </thead>
              <tbody>
                {subCases.map((sc, idx) => (
                  <tr key={`${sc.name}-${idx}`}>
                    <td data-label="Phân loại" className="editorial-table-name">
                      <span className="subcase-idx font-mono">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{sc.name}</span>
                    </td>
                    <td
                      data-label="Đặc trưng & Tác dụng"
                      className="editorial-table-effect"
                    >
                      <p className="subcase-effect-text">{sc.effect}</p>
                      {sc.example && (
                        <p className="subcase-example">
                          <span className="subcase-example-label">Ví dụ</span>
                          <span className="subcase-example-quote">
                            {sc.example}
                          </span>
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 4. Khối So sánh song song 2.0 (chế độ Học sâu) */}
      {!isQuickView && (
        <div id="lesson-sec-comparison" className="lesson-section">
          <ComparisonSplit
            key={`cmp-${lesson.id}`}
            title={`So sánh bài làm — Dạng ${lesson.number}`}
            context={lesson.workedExample.context}
            question={lesson.workedExample.question}
            fullScoreAnswer={lesson.workedExample.fullScoreAnswer}
            weakAnswer={lesson.workedExample.weakAnswer}
            weakDiagnosis={lesson.workedExample.weakDiagnosis}
            weakHighlights={lesson.workedExample.weakHighlights}
            targetScore={lesson.targetScore}
            defaultRedInk
          />
        </div>
      )}

      {/* 5. Bẫy thường gặp gây mất điểm oan (hiện ở cả 2 chế độ) */}
      <div id="lesson-sec-pitfalls" className="lesson-section">
        <CollapsibleSection
          key={`pit-${lesson.id}`}
          title="Bẫy thường gặp gây mất điểm oan"
          subtitle={`${lesson.pitfalls.length} điểm giám khảo hay trừ khi chấm Dạng ${lesson.number}`}
          defaultOpen
          badge={<ScorePill label="Cảnh báo" tone="vermilion" size="sm" />}
        >
          <ul className="bullet-list lesson-pitfalls-list">
            {lesson.pitfalls.map((pitfall, idx) => (
              <li key={idx}>{pitfall}</li>
            ))}
          </ul>
        </CollapsibleSection>
      </div>

      {/* Gợi ý mở đủ 6 phần khi đang ở chế độ Xem nhanh */}
      {isQuickView && onViewModeChange && (
        <div className="lesson-quick-expand">
          <p className="lesson-quick-expand-text">
            Đang ở chế độ <strong>Xem nhanh</strong> (chỉ hiện Công thức &amp; Bẫy).
            Muốn xem thêm dấu hiệu nhận diện, bảng phân nhánh, so sánh bài mẫu và đề
            áp dụng?
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onViewModeChange('deep')}
          >
            Chuyển sang Học sâu (Đủ 6 phần) →
          </button>
        </div>
      )}

      {/* 6. Liên kết thẳng tới các Đề mẫu có áp dụng dạng này (chế độ Học sâu) */}
      {!isQuickView && relatedExams.length > 0 && (
        <section
          id="lesson-sec-exams"
          className="paper-card lesson-section editorial-stack"
          aria-labelledby="lesson-related-exams-heading"
        >
          <div className="subcases-header">
            <div>
              <span className="section-kicker">Thực chiến trên ngữ liệu thật</span>
              <h2 id="lesson-related-exams-heading" className="subcases-title">
                Đề mẫu có áp dụng Dạng {lesson.number} ({relatedExams.length} đề)
              </h2>
            </div>
            <Link to="/de-mau" className="btn btn-ghost btn-sm">
              Xem đủ 9 đề →
            </Link>
          </div>

          <div className="related-exams-grid">
            {relatedExams.map(({ exam, matchingQuestions }) => {
              const groupMeta = EXAM_GROUP_META[exam.group];
              const firstQ = matchingQuestions[0];
              const targetUrl = firstQ
                ? `/de-mau/${exam.id}?cau=${firstQ.number}`
                : `/de-mau/${exam.id}`;
              return (
                <Link key={exam.id} to={targetUrl} className="related-exam-card">
                  <div className="related-exam-top">
                    <span className="related-exam-group">
                      {groupMeta?.shortLabel ?? exam.group}
                    </span>
                    <span className="related-exam-words font-mono">
                      {exam.wordCount} chữ
                    </span>
                  </div>
                  <h3 className="related-exam-title">{exam.title}</h3>
                  <p className="related-exam-sub">{exam.subGenre}</p>
                  {matchingQuestions.length > 0 && (
                    <div className="related-exam-questions">
                      {matchingQuestions.map((q) => (
                        <ScorePill
                          key={q.number}
                          label={`Câu ${q.number}`}
                          points={q.points}
                          tone={q.level}
                          size="sm"
                        />
                      ))}
                    </div>
                  )}
                  <span className="related-exam-cta">
                    Soi ngữ liệu &amp; ba-rem →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Thanh chuyển Dạng trước / Dạng sau cuối bài */}
      <nav className="lesson-pager" aria-label="Chuyển dạng câu hỏi kế tiếp">
        {prevLesson ? (
          <button
            type="button"
            className="lesson-pager-btn lesson-pager-btn--prev"
            onClick={() => onSelectLesson(prevLesson.id)}
          >
            <span className="lesson-pager-kicker font-mono">
              ← Dạng {formatLessonNumber(prevLesson.number)}
            </span>
            <span className="lesson-pager-title">{prevLesson.title}</span>
          </button>
        ) : (
          <div className="lesson-pager-spacer" />
        )}

        {nextLesson ? (
          <button
            type="button"
            className="lesson-pager-btn lesson-pager-btn--next"
            onClick={() => onSelectLesson(nextLesson.id)}
          >
            <span className="lesson-pager-kicker font-mono">
              Dạng {formatLessonNumber(nextLesson.number)} →
            </span>
            <span className="lesson-pager-title">{nextLesson.title}</span>
          </button>
        ) : (
          <div className="lesson-pager-spacer" />
        )}
      </nav>
    </article>
  );
}
