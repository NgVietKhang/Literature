import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getLessonById,
  getVietnameseTopicById,
  practiceBank,
} from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import {
  formatLessonNumber,
  VIETNAMESE_TOPIC_LABELS,
} from '../../utils/vietnameseText.js';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const QUIZ_MODES = [
  { id: 'all', label: 'Tất cả', count: 20, desc: 'Đủ 20 câu Nhận biết & Tiếng Việt' },
  { id: 'nhan-biet', label: 'Nhận biết', count: 14, desc: '14 câu Dạng 1 → Dạng 10' },
  { id: 'tieng-viet', label: 'Tiếng Việt', count: 6, desc: '6 câu Phụ lục 6' },
  { id: 'random', label: 'Trộn 10 câu', count: null, desc: 'Phản xạ tốc độ phòng thi' },
  { id: 'mistakes', label: 'Ôn hay sai', count: null, desc: 'Tập trung câu từng trả lời nhầm' },
];

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestionSet(modeId, mistakeCounts) {
  const all = practiceBank.quickQuizzes;
  if (modeId === 'nhan-biet') {
    return all.filter((q) => q.category === 'nhan-biet');
  }
  if (modeId === 'tieng-viet') {
    return all.filter((q) => q.category === 'tieng-viet');
  }
  if (modeId === 'random') {
    return shuffleArray(all).slice(0, 10);
  }
  if (modeId === 'mistakes') {
    return all
      .filter((q) => (mistakeCounts[q.id] ?? 0) > 0)
      .sort((a, b) => (mistakeCounts[b.id] ?? 0) - (mistakeCounts[a.id] ?? 0));
  }
  return all;
}

