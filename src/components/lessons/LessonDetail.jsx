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
} from '../../utils/vietnameseText.js';

/**
 * Khung chi tiết học thuật của từng Dạng câu hỏi (Dạng 1 → Dạng 20):
 * - Dấu hiệu nhận diện trong đề
 * - Hộp Công thức điền khuyết tương tác (nhấn [vùng điền])
 * - Bảng phân nhánh con (`subCases`)
 * - So sánh song song Đạt trọn điểm vs Mất điểm oan + Mực đỏ giám khảo
 * - Bẫy thường gặp (`pitfalls`)
 * - Liên kết thẳng tới Đề mẫu áp dụng (`relatedExamIds`)
 */
export default function LessonDetail({
  lesson,
  prevLesson,
  nextLesson,
  isMastered = false,
  onToggleMastered,
  onSelectLesson,
  onBackToList,
}) {
  if (!lesson) return null;

  const genreMeta = GENRE_META[lesson.genre] ?? GENRE_META.chung;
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

  return (
    <article
      id="lesson-detail-panel"
      className="editorial-stack editorial-stack--lg lesson-detail"
      aria-labelledby="lesson-detail-heading"
    >
      {/* 1. Đầu mục Dạng bài & Dấu hiệu nhận diện */}
      <header className="paper-card editorial-stack">
        <div className="lesson-detail-topbar">
          <div className="lesson-detail-badges">
            <span className="lesson-number-chip font-mono">
              Dạng {formatLessonNumber(lesson.number)} / 20
            </span>
            <ScorePill
              tone={lesson.level}
              points={lesson.targetScore}
              showLevelLabel
            />
            <span className="meta-tag font-mono">{lesson.timeBudget}</span>
            <span className="meta-tag">{genreMeta.fullLabel}</span>
          </div>

          <div className="lesson-detail-nav-btns">
            {onBackToList && (
              <button
                type="button"
                className="btn btn-ghost btn-sm lesson-mobile-back-btn"
                onClick={onBackToList}
              >
                ↑ Danh sách
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!prevLesson}
              onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
              aria-label={
                prevLesson
                  ? `Dạng trước: Dạng ${prevLesson.number}`
                  : 'Không có dạng trước'
              }
            >
              ← Dạng trước
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!nextLesson}
              onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
              aria-label={
                nextLesson
                  ? `Dạng sau: Dạng ${nextLesson.number}`
                  : 'Không có dạng sau'
              }
            >
              Dạng sau →
            </button>
          </div>
        </div>

        <div className="lesson-title-mastery-row">
          <h2 id="lesson-detail-heading" className="lesson-detail-title">
            Dạng {lesson.number}: {lesson.title}
          </h2>
          {onToggleMastered && (
            <button
              type="button"
              className={`btn btn-sm mastery-toggle-btn ${
                isMastered ? 'btn-active' : 'btn-secondary'
              }`}
              aria-pressed={isMastered}
              onClick={onToggleMastered}
            >
              {isMastered ? '✓ Đã nắm vững' : '○ Đánh dấu đã nắm vững'}
            </button>
          )}
        </div>

        <div className="lesson-cues-box">
          <h3 className="lesson-section-subtitle">
            Dấu hiệu nhận diện nhanh trong đề thi
          </h3>
          <ul className="bullet-list">
            {lesson.recognitionCues.map((cue, idx) => (
              <li key={idx}>{cue}</li>
            ))}
          </ul>
        </div>
      </header>

      {/* 2. Hộp Công thức điền khuyết tương tác */}
      <FormulaBox
        key={lesson.id}
        title={`Công thức điền khuyết — Dạng ${lesson.number}`}
        subtitle="Nhấn vào từng ô [vùng điền] màu xanh ngọc để mở gợi ý và ví dụ thay thế trực tiếp."
        totalScore={lesson.targetScore}
        tone={lesson.level}
        steps={lesson.formulaSteps}
      />

      {/* 3. Bảng phân nhánh con (`subCases`) */}
      {subCases.length > 0 && (
        <section
          className="paper-card subcases-card"
          aria-labelledby="lesson-subcases-heading"
        >
          <div className="subcases-header">
            <div>
              <span className="section-kicker">Bảng phân nhánh học thuật</span>
              <h3 id="lesson-subcases-heading" className="subcases-title">
                Phân loại &amp; đặc trưng từng nhánh áp dụng ({subCases.length} nhánh)
              </h3>
            </div>
            <ScorePill label={`${subCases.length} nhánh`} tone="neutral" size="sm" />
          </div>

          <div className="subcases-table-wrap">
            <table className="editorial-table">
              <thead>
                <tr>
                  <th scope="col" className="editorial-table-col-name">
                    Phân loại / Nhánh con
                  </th>
                  <th scope="col">Đặc trưng nhận diện &amp; Tác dụng ăn điểm</th>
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
                    <td data-label="Đặc trưng & Tác dụng" className="editorial-table-effect">
                      <p>{sc.effect}</p>
                      {sc.example && (
                        <p className="subcase-example">
                          <strong>Ví dụ:</strong> {sc.example}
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

      {/* 4. Khối So sánh song song "Bài đạt trọn điểm vs Bài mất điểm oan" + Mực đỏ giám khảo */}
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

      {/* 5. Bẫy thường gặp gây mất điểm oan */}
      <CollapsibleSection
        key={`pit-${lesson.id}`}
        title="Bẫy thường gặp gây mất điểm oan"
        subtitle={`${lesson.pitfalls.length} điểm giám khảo hay trừ khi chấm Dạng ${lesson.number}`}
        defaultOpen
        badge={<ScorePill label="Cảnh báo" tone="vermilion" size="sm" />}
      >
        <ul className="bullet-list">
          {lesson.pitfalls.map((pitfall, idx) => (
            <li key={idx}>{pitfall}</li>
          ))}
        </ul>
      </CollapsibleSection>

      {/* 6. Liên kết thẳng tới các Đề mẫu có áp dụng dạng này */}
      {relatedExams.length > 0 && (
        <section
          className="paper-card editorial-stack"
          aria-labelledby="lesson-related-exams-heading"
        >
          <div className="subcases-header">
            <div>
              <span className="section-kicker">Thực chiến trên ngữ liệu thật</span>
              <h3 id="lesson-related-exams-heading" className="subcases-title">
                Đề mẫu có áp dụng Dạng {lesson.number} ({relatedExams.length} đề)
              </h3>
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
                    <ScorePill
                      label={groupMeta?.shortLabel ?? exam.group}
                      tone={groupMeta?.tone ?? 'neutral'}
                      size="sm"
                    />
                    <span className="meta-tag font-mono">{exam.wordCount} chữ</span>
                  </div>
                  <h4 className="related-exam-title">{exam.title}</h4>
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
    </article>
  );
}
