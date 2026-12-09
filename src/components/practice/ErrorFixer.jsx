import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { practiceBank } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import { VIETNAMESE_TOPIC_LABELS } from '../../utils/vietnameseText.js';
import ScorePill from '../ui/ScorePill.jsx';

const TOPIC_FILTERS = [
  { id: 'all', label: 'Tất cả (16)' },
  { id: 'fix-focus', label: 'Trọng tâm Sửa câu: Logic & Mơ hồ (8)' },
  { id: 'loi-logic', label: 'Lỗi logic (4)' },
  { id: 'cau-mo-ho', label: 'Câu mơ hồ (4)' },
  { id: 'noi-mia', label: 'Nói mỉa (4)' },
  { id: 'nghich-ngu', label: 'Nghịch ngữ (4)' },
];

const TOPIC_TONES = {
  'loi-logic': 'vermilion',
  'cau-mo-ho': 'ochre',
  'noi-mia': 'jade',
  'nghich-ngu': 'thong-hieu',
};

export default function ErrorFixer() {
  const {
    progress,
    updateErrorFixDraft,
    toggleErrorFixCriterion,
    resetErrorFixProgress,
  } = useStudyProgress();

  const [filterId, setFilterId] = useState('fix-focus');
  const [activeId, setActiveId] = useState(
    () =>
      practiceBank.errorFixExercises.find((e) => e.topicId === 'loi-logic')?.id ??
      practiceBank.errorFixExercises[0]?.id,
  );
  const [showHints, setShowHints] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const filteredExercises = useMemo(() => {
    const all = practiceBank.errorFixExercises;
    if (filterId === 'all') return all;
    if (filterId === 'fix-focus') {
      return all.filter(
        (item) => item.topicId === 'loi-logic' || item.topicId === 'cau-mo-ho',
      );
    }
    return all.filter((item) => item.topicId === filterId);
  }, [filterId]);

  const activeExercise = useMemo(() => {
    const exact = filteredExercises.find((item) => item.id === activeId);
    return exact ?? filteredExercises[0] ?? null;
  }, [filteredExercises, activeId]);

  const activeIndex = activeExercise
    ? filteredExercises.findIndex((item) => item.id === activeExercise.id)
    : -1;
  const prevExercise = activeIndex > 0 ? filteredExercises[activeIndex - 1] : null;
  const nextExercise =
    activeIndex >= 0 && activeIndex < filteredExercises.length - 1
      ? filteredExercises[activeIndex + 1]
      : null;

  const savedEntry = activeExercise
    ? progress.errorFixes[activeExercise.id]
    : null;
  const userDraft = savedEntry?.draft ?? '';
  const checkedIndexes = savedEntry?.checkedCriteriaIndexes ?? [];
  const isCompleted = Boolean(savedEntry?.completed);

  const totalCompleted = practiceBank.errorFixExercises.filter(
    (item) => progress.errorFixes[item.id]?.completed,
  ).length;

  const handleSelectExercise = (nextId) => {
    setActiveId(nextId);
    setShowHints(false);
    const saved = progress.errorFixes[nextId];
    setShowComparison(
      Boolean(saved?.checkedCriteriaIndexes?.length > 0 || saved?.completed),
    );
  };

  const handleFilterChange = (nextFilter) => {
    setFilterId(nextFilter);
    setShowHints(false);
    setShowComparison(false);
  };

  const isSentenceRewrite =
    activeExercise?.topicId === 'loi-logic' ||
    activeExercise?.topicId === 'cau-mo-ho';

  return (
    <div className="editorial-stack editorial-stack--lg practice-panel">
      {/* Thanh tiêu đề & bộ lọc 16 bài tập Tiếng Việt */}
      <section className="paper-card practice-toolbar" aria-label="Bộ lọc bài tập Tiếng Việt">
        <div className="practice-toolbar-head">
          <div>
            <span className="section-kicker">
              Thực hành Phụ lục 6 • Tự gõ câu sửa trọn vẹn &amp; đối chiếu tiêu chí Sở
            </span>
            <h2 className="practice-panel-title">
              Sửa lỗi Logic, Câu mơ hồ &amp; Phân tích Tiếng Việt
            </h2>
          </div>
          <ScorePill
            label="Đã đạt chuẩn"
            points={`${totalCompleted}/${practiceBank.errorFixExercises.length}`}
            tone="jade"
            size="sm"
          />
        </div>

        <div className="practice-mode-pills" role="tablist" aria-label="Lọc theo chuyên đề Tiếng Việt">
          {TOPIC_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filterId === f.id}
              className="practice-mode-pill"
              data-active={filterId === f.id ? 'true' : 'false'}
              onClick={() => handleFilterChange(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {activeExercise && (
        <div className="error-fixer-layout">
          {/* Danh sách bài bên trái */}
          <aside className="paper-card error-fixer-rail" aria-label="Danh sách bài thực hành Tiếng Việt">
            <div className="error-fixer-rail-head">
              <span className="section-kicker">
                Danh sách ({filteredExercises.length} bài)
              </span>
            </div>
            <ul className="error-fixer-list">
              {filteredExercises.map((item, idx) => {
                const entry = progress.errorFixes[item.id];
                const isActive = item.id === activeExercise.id;
                const hasDraft = Boolean(entry?.draft?.trim());
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="error-fixer-item"
                      data-active={isActive ? 'true' : 'false'}
                      data-completed={entry?.completed ? 'true' : 'false'}
                      onClick={() => handleSelectExercise(item.id)}
                    >
                      <span className="error-fixer-item-top">
                        <span className="font-mono error-fixer-item-num">
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="error-fixer-topic-tag">
                          {VIETNAMESE_TOPIC_LABELS[item.topicId] ?? item.topicId}
                        </span>
                        {entry?.completed ? (
                          <span className="mastery-mini-badge mastery-mini-badge--done">
                            ✓ Đạt
                          </span>
                        ) : hasDraft ? (
                          <span className="mastery-mini-badge mastery-mini-badge--draft">
                            Có nháp
                          </span>
                        ) : null}
                      </span>
                      <span className="error-fixer-item-title">{item.subType}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Không gian làm bài & so sánh song song */}
          <article className="paper-card error-fixer-workspace editorial-stack">
            <header className="error-fixer-head">
              <div className="quiz-card-badges">
                <ScorePill
                  label={
                    VIETNAMESE_TOPIC_LABELS[activeExercise.topicId] ??
                    activeExercise.topicId
                  }
                  tone={TOPIC_TONES[activeExercise.topicId] ?? 'ochre'}
                  size="sm"
                />
                <span className="meta-tag">{activeExercise.subType}</span>
                {isCompleted && (
                  <ScorePill label="✓ Đã hoàn thành" tone="jade" size="sm" />
                )}
              </div>

              <Link
                to={`/tieng-viet/${activeExercise.topicId}`}
                className="btn btn-ghost btn-sm"
              >
                Xem lý thuyết chuyên đề →
              </Link>
            </header>

            <div className="error-fixer-prompt-box">
              <p className="error-fixer-prompt">{activeExercise.prompt}</p>
              <div className="error-fixer-sentence">
                <span className="error-fixer-sentence-label">
                  {isSentenceRewrite ? 'Câu gốc có lỗi:' : 'Ngữ liệu cần phân tích:'}
                </span>
                <p>“{activeExercise.faultySentence}”</p>
              </div>
            </div>

            {/* Gợi ý từng bước (ẩn mặc định để tự tư duy) */}
            <div className="error-fixer-hints-wrap">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowHints((prev) => !prev)}
                aria-expanded={showHints}
              >
                {showHints
                  ? 'Ẩn gợi ý cách bắt bệnh'
                  : `Mở gợi ý bắt bệnh (${activeExercise.hints.length})`}
              </button>

              {showHints && (
                <ul className="bullet-list error-fixer-hints-list">
                  {activeExercise.hints.map((hint, hIdx) => (
                    <li key={hIdx}>{hint}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Khung tự gõ câu sửa hoàn chỉnh */}
            <div className="editorial-stack">
              <div className="editor-label-row">
                <label
                  htmlFor={`error-fix-input-${activeExercise.id}`}
                  className="editor-label"
                >
                  {isSentenceRewrite
                    ? 'Tự gõ chẩn đoán lỗi & VIẾT LẠI TRỌN VẸN câu đã sửa:'
                    : 'Tự gõ câu trả lời phân tích đầy đủ 4 bước:'}
                </label>
                <span className="editor-autosave-tag font-mono">
                  {userDraft.trim() ? '✓ Tự động lưu vào localStorage' : 'Nháp trống'}
                </span>
              </div>

              <textarea
                id={`error-fix-input-${activeExercise.id}`}
                className="editorial-textarea"
                rows={5}
                value={userDraft}
                onChange={(e) =>
                  updateErrorFixDraft(activeExercise.id, e.target.value)
                }
                placeholder={
                  isSentenceRewrite
                    ? 'Ví dụ: Lỗi logic (...) vì... → Câu sửa hoàn chỉnh: ... (nhớ viết trọn câu đủ chủ – vị – dấu chấm!)'
                    : 'Chỉ ra cụm từ ngữ trong ngoặc kép "..." + nêu đủ 3 lớp tác dụng...'
                }
              />

              <div className="error-fixer-action-row">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setShowComparison((prev) => !prev)}
                >
                  {showComparison
                    ? 'Ẩn phần đối chiếu đáp án mẫu'
                    : 'So sánh song song với đáp án mẫu & Checklist →'}
                </button>

                {(userDraft.trim() || checkedIndexes.length > 0) && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      resetErrorFixProgress(activeExercise.id);
                      setShowComparison(false);
                    }}
                  >
                    Làm lại bài này
                  </button>
                )}
              </div>
            </div>

            {/* So sánh song song + Checklist tiêu chí bắt buộc */}
            {showComparison && (
              <div className="error-fixer-compare-section editorial-stack">
                <div className="editorial-grid editorial-grid--2">
                  <div className="compare-pane compare-pane--user">
                    <div className="compare-pane-head">
                      <span className="compare-pane-kicker">Bài viết của bạn</span>
                      <span className="font-mono text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                        {userDraft.trim()
                          ? `${userDraft.trim().split(/\s+/).length} chữ`
                          : 'Chưa nhập'}
                      </span>
                    </div>
                    <p className="compare-pane-body">
                      {userDraft.trim() ||
                        'Bạn chưa nhập câu sửa. Hãy tự gõ câu trả lời phía trên rồi đối chiếu với cột bên phải.'}
                    </p>
                  </div>

                  <div className="compare-pane compare-pane--model">
                    <div className="compare-pane-head">
                      <span className="compare-pane-kicker">Đáp án mẫu đạt trọn điểm</span>
                      <ScorePill label="Chuẩn Sở" tone="jade" size="sm" />
                    </div>
                    <p className="compare-pane-body" style={{ whiteSpace: 'pre-line' }}>
                      {activeExercise.modelAnswer}
                    </p>
                  </div>
                </div>

                <div className="editorial-note editorial-note--ochre">
                  <div>
                    <span className="editorial-note-label">Lưu ý giám khảo:</span>
                    {activeExercise.analysis}
                  </div>
                </div>

                {/* Checklist tiêu chí bắt buộc */}
                <div className="rubric-check-box">
                  <div className="rubric-check-head">
                    <div>
                      <span className="section-kicker">Tự rà tiêu chí bắt buộc</span>
                      <h3 style={{ fontSize: 'var(--text-md)' }}>
                        Tick đủ {activeExercise.checklistCriteria.length} tiêu chí để xác nhận đạt chuẩn
                      </h3>
                    </div>
                    <ScorePill
                      label={`${checkedIndexes.length}/${activeExercise.checklistCriteria.length} tiêu chí`}
                      tone={isCompleted ? 'jade' : 'neutral'}
                      size="sm"
                    />
                  </div>

                  <ul className="rubric-check-list">
                    {activeExercise.checklistCriteria.map((criterion, cIdx) => {
                      const checked = checkedIndexes.includes(cIdx);
                      return (
                        <li key={cIdx}>
                          <label
                            className="rubric-check-row"
                            data-checked={checked ? 'true' : 'false'}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleErrorFixCriterion(
                                  activeExercise.id,
                                  cIdx,
                                  activeExercise.checklistCriteria.length,
                                )
                              }
                            />
                            <span>{criterion}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}

            <footer className="quiz-card-footer">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!prevExercise}
                onClick={() => prevExercise && handleSelectExercise(prevExercise.id)}
              >
                ← Bài trước
              </button>
              <span className="font-mono text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                Bài {activeIndex + 1} / {filteredExercises.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!nextExercise}
                onClick={() => nextExercise && handleSelectExercise(nextExercise.id)}
              >
                Bài tiếp →
              </button>
            </footer>
          </article>
        </div>
      )}
    </div>
  );
}
