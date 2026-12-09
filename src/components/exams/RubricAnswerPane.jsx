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
import ScorePill from '../ui/ScorePill.jsx';

const STUDY_STAGES = [
  {
    step: 1,
    shortLabel: 'Nấc 1',
    label: 'Đọc đề & tự nghĩ',
    desc: 'Ẩn đáp án để tự nhẩm hướng làm bài',
  },
  {
    step: 2,
    shortLabel: 'Nấc 2',
    label: 'Gợi ý công thức',
    desc: 'Mở hướng dẫn & liên kết Dạng bài / Tiếng Việt',
  },
  {
    step: 3,
    shortLabel: 'Nấc 3',
    label: 'Lật từng lớp ý',
    desc: 'Mở lần lượt từng lớp ba-rem 0,25đ / 0,5đ',
  },
  {
    step: 4,
    shortLabel: 'Nấc 4',
    label: 'Trọn đáp án chuẩn',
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
    revealedIds: [], // mảng id các rubricSegment đã lật
  };
}

function areAnchorListsEqual(a = [], b = []) {
  if (a.length === 0 || a.length !== b.length) return false;
  return a.every((id) => b.includes(id));
}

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
  const showMistakesBox = qState.stage >= 4 || revealedCount === segments.length;

  return (
    <article
      id={`exam-question-${question.number}`}
      className="paper-card rubric-question-card"
      data-level={question.level}
    >
      {/* Đầu thẻ câu hỏi */}
      <header className="rubric-question-header">
        <div className="rubric-question-badges">
          <span className="rubric-q-index font-mono">Câu {question.number}</span>
          <ScorePill
            points={question.points}
            tone={question.level}
            showLevelLabel
            size="sm"
          />
          {vietnameseTopic && (
            <Link
              to={`/tieng-viet/${vietnameseTopic.id}`}
              className="rubric-vn-link-pill"
              title={`Mở chuyên đề Tiếng Việt: ${vietnameseTopic.title}`}
            >
              Phụ lục 6: {VIETNAMESE_TOPIC_LABELS[vietnameseTopic.id] ?? vietnameseTopic.shortTitle}
            </Link>
          )}
        </div>

        <span className="rubric-q-layers-meta font-mono">
          {segments.length} lớp ý • {levelMeta?.shortLabel}
        </span>
      </header>

      <h3 className="rubric-question-prompt">{question.prompt}</h3>

      {/* Khung ghi nháp câu trả lời tùy chọn (lưu tự động localStorage) */}
      {onSaveDraft && (
        <div className="rubric-draft-wrap">
          <div className="rubric-draft-head">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowDraftBox((prev) => !prev)}
              aria-expanded={showDraftBox}
            >
              {showDraftBox
                ? '▾ Ẩn khung nháp câu trả lời'
                : questionDraft.trim()
                  ? '▸ Xem bản nháp đã lưu của bạn'
                  : '▸ Mở khung nháp tự làm Câu ' + question.number}
            </button>
            {questionDraft.trim() && (
              <span className="editor-autosave-tag font-mono">
                ✓ Đã lưu nháp ({questionDraft.trim().split(/\s+/).length} chữ)
              </span>
            )}
          </div>

          {showDraftBox && (
            <textarea
              className="editorial-textarea editorial-textarea--compact"
              rows={question.number === 5 ? 6 : 3}
              value={questionDraft}
              onChange={(e) => onSaveDraft(question.number, e.target.value)}
              placeholder={`Tự gõ câu trả lời nháp cho Câu ${question.number} trước khi lật ba-rem (tự động lưu)...`}
            />
          )}
        </div>
      )}

      {/* Thanh lộ trình tự học 4 nấc */}
      <div
        className="ladder-stepper"
        role="group"
        aria-label={`Lộ trình tự học 4 nấc cho Câu ${question.number}`}
      >
        {STUDY_STAGES.map((item) => {
          const isCurrent = qState.stage === item.step;
          const isCompleted = qState.stage > item.step;

          return (
            <button
              key={item.step}
              type="button"
              className="ladder-step-btn"
              data-active={isCurrent ? 'true' : 'false'}
              data-completed={isCompleted ? 'true' : 'false'}
              aria-pressed={isCurrent}
              title={item.desc}
              onClick={() => onSetStage(question, item.step)}
            >
              <span className="ladder-step-num font-mono">{item.shortLabel}</span>
              <span className="ladder-step-label">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Nấc 1: Đọc đề & tự suy nghĩ (ẩn đáp án) */}
      {qState.stage === 1 && (
        <div className="rubric-think-box">
          <div className="rubric-think-head">
            <span className="rubric-think-eyebrow font-mono">
              Nấc 1 • Tự suy nghĩ trước khi mở đáp án
            </span>
          </div>
          <p className="rubric-think-copy">
            Hãy đối chiếu ngữ liệu bên trái và tự nhẩm đủ{' '}
            <strong>{segments.length} lớp ý</strong> để đạt trọn{' '}
            <strong className="font-mono">{formatPointVN(question.points)}</strong>{' '}
            trước khi bật gợi ý công thức.
          </p>
          <div className="rubric-think-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onSetStage(question, 2)}
            >
              Bật gợi ý công thức (Nấc 2) →
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onSetStage(question, 3)}
            >
              Lật lớp ý đầu tiên
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onSetStage(question, 4)}
            >
              Mở trọn đáp án câu này
            </button>
          </div>
        </div>
      )}

      {/* Nấc 2+: Hộp gợi ý công thức + liên kết trực tiếp sang Dạng bài & Tiếng Việt */}
      {showHint && (
        <section className="rubric-hint-box" aria-label="Gợi ý công thức và liên kết bài giảng">
          <div className="rubric-hint-head">
            <span className="rubric-box-kicker font-mono">
              Nấc 2 • Gợi ý công thức &amp; Dạng bài liên kết
            </span>
          </div>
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
                  <span className="font-mono">Tiếng Việt</span>
                  <span>{vietnameseTopic.title}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          )}

          {qState.stage === 2 && (
            <div className="rubric-hint-next">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onSetStage(question, 3)}
              >
                Lật Lớp 1 (+{formatPointVN(segments[0]?.points ?? 0)}) →
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onSetStage(question, 4)}
              >
                Hiện trọn đáp án {formatPointVN(question.points)}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Nấc 3 & Nấc 4: Giải phẫu từng lớp ý ba-rem */}
      {showLayersArea && (
        <section className="rubric-layers-section" aria-label="Các lớp ý ba-rem chấm điểm">
          <div className="rubric-layers-toolbar">
            <div className="rubric-layers-progress">
              <span className="rubric-box-kicker font-mono">
                {qState.stage === 4
                  ? `Nấc 4 • Đáp án chuẩn trọn điểm`
                  : `Nấc 3 • Lật từng lớp ý ba-rem`}
              </span>
              <span className="rubric-score-meter font-mono">
                Đã mở {revealedCount}/{segments.length} lớp ({formatPointVN(revealedPoints)} /{' '}
                {formatPointVN(question.points)})
              </span>
            </div>

            {nextLockedSegment && (
              <div className="rubric-layers-controls">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onRevealNextLayer(question)}
                >
                  Lật lớp tiếp theo (+{formatPointVN(nextLockedSegment.points)})
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSetStage(question, 4)}
                >
                  Mở hết câu này
                </button>
              </div>
            )}
          </div>

          <div className="rubric-segments-stack">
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
                    className="rubric-segment-locked"
                    onClick={() => onToggleSegment(question, seg.id)}
                  >
                    <div className="rubric-segment-locked-left">
                      <span className="rubric-locked-badge font-mono">
                        Lớp {segIdx + 1}
                      </span>
                      <span className="rubric-locked-title">{seg.layerLabel}</span>
                    </div>
                    <div className="rubric-segment-locked-right">
                      <ScorePill
                        points={`+${formatPointVN(seg.points)}`}
                        tone={question.level}
                        size="sm"
                      />
                      <span className="rubric-locked-cta">Bấm để lật →</span>
                    </div>
                  </button>
                );
              }

              const isSelfChecked = checkedSegmentSet?.has(seg.id) ?? false;

              return (
                <div
                  key={seg.id}
                  className="rubric-segment-card"
                  data-inspected={isThisSegmentActive ? 'true' : 'false'}
                  data-self-checked={isSelfChecked ? 'true' : 'false'}
                >
                  <div className="rubric-segment-head">
                    <strong className="rubric-segment-label">{seg.layerLabel}</strong>
                    <div className="rubric-segment-head-right">
                      {onToggleSelfGradeSegment && (
                        <label
                          className="rubric-selfgrade-pill"
                          data-checked={isSelfChecked ? 'true' : 'false'}
                          title="Tick nếu bài tự làm của bạn đạt lớp ý này"
                        >
                          <input
                            type="checkbox"
                            checked={isSelfChecked}
                            onChange={() => onToggleSelfGradeSegment(seg.id)}
                          />
                          <span className="font-mono">
                            {isSelfChecked
                              ? `✓ Đạt +${formatPointVN(seg.points)}`
                              : `Tự chấm +${formatPointVN(seg.points)}`}
                          </span>
                        </label>
                      )}
                      {!onToggleSelfGradeSegment && (
                        <ScorePill
                          points={seg.points}
                          tone={question.level}
                          size="sm"
                        />
                      )}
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

                  <p className="rubric-segment-answer">
                    {highlightKeywords(seg.answerText, seg.keywords, showKeywords)}
                  </p>

                  {showKeywords && seg.keywords.length > 0 && (
                    <div className="rubric-keywords-row" aria-label="Từ khóa giám khảo quét điểm">
                      <span className="rubric-keywords-label font-mono">Từ khóa ăn điểm:</span>
                      <div className="rubric-keywords-chips">
                        {seg.keywords.map((kw, idx) => (
                          <span key={`${seg.id}-kw-${idx}`} className="rubric-keyword-chip">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rubric-examiner-note">
                    <span className="rubric-examiner-tag font-mono">Giám khảo</span>
                    <p>{seg.examinerNote}</p>
                  </div>

                  <div className="rubric-segment-actions">
                    {seg.passageAnchorIds.length > 0 ? (
                      <>
                        <button
                          type="button"
                          className={[
                            'btn',
                            'btn-sm',
                            isThisSegmentActive ? 'btn-active' : 'btn-secondary',
                          ].join(' ')}
                          onClick={() => onInspectSegment(question, seg)}
                        >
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
                            <circle cx="9" cy="9" r="5.5" />
                            <path d="m13.5 13.5 3.25 3.25" />
                          </svg>
                          <span>
                            {isThisSegmentActive
                              ? `Đang soi trong ngữ liệu (${seg.passageAnchorIds.length})`
                              : `Soi dẫn chứng trong ngữ liệu (${seg.passageAnchorIds.length})`}
                          </span>
                        </button>

                        {isThisSegmentActive && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={onClearAnchors}
                          >
                            Bỏ tô sáng
                          </button>
                        )}
                      </>
                    ) : (
                      <span className="rubric-no-anchor-note">
                        Ý liên hệ / vận dụng thực tế (không trích trực tiếp từ ngữ liệu)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Hộp Bẫy mất điểm cần tránh (commonMistakes) */}
      {showMistakesBox && question.commonMistakes?.length > 0 && (
        <aside className="rubric-mistakes-box" aria-label={`Bẫy mất điểm Câu ${question.number}`}>
          <div className="rubric-mistakes-head">
            <span className="rubric-mistakes-kicker font-mono">
              Chú thích giám khảo &amp; Bẫy mất điểm • Câu {question.number}
            </span>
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
 * Cột phải Split-Pane — Thanh điều hướng nhanh Câu 1 → Câu 5, công cụ Bút nhớ từ khóa,
 * lộ trình tự học 4 nấc cho từng câu và chế độ Hiện trọn bộ 5,0/5,0 cả đề.
 */
export default function RubricAnswerPane({
  exam,
  activeQuestionNum,
  onSelectQuestion,
  activeAnchorIds,
  activeSegmentId,
  onInspectSegment,
  onClearAnchors,
}) {
  const [showKeywords, setShowKeywords] = useState(true);
  const [showAllQuestions, setShowAllQuestions] = useState(false);
  // Lưu trạng thái lộ trình 4 nấc theo key `${exam.id}-q-${q.number}` (in-memory trong phiên học)
  const [progressByKey, setProgressByKey] = useState({});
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
        // Nếu chưa lật lớp nào thì tự mở Lớp 1; nếu đã mở đủ thì giữ lại Lớp 1 để lật tiếp hoặc giữ nguyên trạng thái đã mở
        const nextRevealed =
          current.revealedIds.length > 0 &&
          current.revealedIds.length < segments.length
            ? current.revealedIds
            : segments.length > 0
              ? [segments[0].id]
              : [];
        return { stage: 3, revealedIds: nextRevealed };
      }
      // Nấc 4: mở trọn toàn bộ lớp ý của câu này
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

  const isWholeExamRevealed = useMemo(() => {
    if (!exam || questions.length === 0) return false;
    return questions.every((q) => {
      const st = progressByKey[`${exam.id}-q-${q.number}`];
      return st && st.stage === 4;
    });
  }, [exam, questions, progressByKey]);

  const handleRevealWholeExam = () => {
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

  const handleResetWholeExam = () => {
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
    <div className="rubric-pane editorial-stack">
      {/* Thanh công cụ & điều hướng nhanh Câu 1 → Câu 5 */}
      <div className="paper-card rubric-control-panel">
        <div className="rubric-toolbar-row">
          <button
            type="button"
            className={[
              'btn',
              'btn-sm',
              showKeywords ? 'btn-marker-active' : 'btn-secondary',
            ].join(' ')}
            aria-pressed={showKeywords}
            onClick={() => setShowKeywords((prev) => !prev)}
          >
            <span className="marker-swatch" aria-hidden="true" />
            <span>
              {showKeywords ? 'Bút nhớ từ khóa: BẬT' : 'Bút nhớ từ khóa: TẮT'}
            </span>
          </button>

          <div className="rubric-toolbar-right">
            {isWholeExamRevealed && showAllQuestions ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleResetWholeExam}
              >
                Ẩn đáp án để tự luyện (Nấc 1)
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleRevealWholeExam}
              >
                Hiện trọn bộ 5,0/5,0 cả đề
              </button>
            )}
          </div>
        </div>

        <nav
          className="question-nav-bar"
          aria-label="Điều hướng nhanh Câu 1 đến Câu 5"
        >
          {questions.map((q) => {
            const st = getQState(q);
            const isSelected = !showAllQuestions && q.number === activeQuestion.number;

            return (
              <button
                key={q.number}
                type="button"
                className="question-nav-pill"
                data-active={isSelected ? 'true' : 'false'}
                data-level={q.level}
                data-stage={st.stage}
                aria-current={isSelected ? 'step' : undefined}
                onClick={() => handleQuestionNavClick(q.number)}
              >
                <span className="question-nav-num">Câu {q.number}</span>
                <span className="question-nav-pts font-mono">
                  {formatPointVN(q.points)}
                </span>
                <span className="question-nav-stage font-mono">
                  N{st.stage}/4
                </span>
              </button>
            );
          })}
        </nav>

        <div className="rubric-selfgrade-bar">
          <div className="rubric-selfgrade-bar-left">
            <ScorePill
              label="Tự chấm đề này"
              points={`${formatPointVN(selfGradedScore)} / 5,0đ`}
              tone={selfGradedScore >= 4 ? 'jade' : selfGradedCount > 0 ? 'ochre' : 'neutral'}
              size="sm"
            />
            <span className="text-secondary font-mono" style={{ fontSize: 'var(--text-xs)' }}>
              {selfGradedCount}/{allSegments.length} lớp ý đạt
            </span>
          </div>
          {selfGradedCount > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => resetExamSelfGrade(exam.id)}
            >
              Đặt lại điểm đề này
            </button>
          )}
        </div>

        {showAllQuestions && (
          <div className="rubric-all-banner">
            <span>
              Đang hiển thị <strong>trọn bộ bài giải 5,0/5,0 điểm</strong> cho cả 5 câu.
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowAllQuestions(false)}
            >
              Xem từng câu
            </button>
          </div>
        )}
      </div>

      {/* Nội dung câu hỏi đang soi (hoặc cả 5 câu khi mở trọn bộ 5,0/5,0) */}
      {showAllQuestions ? (
        <div className="editorial-stack">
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

          {/* Thanh chuyển Câu trước / Câu tiếp */}
          <div className="rubric-q-footer-nav">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!prevQ}
              onClick={() => prevQ && handleQuestionNavClick(prevQ.number)}
            >
              ← {prevQ ? `Câu ${prevQ.number} (${formatPointVN(prevQ.points)})` : 'Câu đầu tiên'}
            </button>

            <span className="rubric-q-footer-counter font-mono">
              Câu {activeQuestion.number} / {questions.length}
            </span>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!nextQ}
              onClick={() => nextQ && handleQuestionNavClick(nextQ.number)}
            >
              {nextQ ? `Câu ${nextQ.number} (${formatPointVN(nextQ.points)})` : 'Câu cuối cùng'} →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