function formatDateTimeShort(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function QuickQuiz() {
  const { progress, recordQuizSession } = useStudyProgress();
  const [modeId, setModeId] = useState('all');
  const [questions, setQuestions] = useState(() =>
    buildQuestionSet('all', progress.quizMistakeCounts),
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersById, setAnswersById] = useState({});
  const [showSummary, setShowSummary] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const [jumpGridOpen, setJumpGridOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);

  const mistakeIdsCount = Object.keys(progress.quizMistakeCounts).length;

  const startNewRound = (nextModeId) => {
    const nextSet = buildQuestionSet(nextModeId, progress.quizMistakeCounts);
    setModeId(nextModeId);
    setQuestions(nextSet);
    setCurrentIdx(0);
    setAnswersById({});
    setShowSummary(false);
    setSessionRecorded(false);
    setJumpGridOpen(false);
  };

  const currentQuestion = questions[currentIdx] ?? null;
  const selectedOption = currentQuestion
    ? answersById[currentQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    isAnswered && selectedOption === currentQuestion?.correctIndex;

  const answeredCount = questions.reduce(
    (sum, q) => (answersById[q.id] !== undefined ? sum + 1 : sum),
    0,
  );
  const correctCount = questions.reduce(
    (sum, q) =>
      answersById[q.id] !== undefined && answersById[q.id] === q.correctIndex
        ? sum + 1
        : sum,
    0,
  );

  const progressPercent =
    questions.length > 0
      ? Math.round((answeredCount / questions.length) * 100)
      : 0;

  const currentRoundWrongItems = useMemo(() => {
    return questions
      .filter(
        (q) =>
          answersById[q.id] !== undefined &&
          answersById[q.id] !== q.correctIndex,
      )
      .map((q) => ({
        quizId: q.id,
        subCategory: q.subCategory,
        linkedLessonId: q.linkedLessonId,
        vietnameseTopicId: q.vietnameseTopicId,
      }));
  }, [questions, answersById]);

  const weakAreas = useMemo(() => {
    const map = new Map();
    for (const q of practiceBank.quickQuizzes) {
      const count = progress.quizMistakeCounts[q.id] ?? 0;
      if (count <= 0) continue;
      const key = q.linkedLessonId || q.vietnameseTopicId || q.subCategory;
      const existing = map.get(key) ?? {
        key,
        label: q.subCategory,
        linkedLessonId: q.linkedLessonId,
        vietnameseTopicId: q.vietnameseTopicId,
        count: 0,
        quizIds: [],
      };
      existing.count += count;
      existing.quizIds.push(q.id);
      map.set(key, existing);
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [progress.quizMistakeCounts]);

  const handleChooseOption = useCallback(
    (optionIdx) => {
      if (!currentQuestion || answersById[currentQuestion.id] !== undefined) {
        return;
      }
      const nextAnswers = {
        ...answersById,
        [currentQuestion.id]: optionIdx,
      };
      setAnswersById(nextAnswers);

      const nextAnsweredCount = questions.reduce(
        (sum, q) => (nextAnswers[q.id] !== undefined ? sum + 1 : sum),
        0,
      );

      if (nextAnsweredCount === questions.length && !sessionRecorded) {
        const nextScore = questions.reduce(
          (sum, q) =>
            nextAnswers[q.id] === q.correctIndex ? sum + 1 : sum,
          0,
        );
        const wrongItems = questions
          .filter((q) => nextAnswers[q.id] !== q.correctIndex)
          .map((q) => ({
            quizId: q.id,
            subCategory: q.subCategory,
            linkedLessonId: q.linkedLessonId,
            vietnameseTopicId: q.vietnameseTopicId,
          }));
        recordQuizSession({
          mode: modeId,
          score: nextScore,
          total: questions.length,
          wrongItems,
        });
        setSessionRecorded(true);
      }
    },
    [
      answersById,
      currentQuestion,
      modeId,
      questions,
      recordQuizSession,
      sessionRecorded,
    ],
  );

  const handleFinishNow = useCallback(() => {
    if (answeredCount > 0 && !sessionRecorded) {
      recordQuizSession({
        mode: modeId,
        score: correctCount,
        total: answeredCount,
        wrongItems: currentRoundWrongItems,
      });
      setSessionRecorded(true);
    }
    setJumpGridOpen(false);
    setShowSummary(true);
  }, [
    answeredCount,
    correctCount,
    currentRoundWrongItems,
    modeId,
    recordQuizSession,
    sessionRecorded,
  ]);

  // Phím tắt thực chiến: 1–4 hoặc A–D chọn đáp án, Enter / → câu tiếp, ← câu trước
  useEffect(() => {
    if (showSummary || !currentQuestion) return undefined;

    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      // Bỏ qua khi hộp thoại/ngăn kéo đang mở
      if (document.querySelector('[role="dialog"]')) return;

      // Bỏ qua khi đang gõ trong input/textarea/select/contentEditable
      const target = event.target;
      const tagName = target?.tagName?.toLowerCase();
      if (
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }

      const key = event.key;
      const lower = key.toLowerCase();

      // 1-4 hoặc A-D chọn phương án ngay
      const digitMap = { 1: 0, 2: 1, 3: 2, 4: 3 };
      const letterMap = { a: 0, b: 1, c: 2, d: 3 };
      const chosenIdx =
        digitMap[key] !== undefined ? digitMap[key] : letterMap[lower];

      if (chosenIdx !== undefined) {
        if (!isAnswered && chosenIdx < currentQuestion.options.length) {
          event.preventDefault();
          handleChooseOption(chosenIdx);
        }
        return;
      }

      if (key === 'ArrowLeft') {
        if (currentIdx > 0) {
          event.preventDefault();
          setCurrentIdx((prev) => Math.max(0, prev - 1));
        }
        return;
      }

      if (key === 'ArrowRight') {
        if (currentIdx < questions.length - 1) {
          event.preventDefault();
          setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1));
        }
        return;
      }

      if (key === 'Enter') {
        // Không can thiệp nếu người dùng đang nhấn Enter trên một liên kết hoặc nút còn bật
        if (target?.closest?.('a, button:not(:disabled)')) return;
        if (currentIdx < questions.length - 1) {
          event.preventDefault();
          setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1));
        } else if (isAnswered) {
          event.preventDefault();
          handleFinishNow();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentIdx,
    currentQuestion,
    handleChooseOption,
    handleFinishNow,
    isAnswered,
    questions.length,
    showSummary,
  ]);

  const linkedLesson = currentQuestion?.linkedLessonId
    ? getLessonById(currentQuestion.linkedLessonId)
    : null;
  const linkedTopic = currentQuestion?.vietnameseTopicId
    ? getVietnameseTopicById(currentQuestion.vietnameseTopicId)
    : null;

  const hasInsightsData =
    weakAreas.length > 0 || progress.quizHistory.length > 0;
  const isInsightsExpanded = showSummary || insightsOpen;

  const summaryDenominator = Math.max(1, answeredCount || questions.length);
  const summaryPercent = Math.round((correctCount / summaryDenominator) * 100);

  return (
    <div className="pquiz-root">
      {/* 5 chế độ lọc gọn trong 1 hàng pill nhẹ */}
      <div
        className="pquiz-filter-strip"
        role="tablist"
        aria-label="Chọn bộ câu hỏi trắc nghiệm"
      >
        {QUIZ_MODES.map((mode) => {
          const disabled = mode.id === 'mistakes' && mistakeIdsCount === 0;
          const isSelected = modeId === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              disabled={disabled}
              className="pquiz-filter-pill"
              data-active={isSelected ? 'true' : 'false'}
              onClick={() => startNewRound(mode.id)}
              title={mode.desc}
            >
              <span>{mode.label}</span>
              {mode.count !== null && (
                <span className="pquiz-filter-count font-mono">{mode.count}</span>
              )}
              {mode.id === 'mistakes' && (
                <span className="pquiz-filter-count font-mono">
                  {mistakeIdsCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {questions.length === 0 ? (
        <section className="paper-card pquiz-empty">
          <h2 className="pquiz-empty-title">
            Chưa có câu nào nằm trong danh sách hay sai
          </h2>
          <p className="pquiz-empty-desc">
            Hãy luyện một lượt Nhận biết hoặc Trộn 10 câu — mọi câu trả lời nhầm sẽ
            được gom tự động tại đây để bạn ôn đúng trọng tâm.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => startNewRound('all')}
          >
            Luyện trọn bộ 20 câu →
          </button>
        </section>
      ) : showSummary ? (
        /* Màn hình tổng kết lượt luyện */
        <section className="paper-card pquiz-summary">
          <div className="pquiz-summary-top">
            <div className="pquiz-summary-score">
              <span
                className="pquiz-summary-percent font-mono"
                data-tone={summaryPercent >= 80 ? 'jade' : 'vermilion'}
              >
                {summaryPercent}%
              </span>
              <div>
                <h2 className="pquiz-summary-heading">
                  Đúng {correctCount}/{answeredCount || questions.length} câu hỏi
                </h2>
                <p className="pquiz-summary-sub">
                  Kết quả và thống kê dạng hay sai đã được tự động lưu.
                </p>
              </div>
            </div>

            <div className="pquiz-summary-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  startNewRound(modeId === 'random' ? 'random' : modeId)
                }
              >
                ↻ Làm lượt mới
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowSummary(false)}
              >
                Xem lại từng câu
              </button>
              {mistakeIdsCount > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => startNewRound('mistakes')}
                >
                  Ôn {mistakeIdsCount} câu từng sai →
                </button>
              )}
            </div>
          </div>

          {currentRoundWrongItems.length > 0 ? (
            <div className="pquiz-summary-wrong">
              <div className="pquiz-section-label pquiz-section-label--vermilion">
                Cần xem lại ở lượt này ({currentRoundWrongItems.length} câu)
              </div>
              <ul className="pquiz-simple-list">
                {currentRoundWrongItems.map((item) => (
                  <li key={item.quizId} className="pquiz-simple-row">
                    <span className="pquiz-row-title">{item.subCategory}</span>
                    <div className="pquiz-row-links">
                      {item.linkedLessonId && (
                        <Link
                          to={`/dang-bai/${item.linkedLessonId}`}
                          className="btn btn-secondary btn-sm"
                        >
                          Ôn {item.linkedLessonId.replace('dang-', 'Dạng ')} →
                        </Link>
                      )}
                      {item.vietnameseTopicId && (
                        <Link
                          to={`/tieng-viet/${item.vietnameseTopicId}`}
                          className="btn btn-secondary btn-sm"
                        >
                          Ôn{' '}
                          {VIETNAMESE_TOPIC_LABELS[item.vietnameseTopicId] ??
                            item.vietnameseTopicId}{' '}
                          →
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="editorial-note editorial-note--jade">
              <div>
                <span className="editorial-note-label">Xuất sắc!</span>
                Bạn đạt tỷ lệ chính xác 100% ở lượt luyện này — phản xạ Nhận biết &amp;
                Tiếng Việt đã rất vững.
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Sân khấu làm bài tập trung */
        <section className="paper-card pquiz-stage" aria-label="Câu hỏi trắc nghiệm">
          {/* Thanh tiến trình mượt + Bộ đếm Câu 04 / 20 mở lưới nhảy câu nhanh */}
          <div className="pquiz-progress-block">
            <div className="pquiz-progress-row">
              <button
                type="button"
                className="pquiz-counter-btn"
                aria-expanded={jumpGridOpen}
                aria-controls="pquiz-jump-grid"
                onClick={() => setJumpGridOpen((prev) => !prev)}
              >
                <span className="font-mono pquiz-counter-num">
                  Câu {String(currentIdx + 1).padStart(2, '0')} /{' '}
                  {String(questions.length).padStart(2, '0')}
                </span>
                <svg
                  className="pquiz-counter-chevron"
                  data-open={jumpGridOpen ? 'true' : 'false'}
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </button>

              <div className="pquiz-progress-meta">
                <span className="pquiz-score-inline font-mono">
                  Đúng{' '}
                  <strong className="pquiz-score-jade">{correctCount}</strong>/
                  {answeredCount}
                </span>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleFinishNow}
                  >
                    Tổng kết →
                  </button>
                )}
              </div>
            </div>

            <div
              className="pquiz-progress-track"
              role="progressbar"
              aria-valuenow={answeredCount}
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-label="Tiến độ hoàn thành lượt trắc nghiệm"
            >
              <div
                className="pquiz-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {jumpGridOpen && (
              <div
                id="pquiz-jump-grid"
                className="pquiz-jump-panel"
                role="navigation"
                aria-label="Nhảy nhanh tới câu hỏi"
              >
                {questions.map((q, idx) => {
                  const ans = answersById[q.id];
                  const state =
                    ans === undefined
                      ? 'unanswered'
                      : ans === q.correctIndex
                        ? 'correct'
                        : 'wrong';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className="pquiz-jump-cell font-mono"
                      data-state={state}
                      data-current={idx === currentIdx ? 'true' : 'false'}
                      onClick={() => {
                        setCurrentIdx(idx);
                        setJumpGridOpen(false);
                      }}
                      aria-label={`Câu ${idx + 1}: ${
                        state === 'unanswered'
                          ? 'chưa làm'
                          : state === 'correct'
                            ? 'đúng'
                            : 'sai'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Nội dung câu hỏi */}
          {currentQuestion && (
            <div className="pquiz-question-body">
              <div className="meta-inline">
                <span
                  className={
                    currentQuestion.category === 'tieng-viet'
                      ? 'meta-inline-item--ochre'
                      : 'meta-inline-item--jade'
                  }
                >
                  {currentQuestion.category === 'tieng-viet'
                    ? 'Tiếng Việt'
                    : 'Nhận biết'}
                </span>
                <span className="meta-inline-sep" aria-hidden="true">
                  ·
                </span>
                <span>{currentQuestion.subCategory}</span>
              </div>

              {currentQuestion.context && (
                <blockquote className="pquiz-context-quote">
                  {currentQuestion.context}
                </blockquote>
              )}

              <h2 className="pquiz-question-text">{currentQuestion.question}</h2>

              <div
                className="pquiz-options-list"
                role="radiogroup"
                aria-label="Các phương án trả lời"
              >
                {currentQuestion.options.map((optionText, optIdx) => {
                  const isChosen = selectedOption === optIdx;
                  const isRightOption = optIdx === currentQuestion.correctIndex;

                  let optionState = 'idle';
                  if (isAnswered) {
                    if (isRightOption) optionState = 'correct';
                    else if (isChosen) optionState = 'wrong';
                    else optionState = 'muted';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      className="pquiz-option"
                      data-state={optionState}
                      disabled={isAnswered}
                      onClick={() => handleChooseOption(optIdx)}
                    >
                      <span className="pquiz-option-key font-mono">
                        {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                      </span>
                      <span className="pquiz-option-text">{optionText}</span>
                      {isAnswered && isRightOption && (
                        <span className="pquiz-option-tag pquiz-option-tag--jade">
                          ✓ Đúng
                        </span>
                      )}
                      {isAnswered && isChosen && !isRightOption && (
                        <span className="pquiz-option-tag pquiz-option-tag--vermilion">
                          ✕ Nhầm
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Phản hồi Đúng/Nhầm tinh tế (phẳng, không sọc dày border-left) */}
              {isAnswered && (
                <div
                  className="pquiz-feedback"
                  data-correct={isCorrect ? 'true' : 'false'}
                  role="status"
                >
                  <div className="pquiz-feedback-head">
                    <span className="pquiz-feedback-verdict">
                      <span
                        className="pquiz-feedback-dot"
                        aria-hidden="true"
                      />
                      <strong>
                        {isCorrect
                          ? 'Chính xác! Phản xạ rất chuẩn.'
                          : `Chưa chính xác — Đáp án đúng là ${
                              OPTION_LETTERS[currentQuestion.correctIndex]
                            }.`}
                      </strong>
                    </span>

                    {(linkedLesson || linkedTopic) && (
                      <div className="pquiz-feedback-links">
                        {linkedLesson && (
                          <Link
                            to={`/dang-bai/${linkedLesson.id}`}
                            className="btn btn-secondary btn-sm"
                          >
                            Xem Dạng {formatLessonNumber(linkedLesson.number)} →
                          </Link>
                        )}
                        {linkedTopic && (
                          <Link
                            to={`/tieng-viet/${linkedTopic.id}`}
                            className="btn btn-secondary btn-sm"
                          >
                            Xem {linkedTopic.shortTitle} →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                  <p className="pquiz-feedback-desc">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Chân thẻ câu hỏi + gợi ý phím tắt Desktop */}
              <footer className="pquiz-footer">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                >
                  ← Câu trước
                </button>

                <span className="pquiz-shortcut-hint" aria-hidden="true">
                  <kbd className="kbd">1–4</kbd> / <kbd className="kbd">A–D</kbd>{' '}
                  chọn · <kbd className="kbd">Enter</kbd> /{' '}
                  <kbd className="kbd">→</kbd> tiếp
                </span>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    className={
                      isAnswered
                        ? 'btn btn-primary btn-sm'
                        : 'btn btn-secondary btn-sm'
                    }
                    onClick={() =>
                      setCurrentIdx((prev) =>
                        Math.min(questions.length - 1, prev + 1),
                      )
                    }
                  >
                    Câu tiếp →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleFinishNow}
                  >
                    Xem tổng kết →
                  </button>
                )}
              </footer>
            </div>
          )}
        </section>
      )}

      {/* Bảng Dạng hay sai & Lịch sử gần đây — gom gọn gàng khi có dữ liệu */}
      {hasInsightsData && (
        <section className="pquiz-insights">
          {!showSummary && (
            <button
              type="button"
              className="pquiz-insights-toggle"
              aria-expanded={isInsightsExpanded}
              onClick={() => setInsightsOpen((prev) => !prev)}
            >
              <span className="pquiz-insights-toggle-main">
                <span className="pquiz-insights-title">
                  Thống kê dạng hay sai &amp; Lịch sử gần đây
                </span>
                <span className="meta-inline">
                  <span className="font-mono">{weakAreas.length} nhóm hay sai</span>
                  <span className="meta-inline-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono">
                    {progress.quizHistory.length} lượt đã lưu
                  </span>
                </span>
              </span>
              <span className="pquiz-insights-chevron">
                {isInsightsExpanded ? 'Thu gọn ▴' : 'Mở xem ▾'}
              </span>
            </button>
          )}

          {isInsightsExpanded && (
            <div className="pquiz-insights-grid">
              <div className="paper-card pquiz-insight-card">
                <div className="pquiz-insight-head">
                  <h3 className="pquiz-insight-title">Dạng hay sai cần ôn lại</h3>
                  <span className="meta-tag font-mono">
                    {weakAreas.length} nhóm
                  </span>
                </div>

                {weakAreas.length === 0 ? (
                  <p className="pquiz-muted-text">
                    Chưa ghi nhận lỗi sai nào. Tiếp tục giữ phong độ!
                  </p>
                ) : (
                  <ul className="pquiz-simple-list">
                    {weakAreas.slice(0, 6).map((area) => (
                      <li key={area.key} className="pquiz-simple-row">
                        <div className="pquiz-row-copy">
                          <span className="pquiz-row-title">{area.label}</span>
                          <span className="pquiz-row-meta font-mono">
                            Sai {area.count} lần
                          </span>
                        </div>
                        {area.linkedLessonId ? (
                          <Link
                            to={`/dang-bai/${area.linkedLessonId}`}
                            className="btn btn-ghost btn-sm"
                          >
                            Ôn dạng →
                          </Link>
                        ) : area.vietnameseTopicId ? (
                          <Link
                            to={`/tieng-viet/${area.vietnameseTopicId}`}
                            className="btn btn-ghost btn-sm"
                          >
                            Ôn chuyên đề →
                          </Link>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="paper-card pquiz-insight-card">
                <div className="pquiz-insight-head">
                  <h3 className="pquiz-insight-title">Lịch sử điểm gần đây</h3>
                  <span className="meta-tag font-mono">
                    {progress.quizHistory.length} lượt
                  </span>
                </div>

                {progress.quizHistory.length === 0 ? (
                  <p className="pquiz-muted-text">
                    Hoàn thành 1 lượt luyện để ghi nhận điểm số lịch sử tại đây.
                  </p>
                ) : (
                  <ul className="pquiz-simple-list">
                    {progress.quizHistory.slice(0, 5).map((entry) => {
                      const pct =
                        entry.total > 0
                          ? Math.round((entry.score / entry.total) * 100)
                          : 0;
                      const modeLabel =
                        QUIZ_MODES.find((m) => m.id === entry.mode)?.label ??
                        entry.mode;
                      return (
                        <li key={entry.id} className="pquiz-simple-row">
                          <div className="pquiz-row-copy">
                            <span className="pquiz-row-title font-mono">
                              {entry.score}/{entry.total} câu ({pct}%)
                            </span>
                            <span className="pquiz-row-meta">
                              {modeLabel}
                            </span>
                          </div>
                          <span className="pquiz-row-meta font-mono">
                            {formatDateTimeShort(entry.date)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
