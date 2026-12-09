import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLessonById, practiceBank } from '../../data/index.js';
import { useExamTimer } from '../../hooks/useExamTimer.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import {
  formatLessonNumber,
  normalizeVietnamese,
} from '../../utils/vietnameseText.js';
import { SlideOverDrawer } from '../ui/index.js';

// Ước lượng chuẩn giấy thi A4 viết tay tiếng Việt (~21–22 chữ/dòng, khớp chuẩn 6 bài mẫu 11–12 dòng)
const WORDS_PER_HANDWRITTEN_LINE = 22;
const METER_MAX_LINES = 16;

function computeEssayMetrics(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { wordCount: 0, estimatedLines: 0 };
  }
  const paragraphs = trimmed
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  let wordCount = 0;
  let estimatedLines = 0;

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean).length;
    wordCount += words;
    estimatedLines += Math.max(1, Math.ceil(words / WORDS_PER_HANDWRITTEN_LINE));
  }

  return { wordCount, estimatedLines };
}

function formatScoreVN(points) {
  const fixed = Number.isInteger(points * 10)
    ? points.toFixed(1)
    : points.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

export default function EssayRubricGrader() {
  const {
    progress,
    updateEssayDraft,
    toggleEssayRubricStep,
    resetEssayProgress,
  } = useStudyProgress();
  const timer = useExamTimer();

  const prompts = practiceBank.essayPrompts;
  const [activeEssayId, setActiveEssayId] = useState(prompts[0]?.id ?? 'es-01');
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Chống Spoiler mặc định: ẩn bài mẫu 2,0đ cho đến khi học sinh chủ động bấm mở
  const [showModelEssay, setShowModelEssay] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(true);

  const activeEssay = useMemo(
    () => prompts.find((item) => item.id === activeEssayId) ?? prompts[0],
    [prompts, activeEssayId],
  );
  const activeIdx = activeEssay
    ? prompts.findIndex((item) => item.id === activeEssay.id)
    : 0;
  const prevEssay = activeIdx > 0 ? prompts[activeIdx - 1] : null;
  const nextEssay =
    activeIdx >= 0 && activeIdx < prompts.length - 1
      ? prompts[activeIdx + 1]
      : null;

  const savedEntry = activeEssay ? progress.essays[activeEssay.id] : null;
  const draft = savedEntry?.draft ?? '';
  const checkedStepIds = savedEntry?.checkedStepIds ?? [];
  const selfScore = savedEntry?.score ?? 0;

  const metrics = useMemo(() => computeEssayMetrics(draft), [draft]);
  const normalizedDraft = useMemo(() => normalizeVietnamese(draft), [draft]);

  const linkedLesson = activeEssay ? getLessonById(activeEssay.lessonId) : null;

  // Chuẩn dung lượng Câu 5 theo cẩm nang Sở TP.HCM: 8–12 dòng (~170–265 chữ)
  const lineStatus = useMemo(() => {
    if (metrics.wordCount === 0) {
      return {
        tone: 'neutral',
        label: 'Chưa viết bài',
        message: 'Mục tiêu dung lượng chuẩn: 8–12 dòng giấy thi (~170–265 chữ).',
      };
    }
    if (metrics.estimatedLines < 8) {
      return {
        tone: 'vermilion',
        label: `Còn ngắn (${metrics.estimatedLines} dòng)`,
        message: `Cần viết thêm khoảng ${8 - metrics.estimatedLines} dòng nữa để chạm vùng xanh chuẩn 8–12 dòng.`,
      };
    }
    if (metrics.estimatedLines <= 12) {
      return {
        tone: 'jade',
        label: `✓ Chuẩn 8–12 dòng (${metrics.estimatedLines} dòng)`,
        message:
          'Dung lượng rất đẹp! Rà soát đủ phản đề nhẹ và liên hệ hành động cụ thể.',
      };
    }
    return {
      tone: 'ochre',
      label: `Hơi dài (${metrics.estimatedLines} dòng)`,
      message:
        'Đoạn viết vượt quá 12 dòng — nên cô đọng diễn đạt để giữ nhịp 30 phút phòng thi.',
    };
  }, [metrics]);

  const handleSelectEssay = (nextId) => {
    setActiveEssayId(nextId);
    setDrawerOpen(false);
    // Đổi đề luôn ẩn bài mẫu để chống spoiler
    setShowModelEssay(false);
  };

  const handleDraftChange = (nextText) => {
    if (!activeEssay) return;
    const nextMetrics = computeEssayMetrics(nextText);
    updateEssayDraft(activeEssay.id, nextText, nextMetrics);
  };

  const isEssayTimerActive = timer.isActive && timer.modeId === 'essay-15';
  const handleEssayTimerClick = () => {
    if (isEssayTimerActive) {
      if (timer.status === 'running') {
        timer.pause();
      } else {
        timer.resume();
      }
      return;
    }
    timer.setMode('essay-15');
    timer.start();
  };

  if (!activeEssay) return null;

  const maxScore = activeEssay.rubricSteps.reduce(
    (sum, step) => sum + step.points,
    0,
  );
  const scorePercent =
    maxScore > 0 ? Math.min(100, Math.round((selfScore / maxScore) * 100)) : 0;

  // Vị trí kim thước đo dung lượng (thang 0 → 16 dòng, vùng chuẩn 8–12 dòng nằm từ 50% → 75%)
  const meterPercent = Math.min(
    100,
    Math.max(0, (metrics.estimatedLines / METER_MAX_LINES) * 100),
  );

  return (
    <div className="essay-root">
      {/* Thanh chọn đề gọn + Nút Bấm giờ 15p viết Câu 5 */}
      <div
        className="practice-workspace-bar"
        role="region"
        aria-label="Chọn đề Câu 5 và bấm giờ"
      >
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
              data-tone={
                selfScore >= 1.5
                  ? 'jade'
                  : draft.trim()
                    ? 'ochre'
                    : 'vermilion'
              }
              aria-hidden="true"
            />
            <span className="practice-trigger-index font-mono">
              Đề 0{activeIdx + 1}/0{prompts.length}
            </span>
            <span className="practice-trigger-sep" aria-hidden="true">
              ·
            </span>
            <span className="practice-trigger-title">{activeEssay.title}</span>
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
              disabled={!prevEssay}
              onClick={() => prevEssay && handleSelectEssay(prevEssay.id)}
              aria-label="Đề trước"
              title="Đề trước"
            >
              ←
            </button>
            <button
              type="button"
              className="btn-icon practice-arrow-btn"
              disabled={!nextEssay}
              onClick={() => nextEssay && handleSelectEssay(nextEssay.id)}
              aria-label="Đề tiếp theo"
              title="Đề tiếp theo"
            >
              →
            </button>
          </div>
        </div>

        <div className="practice-bar-right">
          <span
            className="practice-progress-chip font-mono"
            data-tone={selfScore >= 1.5 ? 'jade' : selfScore > 0 ? 'ochre' : 'neutral'}
          >
            {formatScoreVN(selfScore)} / {formatScoreVN(maxScore)}
          </span>

          <button
            type="button"
            className="essay-timer-btn"
            data-running={
              isEssayTimerActive && timer.status === 'running' ? 'true' : 'false'
            }
            data-active={isEssayTimerActive ? 'true' : 'false'}
            onClick={handleEssayTimerClick}
          >
            <span aria-hidden="true">⏱</span>
            {isEssayTimerActive ? (
              <span className="font-mono">
                {timer.formattedRemaining}
                {timer.status === 'paused' ? ' · Tạm dừng' : ''}
              </span>
            ) : (
              <span>Bấm giờ 15p viết Câu 5</span>
            )}
          </button>
        </div>
      </div>

      {/* Đề bài & Ngữ liệu trích dẫn */}
      <section className="paper-card essay-prompt-card">
        <div className="essay-prompt-head">
          <div className="meta-inline">
            <span className="meta-inline-item--vermilion">
              Câu 5 · Vận dụng
            </span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span className="font-mono">2,0đ</span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span className="font-mono">
              Chuẩn {activeEssay.targetLines[0]}–{activeEssay.targetLines[1]} dòng
            </span>
          </div>

          {linkedLesson && (
            <Link
              to={`/dang-bai/${linkedLesson.id}`}
              className="essay-lesson-link"
            >
              Dạng {formatLessonNumber(linkedLesson.number)}: {linkedLesson.title}{' '}
              →
            </Link>
          )}
        </div>

        <blockquote className="essay-excerpt">{activeEssay.excerpt}</blockquote>
        <p className="essay-prompt-question">
          <strong>Yêu cầu đề bài:</strong> {activeEssay.prompt}
        </p>
      </section>

      {/* Khung soạn thảo thoáng (font-sans) + Thước đo dung lượng 8–12 dòng trực quan */}
      <section className="paper-card essay-editor-card">
        <div className="essay-editor-head">
          <div className="essay-editor-title-group">
            <label
              htmlFor={`essay-textarea-${activeEssay.id}`}
              className="essay-editor-label"
            >
              Khung viết đoạn văn Câu 5
            </label>
            <span
              className="practice-autosave"
              data-saved={savedEntry?.updatedAt ? 'true' : 'false'}
            >
              {savedEntry?.updatedAt
                ? '✓ Đã tự động lưu'
                : 'Tự động lưu khi bạn gõ'}
            </span>
          </div>

          <div className="essay-metrics-inline" aria-live="polite">
            <span className="essay-metric-num font-mono">
              {metrics.wordCount} chữ
            </span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span className="essay-metric-num font-mono">
              ≈ {metrics.estimatedLines} dòng
            </span>
            <span
              className="essay-line-badge"
              data-tone={lineStatus.tone}
            >
              {lineStatus.label}
            </span>
          </div>
        </div>

        {/* Thước đo dung lượng 8–12 dòng trực quan (Visual Line Meter) */}
        <div className="line-meter">
          <div
            className="line-meter-track"
            role="meter"
            aria-label="Thước đo dung lượng chuẩn 8 đến 12 dòng"
            aria-valuemin={0}
            aria-valuemax={METER_MAX_LINES}
            aria-valuenow={metrics.estimatedLines}
            aria-valuetext={`${metrics.estimatedLines} dòng (${metrics.wordCount} chữ)`}
          >
            {/* Vùng xanh chuẩn 8–12 dòng (50% → 75% trên thang 0–16) */}
            <div className="line-meter-target" aria-hidden="true" />
            {/* Thanh tiến độ thực tế */}
            <div
              className="line-meter-fill"
              data-tone={lineStatus.tone}
              style={{ width: `${meterPercent}%` }}
            />
            {/* Kim chỉ vị trí thời gian thực */}
            <div
              className="line-meter-needle"
              data-tone={lineStatus.tone}
              style={{ left: `${meterPercent}%` }}
              aria-hidden="true"
            />
          </div>

          <div className="line-meter-scale font-mono" aria-hidden="true">
            <span className="line-meter-tick line-meter-tick--0">0</span>
            <span className="line-meter-tick line-meter-tick--8">8 dòng</span>
            <span className="line-meter-tick line-meter-tick--12">12 dòng</span>
            <span className="line-meter-tick line-meter-tick--16">16+</span>
          </div>

          <p className="line-meter-hint">{lineStatus.message}</p>
        </div>

        <textarea
          id={`essay-textarea-${activeEssay.id}`}
          className="practice-textarea practice-textarea--essay"
          rows={9}
          value={draft}
          onChange={(e) => handleDraftChange(e.target.value)}
          placeholder="Bắt đầu ngay câu 1 bằng lập trường / thông điệp duy nhất, triển khai 2 lí lẽ (Thứ nhất... Thứ hai...), thêm 1 câu mở rộng hoặc phản đề nhẹ (Tuy nhiên...) và chốt bằng hành động cụ thể của học sinh lớp 12..."
        />

        <div className="essay-editor-footer">
          <div className="essay-editor-actions">
            <button
              type="button"
              className={
                showModelEssay
                  ? 'btn btn-secondary btn-sm'
                  : 'btn btn-primary btn-sm'
              }
              onClick={() => setShowModelEssay((prev) => !prev)}
              aria-expanded={showModelEssay}
            >
              {showModelEssay
                ? 'Ẩn bài mẫu 2,0đ'
                : 'Mở bài mẫu 2,0đ đối chiếu'}
            </button>

            {(draft.trim() || checkedStepIds.length > 0) && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => resetEssayProgress(activeEssay.id)}
              >
                Xóa nháp &amp; chấm lại
              </button>
            )}
          </div>

          <span className="essay-spoiler-note">
            {showModelEssay
              ? 'Đang mở bài mẫu để đối chiếu từng lớp ý'
              : 'Bài mẫu đang ẩn để bạn tự viết trọn ý trước'}
          </span>
        </div>
      </section>

      {/* Bảng tự chấm Ba-rem phẳng + Bài mẫu 2,0đ (chỉ mở khi học sinh bấm) */}
      <div
        className={
          showModelEssay ? 'essay-grading-split' : 'essay-grading-single'
        }
      >
        <section
          className="paper-card essay-rubric-card"
          aria-label="Bảng checkbox tự chấm ba-rem Câu 5"
        >
          <div className="essay-rubric-header">
            <div>
              <h3 className="essay-section-title">Tự chấm ba-rem 2,0đ</h3>
              <p className="essay-section-sub">
                Đã đạt {checkedStepIds.length}/{activeEssay.rubricSteps.length}{' '}
                lớp ý · Từ khóa tự bật xanh khi xuất hiện trong bài viết
              </p>
            </div>
            <span
              className="essay-total-score font-mono"
              data-tone={
                selfScore >= 1.5
                  ? 'jade'
                  : selfScore >= 1
                    ? 'ochre'
                    : 'vermilion'
              }
            >
              {formatScoreVN(selfScore)} / {formatScoreVN(maxScore)}
            </span>
          </div>

          <div
            className="essay-score-track"
            role="progressbar"
            aria-valuenow={selfScore}
            aria-valuemin={0}
            aria-valuemax={maxScore}
            aria-label="Tiến độ điểm tự chấm Câu 5"
          >
            <div
              className="essay-score-fill"
              data-tone={
                selfScore >= 1.5
                  ? 'jade'
                  : selfScore >= 1
                    ? 'ochre'
                    : 'vermilion'
              }
              style={{ width: `${scorePercent}%` }}
            />
          </div>

          <div className="essay-rubric-list">
            {activeEssay.rubricSteps.map((step) => {
              const checked = checkedStepIds.includes(step.id);
              return (
                <label
                  key={step.id}
                  className="essay-rubric-row"
                  data-checked={checked ? 'true' : 'false'}
                >
                  <div className="essay-rubric-row-top">
                    <div className="essay-rubric-check-wrap">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleEssayRubricStep(
                            activeEssay.id,
                            step.id,
                            activeEssay.rubricSteps,
                          )
                        }
                      />
                      <span className="essay-rubric-label">{step.label}</span>
                    </div>
                    <span
                      className="essay-rubric-pts font-mono"
                      data-checked={checked ? 'true' : 'false'}
                    >
                      +{formatScoreVN(step.points)}
                    </span>
                  </div>

                  <p className="essay-rubric-guide">{step.guide}</p>

                  {step.keywords?.length > 0 && (
                    <div className="essay-kw-row">
                      <span className="essay-kw-prefix">Từ khóa:</span>
                      {step.keywords.map((kw) => {
                        const matched =
                          normalizedDraft.length > 0 &&
                          normalizedDraft.includes(normalizeVietnamese(kw));
                        return (
                          <span
                            key={kw}
                            className="essay-kw-chip"
                            data-matched={matched ? 'true' : 'false'}
                            title={
                              matched
                                ? 'Đã xuất hiện trong bài viết của bạn'
                                : 'Chưa thấy từ khóa này trong bài viết'
                            }
                          >
                            {matched ? '✓ ' : ''}
                            {kw}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </label>
              );
            })}
          </div>
        </section>

        {showModelEssay && (
          <section
            className="paper-card essay-model-card"
            aria-label="Bài mẫu đạt trọn 2,0 điểm"
          >
            <div className="essay-rubric-header">
              <div>
                <h3 className="essay-section-title">
                  Bài mẫu đạt trọn 2,0 điểm
                </h3>
                <p className="essay-section-sub">
                  Đối chiếu chuẩn Sở · {activeEssay.modelEssay.lineCount} dòng
                </p>
              </div>
              <span className="essay-model-badge font-mono">2,0/2,0đ</span>
            </div>

            <div className="essay-model-text">
              <p>{activeEssay.modelEssay.text}</p>
            </div>

            <div className="essay-breakdown-block">
              <div className="essay-breakdown-head">
                <span className="essay-breakdown-label">
                  Giải phẫu từng lớp ăn điểm
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowBreakdown((prev) => !prev)}
                >
                  {showBreakdown ? 'Thu gọn ▴' : 'Mở giải phẫu ▾'}
                </button>
              </div>

              {showBreakdown && (
                <div className="essay-breakdown-list">
                  {activeEssay.modelEssay.breakdown.map((item) => {
                    const matchedStep = activeEssay.rubricSteps.find(
                      (s) => s.id === item.stepId,
                    );
                    return (
                      <div key={item.stepId} className="essay-breakdown-item">
                        <div className="essay-breakdown-item-top">
                          <strong className="essay-breakdown-step">
                            {matchedStep?.label ?? item.stepId}
                          </strong>
                          {matchedStep && (
                            <span className="essay-breakdown-pts font-mono">
                              +{formatScoreVN(matchedStep.points)}
                            </span>
                          )}
                        </div>
                        <p className="essay-breakdown-quote">“{item.quote}”</p>
                        <p className="essay-breakdown-note">{item.note}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Ngăn kéo chọn 6 đề Xưởng viết Câu 5 */}
      <SlideOverDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="6 Đề luyện viết Câu 5 (2,0đ)"
        subtitle="Vận dụng · Dạng 18, Dạng 19, Dạng 20"
        side="right"
        size="md"
      >
        <div className="practice-drawer-content">
          <ul className="practice-drawer-list">
            {prompts.map((item, idx) => {
              const entry = progress.essays[item.id];
              const isActive = item.id === activeEssay.id;
              const lessonNum = item.lessonId.replace('dang-', '');
              const hasScore = (entry?.checkedStepIds?.length ?? 0) > 0;
              const hasDraft = Boolean(entry?.draft?.trim());

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className="practice-drawer-item"
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => handleSelectEssay(item.id)}
                  >
                    <div className="practice-drawer-item-top">
                      <span className="practice-drawer-num font-mono">
                        Đề 0{idx + 1} · Dạng {lessonNum}
                      </span>
                      {hasScore ? (
                        <span className="practice-drawer-status practice-drawer-status--done font-mono">
                          ✓ {formatScoreVN(entry.score)}/2,0đ
                        </span>
                      ) : hasDraft ? (
                        <span className="practice-drawer-status practice-drawer-status--draft">
                          Có nháp
                        </span>
                      ) : null}
                    </div>
                    <span className="practice-drawer-item-title">
                      {item.title}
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
