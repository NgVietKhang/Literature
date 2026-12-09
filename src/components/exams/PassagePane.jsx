import { useEffect, useMemo, useRef, useState } from 'react';
import { EXAM_GROUP_META } from '../../utils/vietnameseText.js';
import ScorePill from '../ui/ScorePill.jsx';

const FONT_SIZES = [
  { id: 'sm', label: 'Nhỏ' },
  { id: 'md', label: 'Vừa' },
  { id: 'lg', label: 'Lớn' },
];

/**
 * Tách một đoạn ngữ liệu theo danh sách `highlights` ({ anchorId, phrase })
 * để tô sáng chính xác cụm dẫn chứng khi `activeAnchorIds` được kích hoạt.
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
 * Cuộn mượt tới đúng phần tử dẫn chứng bên trong cột sticky trên Desktop
 * (không làm nhảy cột đáp án bên phải) hoặc cuộn cửa sổ trên Mobile.
 */
function scrollToAnchorElement(container, targetId) {
  if (!container || !targetId) return;
  const target =
    container.querySelector(`[data-anchor-id="${targetId}"]`) ||
    container.querySelector(`[data-paragraph-id="${targetId}"]`);
  if (!target) return;

  const stickyParent = container.closest('.split-pane-sticky');
  const isScrollableSticky =
    stickyParent &&
    stickyParent.scrollHeight > stickyParent.clientHeight + 8 &&
    window.getComputedStyle(stickyParent).overflowY !== 'visible';

  if (isScrollableSticky) {
    const parentRect = stickyParent.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const desiredTop =
      stickyParent.scrollTop +
      (targetRect.top - parentRect.top) -
      Math.max(88, stickyParent.clientHeight * 0.28);
    stickyParent.scrollTo({
      top: Math.max(0, desiredTop),
      behavior: 'smooth',
    });
    return;
  }

  if (typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/**
 * Cột trái Split-Pane — Trang sách in ngữ liệu (Lora serif, A-/A+, đoạn văn / khổ thơ).
 * Tự động cuộn mượt & tô sáng dẫn chứng theo `activeAnchorIds` nhận từ RubricAnswerPane,
 * hiển thị nhãn lớp ý đang soi và cho phép bấm nhảy giữa các dẫn chứng hoặc xóa highlight.
 */
export default function PassagePane({
  exam,
  activeAnchorIds = [],
  activeInspection = null,
  inspectNonce = 0,
  onClearAnchors,
}) {
  const [sizeIndex, setSizeIndex] = useState(1); // 'md'
  const containerRef = useRef(null);

  const activeSet = useMemo(() => new Set(activeAnchorIds), [activeAnchorIds]);
  const activeKey = activeAnchorIds.join('|');
  const isPoem = exam?.format === 'poem';
  const groupMeta = EXAM_GROUP_META[exam?.group];

  // Tìm danh sách các dẫn chứng đang được tô sáng (kèm nhãn Đoạn / Khổ) để hiển thị nút nhảy nhanh
  const matchedLocations = useMemo(() => {
    if (!exam?.passage || activeAnchorIds.length === 0) return [];
    const results = [];
    for (const block of exam.passage) {
      if (activeSet.has(block.id)) {
        results.push({
          anchorId: block.id,
          blockLabel: block.label || block.id,
        });
      }
      for (const hl of block.highlights ?? []) {
        if (activeSet.has(hl.anchorId)) {
          results.push({
            anchorId: hl.anchorId,
            blockLabel: block.label || block.id,
          });
        }
      }
    }
    return results;
  }, [exam, activeAnchorIds.length, activeSet]);

  // Tổng số neo dẫn chứng cài sẵn trong ngữ liệu
  const totalAnchors = useMemo(() => {
    if (!exam?.passage) return 0;
    return exam.passage.reduce(
      (sum, block) => sum + (block.highlights?.length ?? 0),
      0,
    );
  }, [exam]);

  useEffect(() => {
    if (!activeKey || !containerRef.current) return;
    const firstId = activeKey.split('|')[0];
    if (!firstId) return;

    // Dùng double rAF để đảm bảo sau khi Mobile chuyển tab sang Ngữ liệu, DOM đã hiển thị trước khi cuộn
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        scrollToAnchorElement(containerRef.current, firstId);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [activeKey, inspectNonce, exam?.id]);

  if (!exam) return null;

  const currentSize = FONT_SIZES[sizeIndex];

  return (
    <article
      ref={containerRef}
      className={[
        'reading-paper',
        'passage-pane',
        isPoem ? 'reading-paper--poetry' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={`Ngữ liệu đọc hiểu: ${exam.title}`}
    >
      <header className="reading-paper-header">
        <div className="reading-paper-meta">
          <span className="reading-paper-eyebrow">
            {groupMeta ? `${groupMeta.label} • ` : ''}
            {exam.subGenre}
          </span>
          <h2 className="reading-paper-title">{exam.title}</h2>
          {exam.sourceNote && (
            <p className="reading-paper-source">{exam.sourceNote}</p>
          )}
        </div>

        <div className="reading-paper-controls">
          <ScorePill
            label={isPoem ? 'Thơ' : 'Văn xuôi'}
            points={`${exam.wordCount} chữ`}
            tone={groupMeta?.tone ?? 'jade'}
            size="sm"
          />
          <div
            className="reading-font-group"
            role="group"
            aria-label="Tùy chỉnh cỡ chữ ngữ liệu"
          >
            <button
              type="button"
              className="reading-font-btn"
              onClick={() => setSizeIndex((i) => Math.max(0, i - 1))}
              disabled={sizeIndex === 0}
              aria-label="Giảm cỡ chữ ngữ liệu"
              title="Giảm cỡ chữ"
            >
              A−
            </button>
            <span className="reading-font-indicator font-mono" aria-live="polite">
              {currentSize.label}
            </span>
            <button
              type="button"
              className="reading-font-btn"
              onClick={() =>
                setSizeIndex((i) => Math.min(FONT_SIZES.length - 1, i + 1))
              }
              disabled={sizeIndex === FONT_SIZES.length - 1}
              aria-label="Tăng cỡ chữ ngữ liệu"
              title="Tăng cỡ chữ"
            >
              A+
            </button>
          </div>
        </div>
      </header>

      {activeAnchorIds.length > 0 && (
        <div className="passage-inspect-banner" role="status" aria-live="polite">
          <div className="passage-inspect-info">
            <span className="passage-inspect-kicker font-mono">
              Đang soi dẫn chứng
              {activeInspection?.questionNumber
                ? ` • Câu ${activeInspection.questionNumber}`
                : ''}
            </span>
            {activeInspection?.layerLabel && (
              <strong className="passage-inspect-label">
                {activeInspection.layerLabel}
              </strong>
            )}
            {matchedLocations.length > 0 && (
              <div className="passage-inspect-jumps">
                {matchedLocations.map((loc, idx) => (
                  <button
                    key={`${loc.anchorId}-${idx}`}
                    type="button"
                    className="passage-jump-chip font-mono"
                    onClick={() =>
                      scrollToAnchorElement(containerRef.current, loc.anchorId)
                    }
                    title={`Cuộn tới dẫn chứng tại ${loc.blockLabel}`}
                  >
                    #{idx + 1} {loc.blockLabel}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm passage-clear-btn"
            onClick={onClearAnchors}
            aria-label="Xóa tô sáng dẫn chứng trong ngữ liệu"
          >
            ✕ Bỏ tô sáng
          </button>
        </div>
      )}

      <div className="reading-paper-body" data-size={currentSize.id}>
        {exam.passage.map((block, index) => {
          const isBlockDirectlyActive = activeSet.has(block.id);
          const hasActiveHighlightInside = (block.highlights ?? []).some((hl) =>
            activeSet.has(hl.anchorId),
          );
          const displayLabel =
            block.label || `${isPoem ? 'Khổ' : 'Đoạn'} ${index + 1}`;

          return (
            <div
              key={block.id}
              className="reading-paragraph"
              data-paragraph-id={block.id}
              data-highlighted={isBlockDirectlyActive ? 'true' : 'false'}
              data-has-anchor={hasActiveHighlightInside ? 'true' : 'false'}
            >
              <span className="reading-paragraph-label">{displayLabel}</span>
              <p className="reading-paragraph-text">
                {renderParagraphWithAnchors(
                  block.text,
                  block.highlights,
                  activeSet,
                )}
              </p>
            </div>
          );
        })}
      </div>

      <footer className="reading-paper-footer">
        <span className="font-mono">
          Độ dài: {exam.wordCount} chữ (chuẩn Sở ≤ 700 chữ) •{' '}
          {exam.passage.length} {isPoem ? 'khổ thơ' : 'đoạn văn'}
        </span>
        <span className="passage-footer-hint">
          {activeAnchorIds.length > 0
            ? `Đang tô sáng ${matchedLocations.length} vị trí dẫn chứng`
            : `${totalAnchors} neo dẫn chứng sẵn sàng — bấm "Soi dẫn chứng" bên phải`}
        </span>
      </footer>
    </article>
  );
}
