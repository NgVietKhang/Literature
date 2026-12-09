import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getLessonById,
  getVietnameseTopicById,
} from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import {
  formatLessonNumber,
  LEVEL_META,
  VIETNAMESE_TOPIC_LABELS,
} from '../../utils/vietnameseText.js';

const STUDY_STAGES = [
  {
    step: 1,
    label: 'Tự nghĩ',
    desc: 'Ẩn đáp án để tự nhẩm hướng làm bài',
  },
  {
    step: 2,
    label: 'Gợi ý',
    desc: 'Mở hướng dẫn công thức & bài giảng liên kết',
  },
  {
    step: 3,
    label: 'Từng lớp',
    desc: 'Lật lần lượt từng lớp ý ba-rem 0,25đ / 0,5đ',
  },
  {
    step: 4,
    label: 'Trọn đáp án',
    desc: 'Hiện đủ lớp ý ăn điểm & bẫy giám khảo',
  },
];

function formatPointVN(points) {
  if (typeof points !== 'number' || Number.isNaN(points)) return '';
  const fixed = Number.isInteger(points)
    ? points.toFixed(1)
    : Number.isInteger(points * 10)
      ? points.toFixed(1)
      : points.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

/**
 * Tô vàng các từ khóa ăn điểm (`keywords`) ngay trong văn bản đáp án mẫu.
 * Sắp xếp từ khóa dài trước để tránh cắt vụn cụm từ lồng nhau.
 */
function highlightKeywords(text, keywords = [], enabled = false) {
  if (!enabled || !keywords || keywords.length === 0) return text;

  const uniqueSorted = Array.from(
    new Set(keywords.map((kw) => kw?.trim()).filter(Boolean)),
  ).sort((a, b) => b.length - a.length);

  if (uniqueSorted.length === 0) return text;

  const escaped = uniqueSorted.map((kw) =>
    kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark key={idx} className="keyword-highlight">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function getDefaultQuestionState() {
  return {
    stage: 1, // 1 | 2 | 3 | 4
    revealedIds: [],
  };
}

function areAnchorListsEqual(a = [], b = []) {
  if (a.length === 0 || a.length !== b.length) return false;
  return a.every((id) => b.includes(id));
}

function countDraftWords(text) {
  const trimmed = text?.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Thẻ câu hỏi & ba-rem đã làm phẳng theo chuẩn Warm Editorial 2.0:
 * - Đầu mục gọn 1 dòng metadata + tối đa 1 nhãn Phụ lục 6
 * - Thanh tiến trình 4 bước mảnh + 1 nút hành động chính nổi bật theo nấc
 * - Các lớp ý tách nhau bằng đường kẻ mảnh, ghi chú giám khảo thanh thoát
 */
function QuestionRubricCard({
  question,
  qState,
  showKeywords,
  activeAnchorIds,
  activeSegmentId,
  checkedSegmentSet,
  onToggleSelfGradeSegment,
  questionDraft = '',
  onSaveDraft,
  onSetStage,
  onRevealNextLayer,
  onToggleSegment,
  onInspectSegment,
  onClearAnchors,
  isAllView = false,
}) {
  const [showDraftBox, setShowDraftBox] = useState(
    () => Boolean(questionDraft && questionDraft.trim().length > 0),
  );

  const levelMeta = LEVEL_META[question.level];
  const segments = question.rubricSegments ?? [];
  const revealedSet = new Set(qState.revealedIds);
  const revealedCount = segments.filter((seg) => revealedSet.has(seg.id)).length;
  const revealedPoints = segments.reduce(
    (sum, seg) => (revealedSet.has(seg.id) ? sum + seg.points : sum),
    0,
  );
  const nextLockedSegment = segments.find((seg) => !revealedSet.has(seg.id));
  const draftWordCount = countDraftWords(questionDraft);

  const linkedLessons = useMemo(
    () =>
      (question.linkedLessonIds ?? [])
        .map((id) => getLessonById(id))
        .filter(Boolean),
    [question.linkedLessonIds],
  );

  const vietnameseTopic = useMemo(
    () =>
      question.hasVietnameseTopic
        ? getVietnameseTopicById(question.hasVietnameseTopic)
        : null,
    [question.hasVietnameseTopic],
  );

  const showHint = qState.stage >= 2;
  const showLayersArea = qState.stage >= 3;
  const showMistakesBox =
    qState.stage >= 4 || (segments.length > 0 && revealedCount === segments.length);

  return (
    <article
      id={`exam-question-${question.number}`}
      className="paper-card rubric-question-card"
      data-level={question.level}
    >
      {/* Đầu mục câu hỏi gọn — tối đa 1 nhãn phụ */}
      <header className="rubric-question-header">
        <div className="rubric-question-meta-row">
          <span className="rubric-q-badge font-mono">Câu {question.number}</span>
          <span className="meta-inline rubric-q-meta">
            <span className="rubric-level-text" data-level={question.level}>
              {levelMeta?.label ?? question.level}
            </span>
            <span className="font-mono">{formatPointVN(question.points)}</span>
            <span className="font-mono">{segments.length} lớp ý</span>
          </span>
        </div>

        {vietnameseTopic && (
          <Link
            to={`/tieng-viet/${vietnameseTopic.id}`}
            className="rubric-vn-link"
            title={`Mở chuyên đề Tiếng Việt: ${vietnameseTopic.title}`}
          >
            Phụ lục 6: {VIETNAMESE_TOPIC_LABELS[vietnameseTopic.id] ?? vietnameseTopic.shortTitle} ↗
          </Link>
        )}
      </header>

      <h3 className="rubric-question-prompt">{question.prompt}</h3>

      {/* Khung ghi nháp thu gọn thành 1 nút nhấn nhẹ ngay dưới đề câu hỏi */}
      {onSaveDraft && (
        <div className="rubric-draft-wrap">
          <div className="rubric-draft-head">
            <button
              type="button"
              className="rubric-draft-toggle"
              onClick={() => setShowDraftBox((prev) => !prev)}
              aria-expanded={showDraftBox}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13.5 3.5a2.1 2.1 0 0 1 3 3L7 16l-4 1 1-4 9.5-9.5Z" />
              </svg>
              <span>
                {showDraftBox
                  ? 'Ẩn khung ghi nháp'
                  : draftWordCount > 0
                    ? `Xem bản nháp Câu ${question.number} (${draftWordCount} chữ)`
                    : `Ghi nháp tự trả lời Câu ${question.number}`}
              </span>
            </button>

            {draftWordCount > 0 && (
              <span className="rubric-draft-saved">✓ Đã tự động lưu</span>
            )}
          </div>

          {showDraftBox && (
            <textarea
              className="exams-draft-textarea"
              rows={question.number === 5 ? 5 : 3}
              value={questionDraft}
              onChange={(e) => onSaveDraft(question.number, e.target.value)}
              placeholder={`Tự viết câu trả lời nháp cho Câu ${question.number} trước khi đối chiếu ba-rem...`}
            />
          )}
        </div>
      )}

      {/* Thanh tiến trình 4 bước mảnh (thay 4 hộp nút nặng nề) */}
      <div className="ladder-bar">
        <div
          className="ladder-track"
          role="group"
          aria-label={`Lộ trình tự học 4 bước cho Câu ${question.number}`}
        >
          {STUDY_STAGES.map((item) => {
            const isCurrent = qState.stage === item.step;
            const isCompleted = qState.stage > item.step;

            return (
              <button
                key={item.step}
                type="button"
                className="ladder-step"
                data-active={isCurrent ? 'true' : 'false'}
                data-completed={isCompleted ? 'true' : 'false'}
                aria-pressed={isCurrent}
                title={item.desc}
                onClick={() => onSetStage(question, item.step)}
              >
                <span className="ladder-step-dot font-mono" aria-hidden="true">
                  {isCompleted ? '✓' : item.step}
                </span>
                <span className="ladder-step-name">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1 nút hành động chính nổi bật nhất theo từng nấc */}
        <div className="ladder-primary-row">
          {qState.stage === 1 && (
            <>
              <p className="ladder-stage-note">
                Đối chiếu ngữ liệu bên trái và tự nhẩm đủ{' '}
                <strong>{segments.length} lớp ý</strong> (
                <span className="font-mono">{formatPointVN(question.points)}</span>).
              </p>
              <div className="ladder-stage-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onSetStage(question, 2)}
                >
                  Xem gợi ý công thức →
                </button>
                <button
                  type="button"
                  className="rubric-text-link"
                  onClick={() => onSetStage(question, 4)}
                >
                  Mở trọn đáp án
                </button>
              </div>
            </>
          )}

          {qState.stage === 2 && (
            <>
              <p className="ladder-stage-note">
                Đã sẵn sàng đối chiếu? Lật từng lớp ba-rem để tự kiểm tra ý.
              </p>
              <div className="ladder-stage-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onSetStage(question, 3)}
                >
                  Lật lớp ý 1 (+{formatPointVN(segments[0]?.points ?? 0)}) →
                </button>
                <button
                  type="button"
                  className="rubric-text-link"
                  onClick={() => onSetStage(question, 4)}
                >
                  Mở trọn đáp án
                </button>
              </div>
            </>
          )}

          {qState.stage === 3 && (
            <>
              <span className="ladder-meter font-mono">
                Đã mở {revealedCount}/{segments.length} lớp ({formatPointVN(revealedPoints)} /{' '}
                {formatPointVN(question.points)})
              </span>
              <div className="ladder-stage-actions">
                {nextLockedSegment ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onRevealNextLayer(question)}
                    >
                      Lật lớp tiếp theo (+{formatPointVN(nextLockedSegment.points)}) →
                    </button>
                    <button
                      type="button"
                      className="rubric-text-link"
                      onClick={() => onSetStage(question, 4)}
                    >
                      Mở hết
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="rubric-text-link"
                    onClick={() => onSetStage(question, 1)}
                  >
                    Thu gọn về Bước 1
                  </button>
                )}
              </div>
            </>
          )}

          {qState.stage === 4 && (
            <>
              <span className="ladder-meter ladder-meter--done font-mono">
                Trọn đáp án · {segments.length}/{segments.length} lớp ({formatPointVN(question.points)})
              </span>
              <div className="ladder-stage-actions">
                <button
                  type="button"
                  className="rubric-text-link"
                  onClick={() => onSetStage(question, 1)}
                >
                  Ẩn đáp án để tự luyện lại
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bước 2+: Gợi ý công thức & liên kết bài giảng */}
      {showHint && (
        <section
          className="rubric-hint-section"
          aria-label="Gợi ý công thức và liên kết bài giảng"
        >
          <div className="rubric-section-label">Gợi ý công thức</div>
          <p className="rubric-hint-text">{question.formulaHint}</p>

          {(linkedLessons.length > 0 || vietnameseTopic) && (
            <div className="rubric-link-chips">
              {linkedLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/dang-bai/${lesson.id}`}
                  className="rubric-ref-chip"
                >
                  <span className="font-mono">
                    Dạng {formatLessonNumber(lesson.number)}
                  </span>
                  <span>{lesson.title}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
              {vietnameseTopic && (
                <Link
                  to={`/tieng-viet/${vietnameseTopic.id}`}
                  className="rubric-ref-chip rubric-ref-chip--vermilion"
                >
                  <span>Tiếng Việt: {vietnameseTopic.title}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          )}
        </section>
      )}

      {/* Bước 3 & 4: Danh sách lớp ý ba-rem phẳng (đường kẻ mảnh thay vì hộp lồng hộp) */}
      {showLayersArea && (
        <section
          className="rubric-layers-list"
          aria-label="Các lớp ý ba-rem chấm điểm"
        >
          {segments.map((seg, segIdx) => {
            const isRevealed = revealedSet.has(seg.id);
            const isThisSegmentActive =
              activeSegmentId === seg.id ||
              (seg.passageAnchorIds.length > 0 &&
                areAnchorListsEqual(seg.passageAnchorIds, activeAnchorIds));

            if (!isRevealed) {
              return (
                <button
                  key={seg.id}
                  type="button"
                  className="rubric-seg-locked"
                  onClick={() => onToggleSegment(question, seg.id)}
                >
                  <span className="rubric-seg-locked-left">
                    <span className="rubric-seg-index font-mono">
                      Lớp {segIdx + 1}
                    </span>
                    <span className="rubric-seg-locked-title">
                      {seg.layerLabel}
                    </span>
                  </span>
                  <span className="rubric-seg-locked-right">
                    <span className="rubric-seg-pts font-mono">
                      +{formatPointVN(seg.points)}
                    </span>
                    <span className="rubric-seg-locked-cta">Lật ý →</span>
                  </span>
                </button>
              );
            }

            const isSelfChecked = checkedSegmentSet?.has(seg.id) ?? false;

            return (
              <div
                key={seg.id}
                className="rubric-seg-row"
                data-inspected={isThisSegmentActive ? 'true' : 'false'}
                data-self-checked={isSelfChecked ? 'true' : 'false'}
              >
                <div className="rubric-seg-header">
                  <div className="rubric-seg-title-wrap">
                    <span
                      className="rubric-seg-dot"
                      data-checked={isSelfChecked ? 'true' : 'false'}
                      data-inspected={isThisSegmentActive ? 'true' : 'false'}
                      aria-hidden="true"
                    />
                    <strong className="rubric-seg-label">{seg.layerLabel}</strong>
                  </div>

                  <div className="rubric-seg-header-right">
                    <span className="rubric-seg-pts font-mono">
                      +{formatPointVN(seg.points)}
                    </span>
                    {!isAllView && qState.stage === 3 && (
                      <button
                        type="button"
                        className="rubric-fold-btn"
                        onClick={() => onToggleSegment(question, seg.id)}
                        title="Úp lại lớp ý này"
                      >
                        Ẩn
                      </button>
                    )}
                  </div>
                </div>

                <p className="rubric-seg-answer">
                  {highlightKeywords(seg.answerText, seg.keywords, showKeywords)}
                </p>

                {showKeywords && seg.keywords.length > 0 && (
                  <div
                    className="rubric-keywords-inline"
                    aria-label="Từ khóa giám khảo quét điểm"
                  >
                    <span className="rubric-keywords-caption">Từ khóa:</span>
                    {seg.keywords.map((kw, idx) => (
                      <span
                        key={`${seg.id}-kw-${idx}`}
                        className="rubric-keyword-tag"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}

                {seg.examinerNote && (
                  <div className="rubric-examiner-note">
                    <svg
                      className="rubric-examiner-icon"
                      width="14"
                      height="14"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14.5 3.5a2.1 2.1 0 0 1 3 3L8 16l-4.5 1 1-4.5 10-9Z" />
                      <path d="m12.5 5.5 2 2" />
                    </svg>
                    <p className="rubric-examiner-text">
                      <span className="rubric-examiner-prefix">Giám khảo: </span>
                      {seg.examinerNote}
                    </p>
                  </div>
                )}

                {/* Thanh thao tác thẳng hàng: Soi dẫn chứng (trái) & ✓ Đạt +0,25đ (phải) */}
                <div className="rubric-seg-footer">
                  <div className="rubric-seg-inspect-group">
                    {seg.passageAnchorIds.length > 0 ? (
                      <>
                        <button
                          type="button"
                          className="rubric-inspect-btn"
                          data-active={isThisSegmentActive ? 'true' : 'false'}
                          onClick={() => onInspectSegment(question, seg)}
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
                            <circle cx="9" cy="9" r="5.5" />
                            <path d="m13.5 13.5 3.25 3.25" />
                          </svg>
                          <span>
                            {isThisSegmentActive ? 'Đang soi dẫn chứng' : 'Soi dẫn chứng'}
                          </span>
                          <span className="rubric-inspect-count font-mono">
                            {seg.passageAnchorIds.length}
                          </span>
                        </button>
                        {isThisSegmentActive && (
                          <button
                            type="button"
                            className="rubric-clear-inline"
                            onClick={onClearAnchors}
                            aria-label="Bỏ tô sáng dẫn chứng"
                            title="Bỏ tô sáng"
                          >
                            ✕
                          </button>
                        )}
                      </>
                    ) : (
                      <span className="rubric-no-anchor-note">
                        Ý liên hệ / vận dụng thực tế
                      </span>
                    )}
                  </div>

                  {onToggleSelfGradeSegment && (
                    <label
                      className="rubric-selfgrade-toggle"
                      data-checked={isSelfChecked ? 'true' : 'false'}
                      title="Đánh dấu nếu bài tự làm của bạn đạt lớp ý này"
                    >
                      <input
                        type="checkbox"
                        checked={isSelfChecked}
                        onChange={() => onToggleSelfGradeSegment(seg.id)}
                      />
                      <span className="font-mono">
                        {isSelfChecked
                          ? `✓ Đạt +${formatPointVN(seg.points)}`
                          : `Đạt +${formatPointVN(seg.points)}`}
                      </span>
                    </label>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Bẫy mất điểm cần tránh (phẳng sạch, không sọc dày) */}
      {showMistakesBox && question.commonMistakes?.length > 0 && (
        <aside
          className="rubric-mistakes-box"
          aria-label={`Bẫy mất điểm Câu ${question.number}`}
        >
          <div className="rubric-mistakes-head">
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
              <path d="M10 3.2 17.6 16.5H2.4L10 3.2Z" />
              <path d="M10 8.2v3.6M10 14.3h.01" />
            </svg>
            <span>Bẫy mất điểm cần tránh · Câu {question.number}</span>
          </div>
          <ul className="bullet-list rubric-mistakes-list">
            {question.commonMistakes.map((mistake, idx) => (
              <li key={idx}>{mistake}</li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}

/**
 * Cột phải Split-Pane — Thanh điều hướng 5 câu gọn có chấm trạng thái,
 * công cụ 1 dòng (Bút nhớ + Xem đủ 5 câu + tự chấm/Reset) và ba-rem phẳng.
 */
export default function RubricAnswerPane({
  exam,
  activeQuestionNum,
  onSelectQuestion,
  activeAnchorIds,
  activeSegmentId,
  onInspectSegment,
  onClearAnchors,
  showKeywords: controlledShowKeywords,
  onToggleKeywords,
  showAllQuestions: controlledShowAll,
  onSetShowAllQuestions,
}) {
  const [internalShowKeywords, setInternalShowKeywords] = useState(true);
  const [internalShowAll, setInternalShowAll] = useState(false);
  const [progressByKey, setProgressByKey] = useState({});

  const showKeywords =
    controlledShowKeywords !== undefined
      ? controlledShowKeywords
      : internalShowKeywords;
  const toggleKeywords =
    onToggleKeywords ?? (() => setInternalShowKeywords((prev) => !prev));

  const showAllQuestions =
    controlledShowAll !== undefined ? controlledShowAll : internalShowAll;
  const setShowAllQuestions =
    onSetShowAllQuestions ?? ((next) => setInternalShowAll(next));

  const {
    progress,
    toggleExamRubricSegment,
    saveExamQuestionDraft,
    resetExamSelfGrade,
  } = useStudyProgress();

  const questions = useMemo(() => exam?.questions ?? [], [exam]);
  const allSegments = useMemo(
    () => questions.flatMap((q) => q.rubricSegments ?? []),
    [questions],
  );
  const examProg = exam ? progress.exams[exam.id] : null;
  const checkedSegmentSet = useMemo(
    () => new Set(examProg?.checkedSegmentIds ?? []),
    [examProg?.checkedSegmentIds],
  );
  const selfGradedScore = examProg?.score ?? 0;
  const selfGradedCount = examProg?.checkedSegmentIds?.length ?? 0;
  const activeQuestion =
    questions.find((q) => q.number === activeQuestionNum) ?? questions[0];

  const getQState = (q) =>
    progressByKey[`${exam.id}-q-${q.number}`] ?? getDefaultQuestionState();

  const updateQState = (q, updater) => {
    const key = `${exam.id}-q-${q.number}`;
    setProgressByKey((prev) => {
      const current = prev[key] ?? getDefaultQuestionState();
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [key]: next };
    });
  };

  const handleSetStage = (q, nextStage) => {
    const segments = q.rubricSegments ?? [];
    updateQState(q, (current) => {
      if (nextStage === 1) {
        return { stage: 1, revealedIds: [] };
      }
      if (nextStage === 2) {
        return { stage: 2, revealedIds: [] };
      }
      if (nextStage === 3) {
        const nextRevealed =
          current.revealedIds.length > 0 &&
          current.revealedIds.length < segments.length
            ? current.revealedIds
            : segments.length > 0
              ? [segments[0].id]
              : [];
        return { stage: 3, revealedIds: nextRevealed };
      }
      return {
        stage: 4,
        revealedIds: segments.map((s) => s.id),
      };
    });
  };

  const handleRevealNextLayer = (q) => {
    const segments = q.rubricSegments ?? [];
    updateQState(q, (current) => {
      const set = new Set(current.revealedIds);
      const nextSeg = segments.find((s) => !set.has(s.id));
      if (!nextSeg) {
        return { stage: 4, revealedIds: segments.map((s) => s.id) };
      }
      const nextIds = [...current.revealedIds, nextSeg.id];
      const allOpen = nextIds.length >= segments.length;
      return {
        stage: allOpen ? 4 : 3,
        revealedIds: nextIds,
      };
    });
  };

  const handleToggleSegment = (q, segId) => {
    const segments = q.rubricSegments ?? [];
    updateQState(q, (current) => {
      const exists = current.revealedIds.includes(segId);
      const nextIds = exists
        ? current.revealedIds.filter((id) => id !== segId)
        : [...current.revealedIds, segId];
      const allOpen = segments.length > 0 && nextIds.length >= segments.length;
      return {
        stage: allOpen ? 4 : 3,
        revealedIds: nextIds,
      };
    });
  };

  const handleToggleAllQuestions = () => {
    if (showAllQuestions) {
      setShowAllQuestions(false);
      return;
    }
    setProgressByKey((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        next[`${exam.id}-q-${q.number}`] = {
          stage: 4,
          revealedIds: (q.rubricSegments ?? []).map((s) => s.id),
        };
      }
      return next;
    });
    setShowAllQuestions(true);
  };

  const handleResetAllStages = () => {
    setProgressByKey((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        next[`${exam.id}-q-${q.number}`] = getDefaultQuestionState();
      }
      return next;
    });
    setShowAllQuestions(false);
    onClearAnchors?.();
  };

  const handleQuestionNavClick = (num) => {
    setShowAllQuestions(false);
    onSelectQuestion(num);
  };

  if (!exam || !activeQuestion) return null;

  const activeIdx = questions.findIndex((q) => q.number === activeQuestion.number);
  const prevQ = activeIdx > 0 ? questions[activeIdx - 1] : null;
  const nextQ =
    activeIdx >= 0 && activeIdx < questions.length - 1
      ? questions[activeIdx + 1]
      : null;

  return (
    <div className="rubric-pane">
      {/* Khối điều hướng 5 câu + Thanh công cụ 1 dòng gọn gàng */}
      <div className="rubric-control-panel">
        <nav
          className="question-nav-bar"
          aria-label="Điều hướng nhanh Câu 1 đến Câu 5"
        >
          {questions.map((q) => {
            const st = getQState(q);
            const qSegments = q.rubricSegments ?? [];
            const gradedInQ = qSegments.filter((seg) =>
              checkedSegmentSet.has(seg.id),
            ).length;
            const status =
              gradedInQ > 0 ? 'graded' : st.stage >= 2 ? 'open' : 'empty';
            const isSelected = !showAllQuestions && q.number === activeQuestion.number;

            return (
              <button
                key={q.number}
                type="button"
                className="question-nav-pill"
                data-active={isSelected ? 'true' : 'false'}
                data-level={q.level}
                data-status={status}
                aria-current={isSelected ? 'step' : undefined}
                title={`Câu ${q.number} (${formatPointVN(q.points)}) — Phím ${q.number}`}
                onClick={() => handleQuestionNavClick(q.number)}
              >
                <span className="question-nav-top">
                  <span
                    className="question-status-dot"
                    data-status={status}
                    aria-hidden="true"
                  />
                  <span className="question-nav-num">Câu {q.number}</span>
                </span>
                <span className="question-nav-pts font-mono">
                  {formatPointVN(q.points)}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="rubric-utility-row">
          <div className="rubric-utility-left">
            <button
              type="button"
              className="rubric-tool-pill"
              data-active={showKeywords ? 'true' : 'false'}
              data-kind="marker"
              aria-pressed={showKeywords}
              onClick={toggleKeywords}
              title="Bật/tắt tô vàng từ khóa ăn điểm (Phím H)"
            >
              <span className="marker-swatch" aria-hidden="true" />
              <span>Bút nhớ từ khóa</span>
            </button>

            <button
              type="button"
              className="rubric-tool-pill"
              data-active={showAllQuestions ? 'true' : 'false'}
              aria-pressed={showAllQuestions}
              onClick={handleToggleAllQuestions}
              title={
                showAllQuestions
                  ? 'Quay lại xem từng câu một'
                  : 'Mở trọn bộ 5 câu (5,0/5,0đ) trên cùng một cột'
              }
            >
              <span>{showAllQuestions ? 'Xem từng câu' : 'Xem đủ 5 câu'}</span>
            </button>

            {showAllQuestions && (
              <button
                type="button"
                className="rubric-text-link"
                onClick={handleResetAllStages}
              >
                Ẩn về Bước 1
              </button>
            )}
          </div>

          <div className="rubric-utility-right">
            <span
              className="rubric-grade-inline font-mono"
              title="Số lớp ý bạn đã tự đánh dấu đạt trong đề này"
            >
              {selfGradedCount}/{allSegments.length} lớp · {formatPointVN(selfGradedScore)}
            </span>
            {selfGradedCount > 0 && (
              <button
                type="button"
                className="rubric-reset-btn"
                onClick={() => resetExamSelfGrade(exam.id)}
                title="Đặt lại toàn bộ điểm tự chấm của đề này"
              >
                Đặt lại
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Nội dung câu hỏi đang soi (hoặc trọn bộ 5 câu) */}
      {showAllQuestions ? (
        <div className="rubric-all-stack">
          {questions.map((q) => (
            <QuestionRubricCard
              key={`${exam.id}-all-q-${q.number}`}
              question={q}
              qState={getQState(q)}
              showKeywords={showKeywords}
              activeAnchorIds={activeAnchorIds}
              activeSegmentId={activeSegmentId}
              checkedSegmentSet={checkedSegmentSet}
              onToggleSelfGradeSegment={(segId) =>
                toggleExamRubricSegment(exam.id, segId, allSegments)
              }
              questionDraft={examProg?.drafts?.[String(q.number)] ?? ''}
              onSaveDraft={(qNum, text) =>
                saveExamQuestionDraft(exam.id, qNum, text)
              }
              onSetStage={handleSetStage}
              onRevealNextLayer={handleRevealNextLayer}
              onToggleSegment={handleToggleSegment}
              onInspectSegment={onInspectSegment}
              onClearAnchors={onClearAnchors}
              isAllView
            />
          ))}
        </div>
      ) : (
        <>
          <QuestionRubricCard
            key={`${exam.id}-q-${activeQuestion.number}`}
            question={activeQuestion}
            qState={getQState(activeQuestion)}
            showKeywords={showKeywords}
            activeAnchorIds={activeAnchorIds}
            activeSegmentId={activeSegmentId}
            checkedSegmentSet={checkedSegmentSet}
            onToggleSelfGradeSegment={(segId) =>
              toggleExamRubricSegment(exam.id, segId, allSegments)
            }
            questionDraft={examProg?.drafts?.[String(activeQuestion.number)] ?? ''}
            onSaveDraft={(qNum, text) =>
              saveExamQuestionDraft(exam.id, qNum, text)
            }
            onSetStage={handleSetStage}
            onRevealNextLayer={handleRevealNextLayer}
            onToggleSegment={handleToggleSegment}
            onInspectSegment={onInspectSegment}
            onClearAnchors={onClearAnchors}
          />

          <div className="rubric-q-footer-nav">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!prevQ}
              onClick={() => prevQ && handleQuestionNavClick(prevQ.number)}
            >
              ← {prevQ ? `Câu ${prevQ.number} (${formatPointVN(prevQ.points)})` : 'Câu đầu'}
            </button>

            <span className="rubric-q-footer-counter font-mono">
              Câu {activeQuestion.number}/{questions.length}
              <span className="rubric-shortcut-hint" aria-hidden="true">
                {' '}
                · Phím 1–5 · H · F
              </span>
            </span>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!nextQ}
              onClick={() => nextQ && handleQuestionNavClick(nextQ.number)}
            >
              {nextQ ? `Câu ${nextQ.number} (${formatPointVN(nextQ.points)})` : 'Câu cuối'} →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
