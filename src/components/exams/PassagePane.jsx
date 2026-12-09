import { useEffect, useMemo, useRef } from 'react';
import {
  FONT_SCALES,
  useReadingPreferences,
} from '../../hooks/useReadingPreferences.js';
import { EXAM_GROUP_META } from '../../utils/vietnameseText.js';

const FONT_SIZE_LABELS = {
  sm: 'Nhỏ',
  md: 'Vừa',
  lg: 'Lớn',
};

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
 * Kích hoạt 1 nhịp sáng dịu `anchorPulse` (~600ms) ngay tại phần tử dẫn chứng
 * để mắt người đọc bắt tức thì vị trí vừa cuộn tới.
 */
function triggerAnchorPulse(target) {
  if (!target) return;
  target.classList.remove('is-anchor-pulsing');
  // Force reflow để khởi động lại animation nếu bấm soi liên tiếp
  void target.offsetWidth;
  target.classList.add('is-anchor-pulsing');

  if (target._pulseTimerId) {
    window.clearTimeout(target._pulseTimerId);
  }
  target._pulseTimerId = window.setTimeout(() => {
    target.classList.remove('is-anchor-pulsing');
    target._pulseTimerId = null;
  }, 660);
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
  } else {
    const topbarEl = document.querySelector('.app-topbar');
    const mobileTabsEl = document.querySelector('.split-pane-mobile-tabs');
    const bannerEl = container.querySelector('.passage-inspect-banner');

    const stickyBottom =
      (mobileTabsEl && mobileTabsEl.offsetHeight > 0
        ? mobileTabsEl.getBoundingClientRect().bottom
        : topbarEl
          ? topbarEl.getBoundingClientRect().bottom
          : 54) + 12;

    const targetRect = target.getBoundingClientRect();
    let desiredScrollY =
      window.scrollY +
      targetRect.top -
      Math.max(stickyBottom + 24, window.innerHeight * 0.34);

    if (bannerEl) {
      const bannerTopDoc = window.scrollY + bannerEl.getBoundingClientRect().top;
      const targetBottomDoc = window.scrollY + targetRect.bottom;
      const availableHeight = window.innerHeight - stickyBottom - 96;
      if (targetBottomDoc - bannerTopDoc <= availableHeight) {
        desiredScrollY = bannerTopDoc - stickyBottom;
      }
    }

    window.scrollTo({
      top: Math.max(0, desiredScrollY),
      behavior: 'smooth',
    });
  }

  triggerAnchorPulse(target);
}

/**
 * Cột trái Split-Pane — Trang giấy sách in ngữ liệu (Lora serif, đồng bộ cỡ chữ toàn cục).
 * Tự động cuộn mượt, nháy 1 nhịp sáng dịu (`anchorPulse`) và tô sáng dẫn chứng theo
 * `activeAnchorIds` nhận từ RubricAnswerPane.
 */
export default function PassagePane({
  exam,
  activeAnchorIds = [],
  activeInspection = null,
  inspectNonce = 0,
  onClearAnchors,
}) {
  const { fontScale, setFontScale } = useReadingPreferences();
  const containerRef = useRef(null);

  const sizeIndex = Math.max(0, FONT_SCALES.indexOf(fontScale));
  const activeSet = useMemo(() => new Set(activeAnchorIds), [activeAnchorIds]);
  const activeKey = activeAnchorIds.join('|');
  const isPoem = exam?.format === 'poem';
  const groupMeta = EXAM_GROUP_META[exam?.group];

  // Tìm danh sách các dẫn chứng đang được tô sáng (kèm nhãn Đoạn / Khổ) để hiển thị chip nhảy nhanh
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

  const handleDecreaseFont = () => {
    if (sizeIndex > 0) {
      setFontScale(FONT_SCALES[sizeIndex - 1]);
    }
  };

  const handleIncreaseFont = () => {
    if (sizeIndex < FONT_SCALES.length - 1) {
      setFontScale(FONT_SCALES[sizeIndex + 1]);
    }
  };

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
      <header className="reading-paper-header passage-pane-header">
        <div className="reading-paper-meta">
          <div className="passage-meta-line">
            <span
              className="passage-group-kicker"
              data-tone={groupMeta?.tone ?? 'jade'}
            >
              {groupMeta ? groupMeta.label : 'Đọc hiểu'}
            </span>
            <span className="passage-meta-dot" aria-hidden="true">
              ·
            </span>
            <span className="passage-subgenre-label">{exam.subGenre}</span>
          </div>
          <h1 className="reading-paper-title">{exam.title}</h1>
          {exam.sourceNote && (
            <p className="reading-paper-source">{exam.sourceNote}</p>
          )}
        </div>

        <div className="reading-paper-controls passage-pane-controls">
          <span className="passage-word-meta font-mono">
            {exam.wordCount} chữ
          </span>
          <div
            className="reading-font-group"
            role="group"
            aria-label="Tùy chỉnh cỡ chữ đọc (đồng bộ toàn trang)"
          >
            <button
              type="button"
              className="reading-font-btn"
              onClick={handleDecreaseFont}
              disabled={sizeIndex === 0}
              aria-label="Giảm cỡ chữ đọc"
              title="Giảm cỡ chữ đọc (đồng bộ cài đặt Aa)"
            >
              A−
            </button>
            <span
              className="reading-font-indicator font-mono"
              aria-live="polite"
            >
              {FONT_SIZE_LABELS[fontScale] ?? 'Vừa'}
            </span>
            <button
              type="button"
              className="reading-font-btn"
              onClick={handleIncreaseFont}
              disabled={sizeIndex === FONT_SCALES.length - 1}
              aria-label="Tăng cỡ chữ đọc"
              title="Tăng cỡ chữ đọc (đồng bộ cài đặt Aa)"
            >
              A+
            </button>
          </div>
        </div>
      </header>

      {activeAnchorIds.length > 0 && (
        <div
          className="passage-inspect-banner"
          role="status"
          aria-live="polite"
        >
          <div className="passage-inspect-line">
            <span className="passage-inspect-dot" aria-hidden="true" />
            <span className="passage-inspect-summary">
              <span className="passage-inspect-q font-mono">
                {activeInspection?.questionNumber
                  ? `Câu ${activeInspection.questionNumber}`
                  : 'Dẫn chứng'}
              </span>
              {activeInspection?.layerLabel && (
                <>
                  <span className="passage-meta-dot" aria-hidden="true">
                    ·
                  </span>
                  <span className="passage-inspect-layer">
                    {activeInspection.layerLabel}
                  </span>
                </>
              )}
            </span>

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
            className="passage-clear-icon-btn"
            onClick={onClearAnchors}
            aria-label="Bỏ tô sáng dẫn chứng trong ngữ liệu"
            title="Bỏ tô sáng dẫn chứng"
          >
            ✕
          </button>
        </div>
      )}

      <div className="reading-paper-body passage-pane-body">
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
              className="reading-paragraph passage-paragraph"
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

      <footer className="reading-paper-footer passage-pane-footer">
        <span className="font-mono">
          {exam.wordCount} chữ (≤ 700) · {exam.passage.length}{' '}
          {isPoem ? 'khổ thơ' : 'đoạn văn'}
        </span>
        <span className="passage-footer-hint">
          {activeAnchorIds.length > 0
            ? `Đang tô sáng ${matchedLocations.length} vị trí dẫn chứng`
            : `${totalAnchors} neo dẫn chứng — bấm "Soi dẫn chứng" bên phải`}
        </span>
      </footer>
    </article>
  );
}
