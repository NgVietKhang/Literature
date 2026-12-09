import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLessonById, practiceBank } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import {
  formatLessonNumber,
  normalizeVietnamese,
} from '../../utils/vietnameseText.js';
import ProgressRing from '../ui/ProgressRing.jsx';
import ScorePill from '../ui/ScorePill.jsx';

// Ước lượng chuẩn giấy thi A4 viết tay tiếng Việt (~21–22 chữ/dòng, khớp chuẩn 6 bài mẫu 11–12 dòng)
const WORDS_PER_HANDWRITTEN_LINE = 22;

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

  const prompts = practiceBank.essayPrompts;
  const [activeEssayId, setActiveEssayId] = useState(prompts[0]?.id ?? 'es-01');
  const [showModelEssay, setShowModelEssay] = useState(true);
  const [showBreakdown, setShowBreakdown] = useState(true);

  const activeEssay = useMemo(
    () => prompts.find((item) => item.id === activeEssayId) ?? prompts[0],
    [prompts, activeEssayId],
  );

  const savedEntry = activeEssay ? progress.essays[activeEssay.id] : null;
  const draft = savedEntry?.draft ?? '';
  const checkedStepIds = savedEntry?.checkedStepIds ?? [];
  const selfScore = savedEntry?.score ?? 0;

  const metrics = useMemo(() => computeEssayMetrics(draft), [draft]);
  const normalizedDraft = useMemo(() => normalizeVietnamese(draft), [draft]);

  const linkedLesson = activeEssay ? getLessonById(activeEssay.lessonId) : null;

  // Chuẩn dung lượng Câu 5 theo cẩm nang Sở TP.HCM: 8–12 dòng (xanh khi đạt chuẩn)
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
        message: `Cần viết thêm khoảng ${8 - metrics.estimatedLines} dòng nữa để chạm ngưỡng chuẩn 8–12 dòng.`,
      };
    }
    if (metrics.estimatedLines <= 12) {
      return {
        tone: 'jade',
        label: `✓ Đạt chuẩn 8–12 dòng (${metrics.estimatedLines} dòng)`,
        message: 'Dung lượng rất đẹp! Rà soát đủ phản đề nhẹ và liên hệ hành động cụ thể.',
      };
    }
    return {
      tone: 'ochre',
      label: `Hơi dài (${metrics.estimatedLines} dòng)`,
      message: 'Đoạn viết vượt quá 12 dòng — hãy cô đọng diễn đạt để bảo toàn quỹ thời gian 30 phút.',
    };
  }, [metrics]);

  const handleDraftChange = (nextText) => {
    if (!activeEssay) return;
    const nextMetrics = computeEssayMetrics(nextText);
    updateEssayDraft(activeEssay.id, nextText, nextMetrics);
  };

  if (!activeEssay) return null;

  const maxScore = activeEssay.rubricSteps.reduce(
    (sum, step) => sum + step.points,
    0,
  );

  return (
    <div className="editorial-stack editorial-stack--lg practice-panel">
      {/* Bộ chọn 6 đề Xưởng viết Câu 5 (Dạng 18, 19, 20) */}
      <section className="paper-card practice-toolbar" aria-label="Chọn 1 trong 6 đề xưởng viết Câu 5">
        <div className="practice-toolbar-head">
          <div>
            <span className="section-kicker">
              Xưởng viết &amp; Tự chấm Câu 5 (2,0 điểm) • Lưu nháp tự động
            </span>
            <h2 className="practice-panel-title">
              6 Đề luyện viết Vận dụng (Dạng 18 – 19 – 20)
            </h2>
          </div>
          <ScorePill
            label="Đề đang chọn"
            points={`${formatScoreVN(selfScore)} / ${formatScoreVN(maxScore)}`}
            tone={selfScore >= 1.5 ? 'jade' : 'van-dung'}
            size="sm"
          />
        </div>

        <div className="essay-selector-grid">
          {prompts.map((item, idx) => {
            const entry = progress.essays[item.id];
            const isActive = item.id === activeEssay.id;
            const lessonNum = item.lessonId.replace('dang-', '');
            const hasScore = (entry?.checkedStepIds?.length ?? 0) > 0;
            const hasDraft = Boolean(entry?.draft?.trim());

            return (
              <button
                key={item.id}
                type="button"
                className="essay-selector-card"
                data-active={isActive ? 'true' : 'false'}
                onClick={() => setActiveEssayId(item.id)}
              >
                <div className="essay-selector-top">
                  <span className="font-mono essay-selector-code">
                    Đề 0{idx + 1} • Dạng {lessonNum}
                  </span>
                  {hasScore ? (
                    <span className="mastery-mini-badge mastery-mini-badge--done font-mono">
                      ✓ {formatScoreVN(entry.score)}/2,0đ
                    </span>
                  ) : hasDraft ? (
                    <span className="mastery-mini-badge mastery-mini-badge--draft">
                      Đã lưu nháp
                    </span>
                  ) : null}
                </div>
                <span className="essay-selector-title">{item.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Đề bài & Ngữ liệu trích dẫn */}
      <section className="paper-card essay-prompt-card editorial-stack">
        <div className="error-fixer-head">
          <div className="quiz-card-badges">
            <ScorePill label="Câu 5 • Vận dụng" points={2.0} tone="van-dung" size="sm" />
            {linkedLesson && (
              <Link
                to={`/dang-bai/${linkedLesson.id}`}
                className="rubric-lesson-chip"
              >
                Dạng {formatLessonNumber(linkedLesson.number)}: {linkedLesson.title} →
              </Link>
            )}
          </div>
          <span className="meta-tag font-mono">
            Chuẩn {activeEssay.targetLines[0]}–{activeEssay.targetLines[1]} dòng
          </span>
        </div>

        <blockquote className="quiz-context-quote">{activeEssay.excerpt}</blockquote>
        <p className="essay-prompt-question">
          <strong>Yêu cầu đề bài:</strong> {activeEssay.prompt}
        </p>
      </section>

      {/* Khung soạn thảo có bộ đếm chữ & ước lượng số dòng */}
      <section className="paper-card essay-editor-card editorial-stack">
        <div className="essay-editor-topbar">
          <div>
            <label htmlFor={`essay-textarea-${activeEssay.id}`} className="editor-label">
              Khung viết đoạn văn Câu 5 (tự động lưu nháp vào localStorage)
            </label>
            <p className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
              {lineStatus.message}
            </p>
          </div>

          <div className="essay-metrics-bar" aria-live="polite">
            <span className="meta-tag font-mono">{metrics.wordCount} chữ</span>
            <span className="meta-tag font-mono">
              ≈ {metrics.estimatedLines} dòng
            </span>
            <ScorePill
              label={lineStatus.label}
              tone={lineStatus.tone}
              size="sm"
            />
          </div>
        </div>

        <textarea
          id={`essay-textarea-${activeEssay.id}`}
          className="editorial-textarea editorial-textarea--essay"
          rows={9}
          value={draft}
          onChange={(e) => handleDraftChange(e.target.value)}
          placeholder="Bắt đầu ngay câu 1 bằng lập trường / thông điệp duy nhất, triển khai 2 lí lẽ (Thứ nhất... Thứ hai...), thêm 1 câu mở rộng/phản đề nhẹ (Tuy nhiên...) và chốt bằng hành động cụ thể của học sinh lớp 12..."
        />

        <div className="essay-editor-footer">
          <span className="editor-autosave-tag font-mono">
            {savedEntry?.updatedAt
              ? '✓ Đã tự động lưu nháp & điểm tự chấm'
              : 'Nháp sẽ tự động lưu ngay khi bạn gõ'}
          </span>

          <div className="essay-editor-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowModelEssay((prev) => !prev)}
            >
              {showModelEssay ? 'Ẩn bài mẫu 2,0/2,0đ' : 'Mở bài mẫu 2,0/2,0đ'}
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
        </div>
      </section>

      {/* Bảng tự chấm Ba-rem bên cạnh Bài mẫu 2,0/2,0đ */}
      <div
        className={
          showModelEssay
            ? 'essay-grading-split'
            : 'editorial-stack'
        }
      >
        {/* Cột trái: Checkbox tự chấm từng lớp ý */}
        <section className="paper-card editorial-stack" aria-label="Bảng checkbox tự chấm ba-rem Câu 5">
          <div className="essay-grader-score-head">
            <ProgressRing
              value={selfScore}
              max={maxScore}
              size={64}
              strokeWidth={4.5}
              tone={selfScore >= 1.5 ? 'jade' : selfScore >= 1 ? 'ochre' : 'vermilion'}
              displayValue={formatScoreVN(selfScore)}
              label={`Điểm tự chấm: ${formatScoreVN(selfScore)} / ${formatScoreVN(maxScore)}`}
              sublabel={`Đã tick ${checkedStepIds.length}/${activeEssay.rubricSteps.length} lớp ý ba-rem`}
            />
          </div>

          <div className="editorial-stack">
            {activeEssay.rubricSteps.map((step) => {
              const checked = checkedStepIds.includes(step.id);
              return (
                <label
                  key={step.id}
                  className="essay-rubric-step"
                  data-checked={checked ? 'true' : 'false'}
                >
                  <div className="essay-rubric-step-head">
                    <div className="essay-rubric-checkbox-wrap">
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
                      <span className="essay-rubric-step-label">{step.label}</span>
                    </div>
                    <ScorePill
                      points={step.points}
                      tone={checked ? 'jade' : 'neutral'}
                      size="sm"
                    />
                  </div>

                  <p className="essay-rubric-step-guide">{step.guide}</p>

                  {step.keywords?.length > 0 && (
                    <div className="essay-keyword-row">
                      <span className="essay-keyword-prefix">Từ khóa gợi ý:</span>
                      {step.keywords.map((kw) => {
                        const matched =
                          normalizedDraft.length > 0 &&
                          normalizedDraft.includes(normalizeVietnamese(kw));
                        return (
                          <span
                            key={kw}
                            className="essay-keyword-chip"
                            data-matched={matched ? 'true' : 'false'}
                            title={
                              matched
                                ? 'Đã phát hiện từ khóa này trong bài viết của bạn'
                                : 'Chưa thấy từ khóa này trong bản nháp'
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

        {/* Cột phải: Bài mẫu 2,0/2,0đ + giải phẫu từng bước */}
        {showModelEssay && (
          <section className="paper-card essay-model-card editorial-stack" aria-label="Bài mẫu đạt trọn 2,0 điểm">
            <div className="formula-step-head">
              <div>
                <span className="section-kicker">
                  Đối chiếu chuẩn Sở • {activeEssay.modelEssay.lineCount} dòng
                </span>
                <h3 style={{ fontSize: 'var(--text-lg)' }}>
                  Bài mẫu đạt trọn 2,0/2,0 điểm
                </h3>
              </div>
              <ScorePill label="Full điểm" points={2.0} tone="jade" size="sm" />
            </div>

            <div className="essay-model-text">
              <p>{activeEssay.modelEssay.text}</p>
            </div>

            <div className="essay-breakdown-header">
              <span className="section-kicker">Giải phẫu từng lớp ăn điểm</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowBreakdown((prev) => !prev)}
              >
                {showBreakdown ? 'Thu gọn' : 'Mở giải phẫu'}
              </button>
            </div>

            {showBreakdown && (
              <div className="editorial-stack">
                {activeEssay.modelEssay.breakdown.map((item) => {
                  const matchedStep = activeEssay.rubricSteps.find(
                    (s) => s.id === item.stepId,
                  );
                  return (
                    <div key={item.stepId} className="essay-breakdown-item">
                      <div className="formula-step-head">
                        <strong style={{ fontSize: 'var(--text-xs)' }}>
                          {matchedStep?.label ?? item.stepId}
                        </strong>
                        {matchedStep && (
                          <ScorePill
                            points={matchedStep.points}
                            tone="jade"
                            size="sm"
                          />
                        )}
                      </div>
                      <p className="essay-breakdown-quote">“{item.quote}”</p>
                      <p className="essay-breakdown-note">{item.note}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
