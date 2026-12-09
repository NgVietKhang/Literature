import { useState } from 'react';

function renderWeakAnswerWithHighlights(text, highlights = []) {
  if (!highlights || highlights.length === 0) return text;
  const ranges = [];
  for (const phrase of highlights) {
    if (!phrase) continue;
    const idx = text.indexOf(phrase);
    if (idx !== -1) {
      ranges.push({ start: idx, end: idx + phrase.length });
    }
  }
  if (ranges.length === 0) return text;
  ranges.sort((a, b) => a.start - b.start);

  const nodes = [];
  let cursor = 0;
  ranges.forEach((range, i) => {
    if (range.start < cursor) return;
    if (range.start > cursor) {
      nodes.push(text.slice(cursor, range.start));
    }
    nodes.push(
      <mark key={i} className="red-ink-mark">
        {text.slice(range.start, range.end)}
      </mark>,
    );
    cursor = range.end;
  });
  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }
  return nodes;
}

/**
 * ComparisonSplit 2.0 (Warm Editorial 2.0):
 * - Thanh đầu mục gọn, tương phản nhẹ giữa Đạt trọn điểm & Bị trừ điểm oan, bỏ viền thừa
 * - Công tắc "Mực đỏ giám khảo" gạch chân điểm yếu và hiện chẩn đoán
 * - Trên Mobile (<= 768px), cung cấp thanh chuyển nhanh Đạt trọn điểm | Trừ điểm oan | Nối tiếp
 *
 * @param {object} props
 * @param {string} [props.title="Soi bài đạt trọn điểm & bài bị trừ điểm oan"]
 * @param {string} [props.context]
 * @param {string} [props.question]
 * @param {string[]} props.fullScoreAnswer
 * @param {string} props.weakAnswer
 * @param {string} props.weakDiagnosis
 * @param {string[]} [props.weakHighlights]
 * @param {string} [props.targetScore]
 * @param {boolean} [props.defaultRedInk=true]
 * @param {string} [props.className]
 */
export default function ComparisonSplit({
  title = 'Soi bài đạt trọn điểm & bài bị trừ điểm oan',
  context,
  question,
  fullScoreAnswer = [],
  weakAnswer,
  weakDiagnosis,
  weakHighlights = [],
  targetScore,
  defaultRedInk = true,
  className = '',
}) {
  const [redInkOn, setRedInkOn] = useState(defaultRedInk);
  const [mobileView, setMobileView] = useState('good');

  return (
    <section
      className={['comparison-split', className].filter(Boolean).join(' ')}
      data-red-ink={redInkOn ? 'true' : 'false'}
    >
      <header className="comparison-toolbar">
        <h3 className="comparison-title">{title}</h3>
        <button
          type="button"
          className={[
            'btn',
            'btn-sm',
            redInkOn ? 'comparison-redink-btn is-on' : 'btn-secondary',
          ].join(' ')}
          aria-pressed={redInkOn}
          onClick={() => setRedInkOn((prev) => !prev)}
        >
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
            <path d="M13.5 3.5L16.5 6.5L7 16H4V13L13.5 3.5Z" />
          </svg>
          <span>{redInkOn ? 'Mực đỏ: Đang bật' : 'Bật Mực đỏ giám khảo'}</span>
        </button>
      </header>

      {(context || question) && (
        <div className="comparison-context">
          {context && <p className="comparison-context-quote">“{context}”</p>}
          {question && (
            <p className="comparison-context-question">
              <strong>Đề bài:</strong> {question}
            </p>
          )}
        </div>
      )}

      {/* Thanh chuyển nhanh chỉ hiện trên Mobile (<= 768px) */}
      <div className="comparison-mobile-switcher">
        <div
          className="segmented-tabs segmented-tabs--full"
          role="group"
          aria-label="Chọn góc nhìn so sánh bài làm trên thiết bị di động"
        >
          <button
            type="button"
            className="segmented-tab"
            aria-pressed={mobileView === 'good'}
            onClick={() => setMobileView('good')}
          >
            ✓ Đạt trọn điểm
          </button>
          <button
            type="button"
            className="segmented-tab"
            aria-pressed={mobileView === 'weak'}
            onClick={() => setMobileView('weak')}
          >
            ✕ Trừ điểm oan
          </button>
          <button
            type="button"
            className="segmented-tab"
            aria-pressed={mobileView === 'both'}
            onClick={() => setMobileView('both')}
          >
            Nối tiếp
          </button>
        </div>
      </div>

      <div className="comparison-columns" data-mobile-view={mobileView}>
        <div className="comparison-col comparison-col--good">
          <div className="comparison-col-head">
            <span className="comparison-col-label">
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.5 10.5L8.25 14.25L15.5 6.25" />
              </svg>
              <span>Đạt trọn điểm</span>
            </span>
            {targetScore && (
              <span className="comparison-col-meta comparison-col-meta--good font-mono">
                {targetScore}
              </span>
            )}
          </div>
          <ul className="comparison-answer-list">
            {fullScoreAnswer.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="comparison-col comparison-col--weak">
          <div className="comparison-col-head">
            <span className="comparison-col-label">
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 6L14 14M14 6L6 14" />
              </svg>
              <span>Bị trừ điểm oan</span>
            </span>
            <span className="comparison-col-meta comparison-col-meta--weak">
              Thiếu lớp ý
            </span>
          </div>

          <p className="comparison-weak-text">
            {renderWeakAnswerWithHighlights(weakAnswer, weakHighlights)}
          </p>

          {redInkOn && weakDiagnosis && (
            <div className="comparison-diagnosis">
              <strong>Chẩn đoán giám khảo: </strong>
              {weakDiagnosis}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
