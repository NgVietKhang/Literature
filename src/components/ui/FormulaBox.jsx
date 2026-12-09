import { useEffect, useMemo, useRef, useState } from 'react';
import ScorePill from './ScorePill.jsx';

const TOKEN_PATTERN = /(\[[^\]]+\])/g;

function fallbackCopyText(text) {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

/**
 * FormulaBox 2.0 (Warm Editorial 2.0):
 * - Công tắc mượt giữa "Khung [điền khuyết]" ↔ "Điền sẵn ví dụ"
 * - Nút "Sao chép công thức" sạch dạng gạch đầu dòng vào clipboard
 * - Bố cục phẳng theo từng bước ngăn cách bằng đường kẻ mảnh, bỏ khung lồng hộp
 *
 * @param {object} props
 * @param {string} [props.title="Công thức đạt điểm tối đa"]
 * @param {string} [props.subtitle]
 * @param {string} [props.totalScore]
 * @param {"nhan-biet"|"thong-hieu"|"van-dung"|"jade"|"ochre"|"vermilion"|"neutral"} [props.tone="jade"]
 * @param {Array<{
 *   label: string,
 *   points?: string,
 *   template: string,
 *   tips?: string,
 *   placeholders?: Array<{token: string, hint: string, example?: string}>
 * }>} props.steps
 * @param {string} [props.className]
 */
export default function FormulaBox({
  title = 'Công thức đạt điểm tối đa',
  subtitle = 'Nhấn vào từng vùng điền để mở gợi ý và ví dụ thay thế trực tiếp.',
  totalScore,
  tone = 'jade',
  steps = [],
  className = '',
}) {
  const [activeToken, setActiveToken] = useState(null);
  const [fillExamples, setFillExamples] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const hasAnyExample = useMemo(
    () =>
      steps.some((step) =>
        (step.placeholders ?? []).some((item) => Boolean(item?.example)),
      ),
    [steps],
  );

  const handleTokenClick = (stepIdx, tokenText, placeholderInfo) => {
    const key = `${stepIdx}::${tokenText}`;
    setActiveToken((prev) =>
      prev?.key === key
        ? null
        : { key, stepIdx, tokenText, info: placeholderInfo },
    );
  };

  const handleCopyFormula = async () => {
    const lines = [title];
    for (const step of steps) {
      const placeholderMap = new Map(
        (step.placeholders ?? []).map((item) => [item.token, item]),
      );
      const renderedTemplate = step.template
        .split(TOKEN_PATTERN)
        .map((part) => {
          if (fillExamples && part.startsWith('[') && part.endsWith(']')) {
            const info = placeholderMap.get(part);
            if (info?.example) return info.example;
          }
          return part;
        })
        .join('');
      const pts = step.points ? ` (${step.points})` : '';
      lines.push(`- ${step.label}${pts}: ${renderedTemplate}`);
    }

    const payload = lines.join('\n');
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(payload);
        ok = true;
      } else {
        ok = fallbackCopyText(payload);
      }
    } catch {
      ok = fallbackCopyText(payload);
    }

    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  return (
    <section
      className={['formula-box', className].filter(Boolean).join(' ')}
      data-mode={fillExamples ? 'example' : 'template'}
      data-tone={tone}
    >
      <header className="formula-box-header">
        <div className="formula-box-heading">
          <div className="formula-box-title-row">
            <h3 className="formula-box-title">{title}</h3>
            {totalScore && <ScorePill points={totalScore} tone={tone} size="sm" />}
          </div>
          {subtitle && <p className="formula-box-subtitle">{subtitle}</p>}
        </div>

        <div className="formula-box-controls">
          {hasAnyExample && (
            <div
              className="segmented-tabs formula-mode-switch"
              role="group"
              aria-label="Chế độ hiển thị công thức"
            >
              <button
                type="button"
                className="segmented-tab"
                aria-pressed={!fillExamples}
                onClick={() => setFillExamples(false)}
              >
                Khung [điền khuyết]
              </button>
              <button
                type="button"
                className="segmented-tab"
                aria-pressed={fillExamples}
                onClick={() => setFillExamples(true)}
              >
                Điền sẵn ví dụ
              </button>
            </div>
          )}

          <button
            type="button"
            className={[
              'btn',
              'btn-sm',
              copied ? 'btn-active' : 'btn-secondary',
              'formula-copy-btn',
            ].join(' ')}
            onClick={handleCopyFormula}
            aria-live="polite"
          >
            {copied ? (
              <span>✓ Đã chép</span>
            ) : (
              <>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="7" y="7" width="9.5" height="9.5" rx="1.75" />
                  <path d="M4.5 13H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h7.5A1.5 1.5 0 0 1 13 4v.5" />
                </svg>
                <span>Sao chép công thức</span>
              </>
            )}
          </button>
        </div>
      </header>

      <ol className="formula-steps">
        {steps.map((step, stepIdx) => {
          const parts = step.template.split(TOKEN_PATTERN);
          const placeholderMap = new Map(
            (step.placeholders ?? []).map((item) => [item.token, item]),
          );
          const isStepTokenOpen = activeToken && activeToken.stepIdx === stepIdx;

          return (
            <li key={`${step.label}-${stepIdx}`} className="formula-step">
              <div className="formula-step-head">
                <span className="formula-step-label">
                  <span className="formula-step-num font-mono">{stepIdx + 1}</span>
                  <span>{step.label}</span>
                </span>
                {step.points && (
                  <span className="formula-step-points font-mono">
                    {step.points}
                  </span>
                )}
              </div>

              <div className="formula-template">
                {parts.map((part, partIdx) => {
                  const isBracketToken =
                    part.startsWith('[') && part.endsWith(']') && part.length > 2;
                  if (!isBracketToken) {
                    return <span key={partIdx}>{part}</span>;
                  }
                  const info = placeholderMap.get(part) ?? null;
                  const tokenKey = `${stepIdx}::${part}`;
                  const pressed = activeToken?.key === tokenKey;
                  const showExampleInline = fillExamples && Boolean(info?.example);

                  return (
                    <button
                      key={`${partIdx}-${part}`}
                      type="button"
                      className="formula-token-btn"
                      data-filled={showExampleInline ? 'true' : 'false'}
                      aria-pressed={pressed}
                      title={
                        showExampleInline
                          ? `Vùng điền gốc: ${part} — Nhấn để xem gợi ý`
                          : 'Nhấn để xem gợi ý và ví dụ thay thế'
                      }
                      onClick={() => handleTokenClick(stepIdx, part, info)}
                    >
                      {showExampleInline ? info.example : part}
                    </button>
                  );
                })}
              </div>

              {isStepTokenOpen && (
                <div className="formula-token-popover" role="status">
                  <div className="formula-token-popover-head">
                    <span>
                      <strong>Vùng điền:</strong> {activeToken.tokenText}
                    </span>
                    <button
                      type="button"
                      className="formula-token-close"
                      onClick={() => setActiveToken(null)}
                      aria-label="Đóng gợi ý vùng điền"
                    >
                      ×
                    </button>
                  </div>
                  <div>
                    <strong>Gợi ý:</strong>{' '}
                    {activeToken.info?.hint ??
                      'Thay bằng từ ngữ, chi tiết hoặc lí lẽ cụ thể lấy trực tiếp từ ngữ liệu đề bài.'}
                  </div>
                  {activeToken.info?.example && (
                    <div>
                      <strong>Ví dụ mẫu:</strong> “{activeToken.info.example}”
                    </div>
                  )}
                </div>
              )}

              {step.tips && (
                <p className="formula-step-tip">
                  <strong>Mẹo chấm bài:</strong> {step.tips}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
