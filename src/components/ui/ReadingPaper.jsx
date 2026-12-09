import { useEffect, useRef, useState } from 'react';

const FONT_SIZES = ['sm', 'md', 'lg'];

/**
 * Tách một đoạn văn bản theo danh sách `highlights` ({ anchorId, phrase })
 * để tô sáng chính xác các cụm dẫn chứng khi `activeAnchorIds` được kích hoạt.
 */
function renderParagraphWithAnchors(text, highlights = [], activeSet) {
  if (!highlights || highlights.length === 0) {
    return text;
  }

  const ranges = [];
  for (const hl of highlights) {
    if (!hl?.phrase) continue;
    const idx = text.indexOf(hl.phrase);
    if (idx === -1) continue;
    ranges.push({
      start: idx,
      end: idx + hl.phrase.length,
      anchorId: hl.anchorId,
    });
  }

  if (ranges.length === 0) {
    return text;
  }

  ranges.sort((a, b) => a.start - b.start || b.end - a.end);

  const nonOverlapping = [];
  let cursor = 0;
  for (const r of ranges) {
    if (r.start >= cursor) {
      nonOverlapping.push(r);
      cursor = r.end;
    }
  }

  const nodes = [];
  let pos = 0;
  nonOverlapping.forEach((range, index) => {
    if (range.start > pos) {
      nodes.push(text.slice(pos, range.start));
    }
    const isActive = activeSet.has(range.anchorId);
    nodes.push(
      <mark
        key={`${range.anchorId}-${index}`}
        className="reading-anchor-mark"
        data-anchor-id={range.anchorId}
        data-active={isActive ? 'true' : 'false'}
      >
        {text.slice(range.start, range.end)}
      </mark>,
    );
    pos = range.end;
  });

  if (pos < text.length) {
    nodes.push(text.slice(pos));
  }

  return nodes;
}

/**
 * Trang giấy ngữ liệu văn học theo phong cách sách in (Lora serif).
 * Hỗ trợ chỉnh cỡ chữ A-/A+, trình bày văn xuôi hoặc khổ thơ,
 * và tô sáng / tự cuộn tới đúng dẫn chứng theo `activeAnchorIds`.
 *
 * @param {object} props
 * @param {string} [props.eyebrow]
 * @param {string} [props.title]
 * @param {string} [props.sourceNote]
 * @param {"prose"|"poetry"} [props.format="prose"]
 * @param {number} [props.wordCount]
 * @param {Array<{id: string, label?: string, text: string, highlights?: Array<{anchorId: string, phrase: string}>}>} [props.paragraphs]
 * @param {string[]} [props.activeAnchorIds]
 * @param {boolean} [props.showFontControls=true]
 * @param {import('react').ReactNode} [props.headerExtra]
 * @param {import('react').ReactNode} [props.footer]
 * @param {import('react').ReactNode} [props.children]
 * @param {string} [props.className]
 */
export default function ReadingPaper({
  eyebrow,
  title,
  sourceNote,
  format = 'prose',
  wordCount,
  paragraphs,
  activeAnchorIds = [],
  showFontControls = true,
  headerExtra,
  footer,
  children,
  className = '',
}) {
  const [sizeIndex, setSizeIndex] = useState(1); // 'md'
  const containerRef = useRef(null);
  const activeKey = activeAnchorIds.join('|');
  const activeSet = new Set(activeAnchorIds);

  useEffect(() => {
    if (!activeKey || !containerRef.current) return;
    const firstId = activeKey.split('|')[0];
    if (!firstId) return;
    const target =
      containerRef.current.querySelector(`[data-anchor-id="${firstId}"]`) ||
      containerRef.current.querySelector(`[data-paragraph-id="${firstId}"]`);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeKey]);

  const currentSize = FONT_SIZES[sizeIndex];

  return (
    <article
      ref={containerRef}
      className={[
        'reading-paper',
        format === 'poetry' ? 'reading-paper--poetry' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {(eyebrow || title || sourceNote || showFontControls || headerExtra) && (
        <header className="reading-paper-header">
          <div className="reading-paper-meta">
            {eyebrow && <span className="reading-paper-eyebrow">{eyebrow}</span>}
            {title && <h3 className="reading-paper-title">{title}</h3>}
            {sourceNote && <p className="reading-paper-source">{sourceNote}</p>}
          </div>

          <div className="reading-paper-controls">
            {headerExtra}
            {showFontControls && (
              <div className="reading-font-group" role="group" aria-label="Cỡ chữ ngữ liệu">
                <button
                  type="button"
                  className="reading-font-btn"
                  onClick={() => setSizeIndex((i) => Math.max(0, i - 1))}
                  disabled={sizeIndex === 0}
                  aria-label="Giảm cỡ chữ"
                  title="Giảm cỡ chữ"
                >
                  A−
                </button>
                <button
                  type="button"
                  className="reading-font-btn"
                  onClick={() => setSizeIndex((i) => Math.min(FONT_SIZES.length - 1, i + 1))}
                  disabled={sizeIndex === FONT_SIZES.length - 1}
                  aria-label="Tăng cỡ chữ"
                  title="Tăng cỡ chữ"
                >
                  A+
                </button>
              </div>
            )}
          </div>
        </header>
      )}

      <div className="reading-paper-body" data-size={currentSize}>
        {paragraphs && paragraphs.length > 0
          ? paragraphs.map((p) => {
              const isParagraphActive = activeSet.has(p.id);
              return (
                <div
                  key={p.id}
                  className="reading-paragraph"
                  data-paragraph-id={p.id}
                  data-highlighted={isParagraphActive ? 'true' : 'false'}
                >
                  {p.label && <span className="reading-paragraph-label">{p.label}</span>}
                  <p className="reading-paragraph-text">
                    {renderParagraphWithAnchors(p.text, p.highlights, activeSet)}
                  </p>
                </div>
              );
            })
          : children}
      </div>

      {(footer || typeof wordCount === 'number') && (
        <footer className="reading-paper-footer">
          <span>
            {typeof wordCount === 'number'
              ? `Độ dài ngữ liệu: ${wordCount} chữ (chuẩn Sở ≤ 700 chữ)`
              : ''}
          </span>
          {footer && <div>{footer}</div>}
        </footer>
      )}
    </article>
  );
}
