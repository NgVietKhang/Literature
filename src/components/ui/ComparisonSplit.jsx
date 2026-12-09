import { useState } from 'react';
import ScorePill from './ScorePill.jsx';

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
 * Bảng đối chiếu trực quan "Bài đạt điểm tối đa" vs "Bài bị trừ điểm oan",
 * tích hợp công tắc "Mực đỏ giám khảo" gạch chân điểm yếu và hiện chẩn đoán.
 *
 * @param {object} props
 * @param {string} [props.title="Soi bài đạt điểm tối đa & bài bị trừ điểm oan"]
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
  title = 'Soi bài đạt điểm tối đa & bài bị trừ điểm oan',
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

  return (
    <section
      className={['comparison-split', className].filter(Boolean).join(' ')}
      data-red-ink={redInkOn ? 'true' : 'false'}
    >
      <header className="comparison-toolbar">
        <h4 className="comparison-title">{title}</h4>
        <button
          type="button"
          className={['btn', 'btn-sm', redInkOn ? 'btn-active' : 'btn-secondary'].join(' ')}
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
          <span>{redInkOn ? 'Đang bật Mực đỏ giám khảo' : 'Bật Mực đỏ giám khảo'}</span>
        </button>
      </header>

      {(context || question) && (
        <div className="comparison-context">
          {context && <p className="comparison-context-quote">“{context}”</p>}
          {question && <p className="comparison-context-question">Đề bài: {question}</p>}
        </div>
      )}

      <div className="comparison-columns">
        <div className="comparison-col comparison-col--good">
          <div className="comparison-col-head">
            <span className="comparison-col-label">
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.5 10.5L8.25 14.25L15.5 6.25" />
              </svg>
              <span>Đạt điểm tối đa</span>
            </span>
            {targetScore && <ScorePill points={targetScore} tone="jade" size="sm" />}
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
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 6L14 14M14 6L6 14" />
              </svg>
              <span>Bị trừ điểm oan</span>
            </span>
            <ScorePill label="Thiếu lớp ý" tone="vermilion" size="sm" />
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
