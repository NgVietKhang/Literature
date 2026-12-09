import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { practiceBank } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import { VIETNAMESE_TOPIC_LABELS } from '../../utils/vietnameseText.js';
import { SlideOverDrawer } from '../ui/index.js';

const TOPIC_FILTERS = [
  { id: 'all', label: 'Tất cả 16', count: 16 },
  { id: 'loi-logic', label: 'Lỗi logic', count: 4 },
  { id: 'cau-mo-ho', label: 'Câu mơ hồ', count: 4 },
  { id: 'noi-mia', label: 'Nói mỉa', count: 4 },
  { id: 'nghich-ngu', label: 'Nghịch ngữ', count: 4 },
];

const TOPIC_TONES = {
  'loi-logic': 'vermilion',
  'cau-mo-ho': 'ochre',
  'noi-mia': 'jade',
  'nghich-ngu': 'ochre',
};

export default function ErrorFixer() {
  const {
    progress,
    updateErrorFixDraft,
    toggleErrorFixCriterion,
    resetErrorFixProgress,
  } = useStudyProgress();

  // Mặc định hiển thị đủ 16 bài theo thiết kế Phase UI-5
  const [filterId, setFilterId] = useState('all');
  const [activeId, setActiveId] = useState(
    () => practiceBank.errorFixExercises[0]?.id ?? '',
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const filteredExercises = useMemo(() => {
    const all = practiceBank.errorFixExercises;
    if (filterId === 'all') return all;
    return all.filter((item) => item.topicId === filterId);
  }, [filterId]);

  const activeExercise = useMemo(() => {
    const exact = filteredExercises.find((item) => item.id === activeId);
    return exact ?? filteredExercises[0] ?? null;
  }, [filteredExercises, activeId]);

  const activeIndex = activeExercise
    ? filteredExercises.findIndex((item) => item.id === activeExercise.id)
    : -1;
  const prevExercise =
    activeIndex > 0 ? filteredExercises[activeIndex - 1] : null;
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
    setDrawerOpen(false);
    const saved = progress.errorFixes[nextId];
    setShowComparison(
      Boolean(saved?.checkedCriteriaIndexes?.length > 0 || saved?.completed),
    );
  };

  const handleFilterChange = (nextFilter) => {
    setFilterId(nextFilter);
    setShowHints(false);
    const nextList =
      nextFilter === 'all'
        ? practiceBank.errorFixExercises
        : practiceBank.errorFixExercises.filter(
            (item) => item.topicId === nextFilter,
          );
    if (nextList.length > 0 && !nextList.some((item) => item.id === activeId)) {
      const firstId = nextList[0].id;
      setActiveId(firstId);
      const saved = progress.errorFixes[firstId];
      setShowComparison(
        Boolean(saved?.checkedCriteriaIndexes?.length > 0 || saved?.completed),
      );
    }
  };

  if (!activeExercise) return null;

  const isSentenceRewrite =
    activeExercise.topicId === 'loi-logic' ||
    activeExercise.topicId === 'cau-mo-ho';
  const topicLabel =
    VIETNAMESE_TOPIC_LABELS[activeExercise.topicId] ?? activeExercise.topicId;
  const topicTone = TOPIC_TONES[activeExercise.topicId] ?? 'ochre';

  const criteriaTotal = activeExercise.checklistCriteria.length;
  const criteriaChecked = checkedIndexes.length;
  const criteriaPercent =
    criteriaTotal > 0 ? Math.round((criteriaChecked / criteriaTotal) * 100) : 0;

  const draftWordCount = userDraft.trim()
    ? userDraft.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className="efix-root">
      {/* Thanh điều hướng bài gọn giải phóng toàn bộ chiều ngang làm bài */}
      <div className="practice-workspace-bar" role="region" aria-label="Điều hướng bài sửa lỗi Tiếng Việt">
        <div className="practice-bar-left">
          <button
            type="button"
            className="practice-drawer-trigger"
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
          >
            <span
              className="practice-status-dot"
              data-tone={isCompleted ? 'jade' : userDraft.trim() ? 'ochre' : topicTone}
              aria-hidden="true"
            />
            <span className="practice-trigger-index font-mono">
              Bài {String(activeIndex + 1).padStart(2, '0')}/
              {String(filteredExercises.length).padStart(2, '0')}
            </span>
            <span className="practice-trigger-sep" aria-hidden="true">
              ·
            </span>
            <span className="practice-trigger-title">
              {topicLabel}: {activeExercise.subType}
            </span>
            <svg
              className="practice-trigger-chevron"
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

          <div className="practice-bar-arrows">
            <button
              type="button"
              className="btn-icon practice-arrow-btn"
              disabled={!prevExercise}
              onClick={() => prevExercise && handleSelectExercise(prevExercise.id)}
              aria-label="Bài trước"
              title="Bài trước"
            >
              ←
            </button>
            <button
              type="button"
              className="btn-icon practice-arrow-btn"
              disabled={!nextExercise}
              onClick={() => nextExercise && handleSelectExercise(nextExercise.id)}
              aria-label="Bài tiếp theo"
              title="Bài tiếp theo"
            >
              →
            </button>
          </div>
        </div>

        <div className="practice-bar-right">
          <span
            className="practice-progress-chip font-mono"
            data-tone={totalCompleted > 0 ? 'jade' : 'neutral'}
          >
            Đạt {totalCompleted}/{practiceBank.errorFixExercises.length}
          </span>
          <Link
            to={`/tieng-viet/${activeExercise.topicId}`}
            className="btn btn-ghost btn-sm practice-theory-link"
          >
            Lý thuyết →
          </Link>
        </div>
      </div>

      {/* Không gian làm bài toàn chiều ngang theo dòng chảy 3 bước tự nhiên */}
      <article className="paper-card efix-workspace">
        {/* Bước 1: Đề bài & Câu gốc cỡ Lora thoáng */}
        <section className="efix-step" aria-label="Bước 1: Đề bài và câu gốc">
          <div className="efix-step-head">
            <span className="efix-step-num font-mono">01</span>
            <div className="meta-inline">
              <span className={`meta-inline-item--${topicTone}`}>
                {topicLabel}
              </span>
              <span className="meta-inline-sep" aria-hidden="true">
                ·
              </span>
              <span>{activeExercise.subType}</span>
              {isCompleted && (
                <>
                  <span className="meta-inline-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="meta-inline-item--jade">✓ Đã đạt chuẩn</span>
                </>
              )}
            </div>
          </div>

          <h2 className="efix-prompt">{activeExercise.prompt}</h2>

          <div
            className="efix-source-box"
            data-kind={isSentenceRewrite ? 'rewrite' : 'analysis'}
          >
            <span className="efix-source-label">
              {isSentenceRewrite ? 'Câu gốc có lỗi' : 'Ngữ liệu cần phân tích'}
            </span>
            <p className="efix-source-text">“{activeExercise.faultySentence}”</p>
          </div>
        </section>

        {/* Bước 2: Khung tự gõ câu sửa + Gợi ý bắt bệnh gọn ở góc */}
        <section className="efix-step" aria-label="Bước 2: Tự viết câu sửa">
          <div className="efix-editor-head">
            <div className="efix-step-head">
              <span className="efix-step-num font-mono">02</span>
              <label
                htmlFor={`error-fix-input-${activeExercise.id}`}
                className="efix-editor-label"
              >
                {isSentenceRewrite
                  ? 'Chẩn đoán lỗi & viết lại trọn vẹn câu sửa'
                  : 'Viết câu trả lời phân tích đầy đủ'}
              </label>
            </div>

            <div className="efix-editor-tools">
              <span
                className="practice-autosave"
                data-saved={userDraft.trim() ? 'true' : 'false'}
              >
                {userDraft.trim() ? '✓ Đã tự động lưu' : 'Tự động lưu khi gõ'}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowHints((prev) => !prev)}
                aria-expanded={showHints}
              >
                {showHints
                  ? 'Ẩn gợi ý'
                  : `Gợi ý bắt bệnh (${activeExercise.hints.length})`}
              </button>
            </div>
          </div>

          {showHints && (
            <div className="efix-hints-box">
              <ul className="bullet-list">
                {activeExercise.hints.map((hint, hIdx) => (
                  <li key={hIdx}>{hint}</li>
                ))}
              </ul>
            </div>
          )}

          <textarea
            id={`error-fix-input-${activeExercise.id}`}
            className="practice-textarea"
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

          <div className="efix-action-row">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setShowComparison((prev) => !prev)}
            >
              {showComparison
                ? 'Ẩn phần đối chiếu đáp án'
                : 'Đối chiếu đáp án chuẩn Sở & Tự rà tiêu chí →'}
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
        </section>

        {/* Bước 3: Đối chiếu 2 cột Bài của bạn vs Đáp án chuẩn Sở + Checklist tiêu chí */}
        {showComparison && (
          <section
            className="efix-step efix-step--compare"
            aria-label="Bước 3: Đối chiếu đáp án và rà tiêu chí"
          >
            <div className="efix-step-head">
              <span className="efix-step-num font-mono">03</span>
              <h3 className="efix-compare-title">
                Đối chiếu đáp án chuẩn Sở &amp; Tự rà tiêu chí
              </h3>
            </div>

            <div className="efix-compare-grid">
              <div className="efix-compare-col">
                <div className="efix-compare-col-head">
                  <span className="efix-compare-col-label">Bài của bạn</span>
                  <span className="efix-compare-meta font-mono">
                    {draftWordCount > 0 ? `${draftWordCount} chữ` : 'Chưa nhập'}
                  </span>
                </div>
                <p className="efix-compare-body">
                  {userDraft.trim() ||
                    'Bạn chưa nhập câu sửa. Hãy tự gõ câu trả lời ở Bước 2 rồi đối chiếu với cột bên phải.'}
                </p>
              </div>

              <div className="efix-compare-col efix-compare-col--model">
                <div className="efix-compare-col-head">
                  <span className="efix-compare-col-label efix-compare-col-label--jade">
                    Đáp án chuẩn Sở
                  </span>
                  <span className="efix-model-tag">Trọn điểm</span>
                </div>
                <p
                  className="efix-compare-body"
                  style={{ whiteSpace: 'pre-line' }}
                >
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

            {/* Checklist tiêu chí kèm thanh hoàn thành X/Y tiêu chí */}
            <div className="efix-checklist">
              <div className="efix-checklist-head">
                <div>
                  <h4 className="efix-checklist-title">
                    Tự rà tiêu chí bắt buộc
                  </h4>
                  <p className="efix-checklist-sub">
                    Tick đủ {criteriaTotal} tiêu chí để đánh dấu đạt chuẩn bài này
                  </p>
                </div>
                <span
                  className="efix-checklist-count font-mono"
                  data-complete={isCompleted ? 'true' : 'false'}
                >
                  {criteriaChecked}/{criteriaTotal} tiêu chí
                </span>
              </div>

              <div
                className="efix-checklist-track"
                role="progressbar"
                aria-valuenow={criteriaChecked}
                aria-valuemin={0}
                aria-valuemax={criteriaTotal}
                aria-label="Tiến độ hoàn thành tiêu chí"
              >
                <div
                  className="efix-checklist-fill"
                  data-complete={isCompleted ? 'true' : 'false'}
                  style={{ width: `${criteriaPercent}%` }}
                />
              </div>

              <ul className="efix-checklist-items">
                {activeExercise.checklistCriteria.map((criterion, cIdx) => {
                  const checked = checkedIndexes.includes(cIdx);
                  return (
                    <li key={cIdx}>
                      <label
                        className="efix-check-row"
                        data-checked={checked ? 'true' : 'false'}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleErrorFixCriterion(
                              activeExercise.id,
                              cIdx,
                              criteriaTotal,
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
          </section>
        )}

        {/* Điều hướng bài trước / tiếp */}
        <footer className="efix-footer">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!prevExercise}
            onClick={() => prevExercise && handleSelectExercise(prevExercise.id)}
          >
            ← Bài trước
          </button>
          <span className="font-mono efix-footer-pos">
            Bài {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(filteredExercises.length).padStart(2, '0')}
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

      {/* Ngăn kéo chọn 16 bài lọc theo 4 chuyên đề */}
      <SlideOverDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="16 Bài thực hành Tiếng Việt"
        subtitle={`Phụ lục 6 · Đã đạt chuẩn ${totalCompleted}/${practiceBank.errorFixExercises.length} bài`}
        side="right"
        size="md"
      >
        <div className="practice-drawer-content">
          <div
            className="practice-drawer-filters"
            role="tablist"
            aria-label="Lọc theo 4 chuyên đề Tiếng Việt"
          >
            {TOPIC_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filterId === f.id}
                className="pquiz-filter-pill"
                data-active={filterId === f.id ? 'true' : 'false'}
                onClick={() => handleFilterChange(f.id)}
              >
                <span>{f.label}</span>
                {f.id !== 'all' && (
                  <span className="pquiz-filter-count font-mono">{f.count}</span>
                )}
              </button>
            ))}
          </div>

          <ul className="practice-drawer-list">
            {filteredExercises.map((item, idx) => {
              const entry = progress.errorFixes[item.id];
              const isActive = item.id === activeExercise.id;
              const hasDraft = Boolean(entry?.draft?.trim());
              const itemTopic =
                VIETNAMESE_TOPIC_LABELS[item.topicId] ?? item.topicId;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className="practice-drawer-item"
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => handleSelectExercise(item.id)}
                  >
                    <div className="practice-drawer-item-top">
                      <span className="practice-drawer-num font-mono">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="practice-drawer-topic">{itemTopic}</span>
                      {entry?.completed ? (
                        <span className="practice-drawer-status practice-drawer-status--done">
                          ✓ Đạt
                        </span>
                      ) : hasDraft ? (
                        <span className="practice-drawer-status practice-drawer-status--draft">
                          Có nháp
                        </span>
                      ) : null}
                    </div>
                    <span className="practice-drawer-item-title">
                      {item.subType}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </SlideOverDrawer>
    </div>
  );
}
