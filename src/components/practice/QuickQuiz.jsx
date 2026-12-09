import { useMemo, useState } from 'react';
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
import ProgressRing from '../ui/ProgressRing.jsx';
import ScorePill from '../ui/ScorePill.jsx';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const QUIZ_MODES = [
  { id: 'all', label: 'Tất cả', desc: 'Đủ 20 câu Nhận biết & Tiếng Việt' },
  { id: 'nhan-biet', label: 'Nhận biết', desc: '14 câu Dạng 1 → Dạng 10' },
  { id: 'tieng-viet', label: 'Tiếng Việt', desc: '6 câu Phụ lục 6' },
  { id: 'random', label: 'Trộn ngẫu nhiên (10 câu)', desc: 'Phản xạ tốc độ phòng thi' },
  { id: 'mistakes', label: 'Ôn câu hay sai', desc: 'Tập trung câu từng trả lời nhầm' },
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
    const wrongList = all
      .filter((q) => (mistakeCounts[q.id] ?? 0) > 0)
      .sort((a, b) => (mistakeCounts[b.id] ?? 0) - (mistakeCounts[a.id] ?? 0));
    return wrongList;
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

  const mistakeIdsCount = Object.keys(progress.quizMistakeCounts).length;

  const startNewRound = (nextModeId) => {
    const nextSet = buildQuestionSet(nextModeId, progress.quizMistakeCounts);
    setModeId(nextModeId);
    setQuestions(nextSet);
    setCurrentIdx(0);
    setAnswersById({});
    setShowSummary(false);
    setSessionRecorded(false);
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

  // Tổng hợp các dạng hay sai tích lũy xuyên suốt lịch sử luyện tập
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

  const handleChooseOption = (optionIdx) => {
    if (!currentQuestion || isAnswered) return;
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
  };

  const handleFinishNow = () => {
    if (answeredCount > 0 && !sessionRecorded) {
      recordQuizSession({
        mode: modeId,
        score: correctCount,
        total: answeredCount,
        wrongItems: currentRoundWrongItems,
      });
      setSessionRecorded(true);
    }
    setShowSummary(true);
  };

  const linkedLesson = currentQuestion?.linkedLessonId
    ? getLessonById(currentQuestion.linkedLessonId)
    : null;
  const linkedTopic = currentQuestion?.vietnameseTopicId
    ? getVietnameseTopicById(currentQuestion.vietnameseTopicId)
    : null;

  return (
    <div className="editorial-stack editorial-stack--lg practice-panel">
      {/* Thanh chọn chế độ luyện phản xạ */}
      <section className="paper-card practice-toolbar" aria-label="Chọn chế độ trắc nghiệm nhanh">
        <div className="practice-toolbar-head">
          <div>
            <span className="section-kicker">Phản xạ Nhận biết &amp; Tiếng Việt • 20 câu chuẩn Sở</span>
            <h2 className="practice-panel-title">Trắc nghiệm phản xạ nhanh</h2>
          </div>
          <div className="practice-toolbar-meta">
            <ScorePill
              label="Đúng"
              points={`${correctCount}/${questions.length}`}
              tone="jade"
              size="sm"
            />
            {progress.quizHistory.length > 0 && (
              <span className="meta-tag font-mono">
                {progress.quizHistory.length} lượt đã lưu
              </span>
            )}
          </div>
        </div>

        <div className="practice-mode-pills" role="tablist" aria-label="Chế độ lọc câu hỏi">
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
                className="practice-mode-pill"
                data-active={isSelected ? 'true' : 'false'}
                onClick={() => startNewRound(mode.id)}
                title={mode.desc}
              >
                <span>{mode.label}</span>
                {mode.id === 'mistakes' && (
                  <span className="font-mono">({mistakeIdsCount})</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {questions.length === 0 ? (
        <div className="paper-card practice-empty-card">
          <h3>Chưa có câu nào nằm trong danh sách hay sai</h3>
          <p className="text-secondary">
            Hãy luyện một lượt Nhận biết hoặc Trộn ngẫu nhiên — mọi câu trả lời nhầm sẽ được ghi
            nhận tự động tại đây để bạn ôn lại có trọng tâm.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => startNewRound('all')}
          >
            Luyện trọn bộ 20 câu →
          </button>
        </div>
      ) : showSummary ? (
        /* Màn hình tổng kết lượt luyện + thống kê dạng hay sai */
        <section className="paper-card quiz-summary-card editorial-stack">
          <div className="quiz-summary-hero">
            <ProgressRing
              value={correctCount}
              max={Math.max(1, answeredCount || questions.length)}
              size={84}
              strokeWidth={5.5}
              tone={
                correctCount / Math.max(1, answeredCount || questions.length) >= 0.8
                  ? 'jade'
                  : 'vermilion'
              }
              displayValue={`${Math.round(
                (correctCount / Math.max(1, answeredCount || questions.length)) * 100,
              )}%`}
              label={`Hoàn thành lượt luyện: ${correctCount}/${answeredCount || questions.length} câu đúng`}
              sublabel="Kết quả và thống kê dạng hay sai đã lưu tự động vào localStorage."
            />

            <div className="quiz-summary-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => startNewRound(modeId === 'random' ? 'random' : modeId)}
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
            <div className="quiz-weak-box">
              <div className="quiz-weak-kicker">
                Các câu trả lời chưa chính xác ở lượt này ({currentRoundWrongItems.length} câu)
              </div>
              <ul className="quiz-weak-list">
                {currentRoundWrongItems.map((item) => (
                  <li key={item.quizId} className="quiz-weak-item">
                    <span>{item.subCategory}</span>
                    <div className="quiz-weak-links">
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
                          Ôn {VIETNAMESE_TOPIC_LABELS[item.vietnameseTopicId] ?? item.vietnameseTopicId} →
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
                Bạn đạt tỷ lệ chính xác 100% ở lượt luyện này — phản xạ Nhận biết &amp; Tiếng Việt
                đã rất vững.
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Giao diện làm từng câu hỏi + phản hồi tức thì */
        <div className="quiz-workspace">
          {/* Thanh điều hướng số câu */}
          <div className="quiz-progress-strip" role="navigation" aria-label="Tiến độ các câu trắc nghiệm">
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
                  className="quiz-step-dot font-mono"
                  data-state={state}
                  data-current={idx === currentIdx ? 'true' : 'false'}
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Câu ${idx + 1}: ${
                    state === 'unanswered'
                      ? 'chưa làm'
                      : state === 'correct'
                        ? 'đúng'
                        : 'sai'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {currentQuestion && (
            <article className="paper-card quiz-question-card editorial-stack">
              <header className="quiz-card-header">
                <div className="quiz-card-badges">
                  <span className="rubric-q-index font-mono">
                    Câu {currentIdx + 1}/{questions.length}
                  </span>
                  <ScorePill
                    label={
                      currentQuestion.category === 'tieng-viet'
                        ? 'Tiếng Việt'
                        : 'Nhận biết'
                    }
                    tone={
                      currentQuestion.category === 'tieng-viet'
                        ? 'ochre'
                        : 'nhan-biet'
                    }
                    size="sm"
                  />
                  <span className="meta-tag">{currentQuestion.subCategory}</span>
                </div>

                <div className="quiz-card-header-right">
                  {answeredCount > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={handleFinishNow}
                    >
                      Tổng kết ({answeredCount}/{questions.length})
                    </button>
                  )}
                </div>
              </header>

              {currentQuestion.context && (
                <blockquote className="quiz-context-quote">
                  {currentQuestion.context}
                </blockquote>
              )}

              <h3 className="quiz-question-text">{currentQuestion.question}</h3>

              <div className="quiz-options-list" role="radiogroup" aria-label="Các phương án trả lời">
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
                      className="quiz-option-btn"
                      data-state={optionState}
                      disabled={isAnswered}
                      onClick={() => handleChooseOption(optIdx)}
                    >
                      <span className="quiz-option-letter font-mono">
                        {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                      </span>
                      <span className="quiz-option-text">{optionText}</span>
                      {isAnswered && isRightOption && (
                        <span className="quiz-option-mark font-mono">✓ Đúng</span>
                      )}
                      {isAnswered && isChosen && !isRightOption && (
                        <span className="quiz-option-mark font-mono">✕ Nhầm</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Phản hồi tức thì & Giải thích chi tiết */}
              {isAnswered && (
                <div
                  className={`quiz-feedback-box ${
                    isCorrect
                      ? 'quiz-feedback-box--correct'
                      : 'quiz-feedback-box--wrong'
                  }`}
                  role="status"
                >
                  <div className="quiz-feedback-head">
                    <strong>
                      {isCorrect
                        ? '✓ Chính xác! Phản xạ rất chuẩn xác.'
                        : `✕ Chưa chính xác — Đáp án đúng là ${
                            OPTION_LETTERS[currentQuestion.correctIndex]
                          }.`}
                    </strong>
                    <div className="quiz-feedback-links">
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
                  </div>
                  <p className="quiz-feedback-explanation">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <footer className="quiz-card-footer">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                >
                  ← Câu trước
                </button>

                <span className="text-secondary font-mono" style={{ fontSize: 'var(--text-xs)' }}>
                  Đã trả lời {answeredCount}/{questions.length}
                </span>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    className={isAnswered ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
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
                    Xem tổng kết lượt →
                  </button>
                )}
              </footer>
            </article>
          )}
        </div>
      )}

      {/* Bảng thống kê dạng hay sai tích lũy & lịch sử luyện tập */}
      {(weakAreas.length > 0 || progress.quizHistory.length > 0) && (
        <div className="editorial-grid editorial-grid--2">
          <section className="paper-card editorial-stack">
            <div className="formula-step-head">
              <div>
                <span className="section-kicker">Chẩn đoán lỗi phản xạ</span>
                <h3 style={{ fontSize: 'var(--text-lg)' }}>Dạng hay sai cần ôn lại</h3>
              </div>
              <ScorePill
                label={`${weakAreas.length} nhóm`}
                tone={weakAreas.length > 0 ? 'vermilion' : 'jade'}
                size="sm"
              />
            </div>

            {weakAreas.length === 0 ? (
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                Chưa ghi nhận lỗi sai nào. Tiếp tục giữ phong độ!
              </p>
            ) : (
              <ul className="quiz-weak-list">
                {weakAreas.slice(0, 6).map((area) => (
                  <li key={area.key} className="quiz-weak-item">
                    <div>
                      <div className="quiz-weak-title">{area.label}</div>
                      <span className="text-secondary font-mono" style={{ fontSize: 'var(--text-xs)' }}>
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
          </section>

          <section className="paper-card editorial-stack">
            <div className="formula-step-head">
              <div>
                <span className="section-kicker">Lưu tự động trong localStorage</span>
                <h3 style={{ fontSize: 'var(--text-lg)' }}>Lịch sử điểm gần đây</h3>
              </div>
              <span className="meta-tag font-mono">
                {progress.quizHistory.length} lượt
              </span>
            </div>

            {progress.quizHistory.length === 0 ? (
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                Hoàn thành 1 lượt luyện để ghi lại điểm số lịch sử tại đây.
              </p>
            ) : (
              <ul className="quiz-history-list">
                {progress.quizHistory.slice(0, 5).map((entry) => {
                  const pct =
                    entry.total > 0
                      ? Math.round((entry.score / entry.total) * 100)
                      : 0;
                  return (
                    <li key={entry.id} className="quiz-history-item">
                      <div>
                        <strong className="font-mono">
                          {entry.score}/{entry.total} câu ({pct}%)
                        </strong>
                        <span className="quiz-history-meta">
                          Chế độ: {QUIZ_MODES.find((m) => m.id === entry.mode)?.label ?? entry.mode}
                        </span>
                      </div>
                      <span className="meta-tag font-mono">
                        {formatDateTimeShort(entry.date)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
