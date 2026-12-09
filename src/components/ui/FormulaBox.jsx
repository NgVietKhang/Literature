import { useState } from 'react';
import ScorePill from './ScorePill.jsx';

const TOKEN_PATTERN = /(\[[^\]]+\])/g;

/**
 * Hộp công thức trả lời theo từng lớp ý / bước điền khuyết.
 * Nhấn vào từng `[vùng điền]` để xem gợi ý và ví dụ thay thế cụ thể.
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
  subtitle = 'Nhấn vào từng ô [vùng điền] để xem gợi ý và ví dụ thay thế.',
  totalScore,
  tone = 'jade',
  steps = [],
  className = '',
}) {
  const [activeToken, setActiveToken] = useState(null);

  const handleTokenClick = (stepIdx, tokenText, placeholderInfo) => {
    const key = `${stepIdx}::${tokenText}`;
    setActiveToken((prev) =>
      prev?.key === key ? null : { key, stepIdx, tokenText, info: placeholderInfo },
    );
  };

  return (
    <section className={['formula-box', className].filter(Boolean).join(' ')}>
      <header className="formula-box-header">
        <div>
          <h4 className="formula-box-title">{title}</h4>
          {subtitle && <p className="formula-box-subtitle">{subtitle}</p>}
        </div>
        {totalScore && <ScorePill points={totalScore} tone={tone} />}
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
                  <span className="formula-step-num">{stepIdx + 1}</span>
                  <span>{step.label}</span>
                </span>
                {step.points && <ScorePill points={step.points} tone={tone} size="sm" />}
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
                  return (
                    <button
                      key={`${partIdx}-${part}`}
                      type="button"
                      className="formula-token-btn"
                      aria-pressed={pressed}
                      onClick={() => handleTokenClick(stepIdx, part, info)}
                    >
                      {part}
                    </button>
                  );
                })}
              </div>

              {isStepTokenOpen && (
                <div className="formula-token-popover" role="status">
                  <div>
                    <strong>Vùng điền:</strong> {activeToken.tokenText}
                  </div>
                  <div>
                    <strong>Gợi ý:</strong>{' '}
                    {activeToken.info?.hint ??
                      'Thay bằng từ ngữ, chi tiết hoặc lí lẽ cụ thể lấy trực tiếp từ ngữ liệu đề bài.'}
                  </div>
                  {activeToken.info?.example && (
                    <div>
                      <strong>Ví dụ:</strong> “{activeToken.info.example}”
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
