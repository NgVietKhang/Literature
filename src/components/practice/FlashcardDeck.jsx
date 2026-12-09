import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { flashcards } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nhan-biet', label: 'Nhận biết' },
  { id: 'thong-hieu', label: 'Thông hiểu' },
  { id: 'tieng-viet', label: 'Tiếng Việt' },
  { id: 'van-dung', label: 'Vận dụng' },
  { id: 'unlearned', label: 'Chưa thuộc' },
];

const CATEGORY_META = {
  'nhan-biet': { label: 'Nhận biết', tone: 'jade' },
  'thong-hieu': { label: 'Thông hiểu', tone: 'ochre' },
  'tieng-viet': { label: 'Tiếng Việt', tone: 'ochre' },
  'van-dung': { label: 'Vận dụng', tone: 'vermilion' },
};

const SWIPE_THRESHOLD_PX = 48;

function shuffleIds(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function resolveLinkedPath(linkedId) {
  if (!linkedId) return null;
  if (linkedId.startsWith('dang-')) {
    return {
      to: `/dang-bai/${linkedId}`,
      label: `Ôn ${linkedId.replace('dang-', 'Dạng ')}`,
    };
  }
  return { to: `/tieng-viet/${linkedId}`, label: 'Xem chuyên đề Tiếng Việt' };
}

export default function FlashcardDeck({
  targetCardId = null,
  onClearTargetCard,
}) {
  const { progress, setFlashcardStatus } = useStudyProgress();

  const [filterId, setFilterId] = useState('all');
  const [shuffledOrder, setShuffledOrder] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(() => {
    if (!targetCardId) return 0;
    const idx = flashcards.findIndex((c) => c.id === targetCardId);
    return idx >= 0 ? idx : 0;
  });
  const [isFlipped, setIsFlipped] = useState(false);
  const [prevTargetCardId, setPrevTargetCardId] = useState(targetCardId);
  const [swipeOffset, setSwipeOffset] = useState(0);

  const cardRef = useRef(null);
  const touchStartRef = useRef(null);
  const justSwipedRef = useRef(false);

  // Đồng bộ deep-link `?tool=flashcards&card=<id>` từ SearchModal 2.0
  if (targetCardId !== prevTargetCardId) {
    setPrevTargetCardId(targetCardId);
    if (targetCardId) {
      const targetIdx = flashcards.findIndex((c) => c.id === targetCardId);
      if (targetIdx !== -1) {
        setFilterId('all');
        setShuffledOrder(null);
        setCurrentIdx(targetIdx);
        setIsFlipped(false);
      }
    }
  }

  const countsByFilter = useMemo(() => {
    const map = {
      all: flashcards.length,
      'nhan-biet': 0,
      'thong-hieu': 0,
      'tieng-viet': 0,
      'van-dung': 0,
      unlearned: 0,
    };
    for (const card of flashcards) {
      if (map[card.category] !== undefined) map[card.category] += 1;
      if (progress.flashcards[card.id] !== 'known') map.unlearned += 1;
    }
    return map;
  }, [progress.flashcards]);

  const deck = useMemo(() => {
    let base = flashcards;
    if (filterId === 'unlearned') {
      base = flashcards.filter((c) => progress.flashcards[c.id] !== 'known');
    } else if (filterId !== 'all') {
      base = flashcards.filter((c) => c.category === filterId);
    }

    if (shuffledOrder && shuffledOrder.length > 0) {
      const orderIndex = new Map(shuffledOrder.map((id, i) => [id, i]));
      return [...base].sort(
        (a, b) =>
          (orderIndex.get(a.id) ?? 999) - (orderIndex.get(b.id) ?? 999),
      );
    }
    return base;
  }, [filterId, progress.flashcards, shuffledOrder]);

  const safeIdx = deck.length > 0 ? Math.min(currentIdx, deck.length - 1) : 0;
  const activeCard = deck[safeIdx] ?? null;
  const activeStatus = activeCard ? progress.flashcards[activeCard.id] : null;

  const knownCount = useMemo(
    () =>
      flashcards.filter((c) => progress.flashcards[c.id] === 'known').length,
    [progress.flashcards],
  );
  const reviewCount = useMemo(
    () =>
      flashcards.filter((c) => progress.flashcards[c.id] === 'review').length,
    [progress.flashcards],
  );
  const masteryPercent = Math.round((knownCount / flashcards.length) * 100);

  const goPrev = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev <= 0 ? deck.length - 1 : prev - 1));
    onClearTargetCard?.();
  }, [deck.length, onClearTargetCard]);

  const goNext = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev >= deck.length - 1 ? 0 : prev + 1));
    onClearTargetCard?.();
  }, [deck.length, onClearTargetCard]);

  const toggleFlip = useCallback(() => {
    if (!activeCard) return;
    setIsFlipped((prev) => !prev);
  }, [activeCard]);

  const handleMarkStatus = useCallback(
    (status) => {
      if (!activeCard) return;
      const nextStatus = activeStatus === status ? null : status;
      setFlashcardStatus(activeCard.id, nextStatus);
      if (nextStatus && deck.length > 1) {
        setIsFlipped(false);
        // Nếu đang lọc "Chưa thuộc" và đánh dấu "Đã thuộc", thẻ hiện tại rời khỏi bộ nên giữ nguyên chỉ số
        if (!(filterId === 'unlearned' && nextStatus === 'known')) {
          setCurrentIdx((prev) => (prev >= deck.length - 1 ? 0 : prev + 1));
        }
        onClearTargetCard?.();
      }
    },
    [
      activeCard,
      activeStatus,
      deck.length,
      filterId,
      onClearTargetCard,
      setFlashcardStatus,
    ],
  );

  // Phím tắt Desktop: Space lật thẻ, ← / → chuyển thẻ, 1 Cần ôn lại, 2 Đã thuộc
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target;
      const tagName = target?.tagName?.toLowerCase();
      if (
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable ||
        document.querySelector('[role="dialog"]')
      ) {
        return;
      }

      if (event.code === 'Space' || event.key === ' ') {
        // Không cướp phím Space khi người dùng đang focus vào nút/liên kết khác
        if (
          (tagName === 'button' || tagName === 'a') &&
          target !== cardRef.current
        ) {
          return;
        }
        event.preventDefault();
        toggleFlip();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === '1') {
        event.preventDefault();
        handleMarkStatus('review');
      } else if (event.key === '2') {
        event.preventDefault();
        handleMarkStatus('known');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleFlip, goPrev, goNext, handleMarkStatus]);

  const handleFilterChange = (nextFilter) => {
    setFilterId(nextFilter);
    setCurrentIdx(0);
    setIsFlipped(false);
    onClearTargetCard?.();
  };

  const handleShuffle = () => {
    if (shuffledOrder) {
      setShuffledOrder(null);
    } else {
      setShuffledOrder(shuffleIds(flashcards.map((c) => c.id)));
    }
    setCurrentIdx(0);
    setIsFlipped(false);
    onClearTargetCard?.();
  };

  // Cảm ứng vuốt trái/phải trên Mobile để chuyển thẻ mượt
  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      lockedHorizontal: false,
    };
    justSwipedRef.current = false;
  };

  const handleTouchMove = (event) => {
    const start = touchStartRef.current;
    if (!start || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (!start.lockedHorizontal) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        start.lockedHorizontal = true;
      } else if (Math.abs(dy) > 12) {
        touchStartRef.current = null;
        setSwipeOffset(0);
        return;
      }
    }

    if (start.lockedHorizontal) {
      const clamped = Math.max(-64, Math.min(64, dx * 0.65));
      setSwipeOffset(clamped);
    }
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    setSwipeOffset(0);

    if (!start || !start.lockedHorizontal || event.changedTouches.length === 0) {
      return;
    }

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      justSwipedRef.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
    setSwipeOffset(0);
  };

  const handleCardClick = () => {
    if (justSwipedRef.current) {
      justSwipedRef.current = false;
      return;
    }
    toggleFlip();
  };

  const linkedTarget = activeCard ? resolveLinkedPath(activeCard.linkedId) : null;
  const catMeta = activeCard
    ? CATEGORY_META[activeCard.category] ?? {
        label: activeCard.category,
        tone: 'jade',
      }
    : null;

  return (
    <section
      className="fc-deck"
      aria-labelledby="cram-flashcards-heading"
    >
      <h2 id="cram-flashcards-heading" className="sr-only">
        Flashcard 3D Công thức và Mẹo ăn điểm
      </h2>

      {/* Bộ lọc nhóm thẻ & nút xáo trộn */}
      <div className="fc-toolbar">
        <div
          className="fc-filter-strip"
          role="tablist"
          aria-label="Lọc bộ Flashcard theo nhóm"
        >
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filterId === f.id}
              className="fc-filter-pill"
              data-active={filterId === f.id ? 'true' : 'false'}
              onClick={() => handleFilterChange(f.id)}
            >
              <span>{f.label}</span>
              <span className="fc-filter-count font-mono">
                {countsByFilter[f.id] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`btn btn-sm ${shuffledOrder ? 'btn-active' : 'btn-secondary'}`}
          onClick={handleShuffle}
        >
          {shuffledOrder ? '✓ Đang trộn thẻ' : '⇄ Trộn thẻ'}
        </button>
      </div>

      {!activeCard ? (
        <div className="paper-card fc-empty-card">
          <h3 className="fc-empty-title">
            Bạn đã thuộc toàn bộ {flashcards.length}/{flashcards.length} thẻ!
          </h3>
          <p className="fc-empty-desc">
            Không còn thẻ nào trong nhóm “Chưa thuộc”. Bạn có thể quay về xem
            lại toàn bộ {flashcards.length} thẻ để duy trì phản xạ trước giờ
            vào phòng thi.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => handleFilterChange('all')}
          >
            Xem lại toàn bộ {flashcards.length} thẻ →
          </button>
        </div>
      ) : (
        <div className="fc-stage-shell">
          {/* Thanh tiến độ thuộc thẻ mảnh ngay đỉnh sân khấu thẻ */}
          <div className="fc-progress-header">
            <div className="meta-inline fc-progress-meta">
              <span className="meta-inline-item--jade">
                Đã thuộc{' '}
                <strong className="font-mono">
                  {knownCount}/{flashcards.length}
                </strong>{' '}
                (<span className="font-mono">{masteryPercent}%</span>)
              </span>
              {reviewCount > 0 && (
                <>
                  <span className="meta-inline-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="meta-inline-item--vermilion">
                    <span className="font-mono">{reviewCount}</span> cần ôn lại
                  </span>
                </>
              )}
            </div>
            <span className="fc-deck-counter font-mono">
              {String(safeIdx + 1).padStart(2, '0')} /{' '}
              {String(deck.length).padStart(2, '0')}
            </span>
          </div>

          <div
            className="fc-progress-track"
            role="progressbar"
            aria-label="Tiến độ thuộc Flashcard"
            aria-valuenow={knownCount}
            aria-valuemin={0}
            aria-valuemax={flashcards.length}
          >
            <div
              className="fc-progress-fill"
              style={{ width: `${masteryPercent}%` }}
            />
          </div>

          {/* Sân khấu thẻ 3D — CSS Grid Overlay tự giãn chiều cao mượt không có scrollbar */}
          <div
            className="fc-scene"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
          >
            <div
              className="fc-swipe-wrap"
              data-dragging={swipeOffset !== 0 ? 'true' : 'false'}
              style={
                swipeOffset !== 0
                  ? { transform: `translateX(${swipeOffset}px)` }
                  : undefined
              }
            >
              <div
                ref={cardRef}
                className="fc-card"
                data-flipped={isFlipped ? 'true' : 'false'}
                data-status={activeStatus ?? 'none'}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? 'Đang xem mặt sau công thức. Chạm hoặc nhấn Space để lật về mặt trước.'
                    : 'Đang xem mặt trước câu hỏi. Chạm hoặc nhấn Space để lật xem công thức.'
                }
                onClick={handleCardClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    toggleFlip();
                  }
                }}
              >
                {/* MẶT TRƯỚC */}
                <div
                  className="fc-face fc-face--front"
                  aria-hidden={isFlipped ? 'true' : 'false'}
                >
                  <div className="fc-face-top">
                    <div className="meta-inline">
                      <span className={`meta-inline-item--${catMeta.tone}`}>
                        {catMeta.label}
                      </span>
                      <span className="meta-inline-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="fc-tag-text">{activeCard.tag}</span>
                    </div>

                    {activeStatus === 'known' && (
                      <span className="fc-status-chip fc-status-chip--known">
                        ✓ Đã thuộc
                      </span>
                    )}
                    {activeStatus === 'review' && (
                      <span className="fc-status-chip fc-status-chip--review">
                        ↻ Cần ôn lại
                      </span>
                    )}
                  </div>

                  <div className="fc-face-body">
                    <span className="fc-side-label">Câu hỏi gợi nhớ</span>
                    <p className="fc-front-text">{activeCard.front}</p>
                  </div>

                  <div className="fc-face-footer">
                    <span className="fc-flip-prompt">
                      Chạm thẻ hoặc nhấn <kbd className="kbd">Space</kbd> để lật
                      xem công thức
                    </span>
                    <span className="fc-flip-cue" aria-hidden="true">
                      Lật ↻
                    </span>
                  </div>
                </div>

                {/* MẶT SAU */}
                <div
                  className="fc-face fc-face--back"
                  aria-hidden={isFlipped ? 'false' : 'true'}
                >
                  <div className="fc-face-top">
                    <div className="meta-inline">
                      <span className="meta-inline-item--jade">
                        Công thức chuẩn
                      </span>
                      <span className="meta-inline-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="fc-tag-text">{activeCard.tag}</span>
                    </div>

                    {activeStatus === 'known' && (
                      <span className="fc-status-chip fc-status-chip--known">
                        ✓ Đã thuộc
                      </span>
                    )}
                    {activeStatus === 'review' && (
                      <span className="fc-status-chip fc-status-chip--review">
                        ↻ Cần ôn lại
                      </span>
                    )}
                  </div>

                  <div className="fc-face-body fc-face-body--back">
                    <div className="fc-back-text">{activeCard.back}</div>
                    {activeCard.tip && (
                      <div className="fc-tip-box">
                        <span className="fc-tip-dot" aria-hidden="true" />
                        <div>
                          <strong className="fc-tip-label">
                            Mẹo tránh mất điểm:
                          </strong>{' '}
                          <span>{activeCard.tip}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="fc-face-footer">
                    <span className="fc-flip-prompt">
                      Chạm thẻ hoặc nhấn <kbd className="kbd">Space</kbd> để lật
                      lại
                    </span>
                    {linkedTarget && (
                      <Link
                        to={linkedTarget.to}
                        className="btn btn-ghost btn-sm fc-linked-btn"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {linkedTarget.label} →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Thanh nút điều khiển & Đánh dấu Đã thuộc / Cần ôn lại */}
          <div className="fc-action-bar">
            <div className="fc-nav-group">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={deck.length <= 1}
                onClick={goPrev}
                aria-label="Thẻ trước (phím mũi tên trái)"
              >
                ← Trước
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={toggleFlip}
              >
                ↻ Lật thẻ <kbd className="kbd fc-btn-kbd">Space</kbd>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={deck.length <= 1}
                onClick={goNext}
                aria-label="Thẻ tiếp theo (phím mũi tên phải)"
              >
                Tiếp →
              </button>
            </div>

            <div className="fc-mark-group">
              <button
                type="button"
                className={`btn btn-sm ${
                  activeStatus === 'review'
                    ? 'fc-btn-review-active'
                    : 'btn-secondary'
                }`}
                onClick={() => handleMarkStatus('review')}
              >
                ↻ Cần ôn lại <kbd className="kbd fc-btn-kbd">1</kbd>
              </button>
              <button
                type="button"
                className={`btn btn-sm ${
                  activeStatus === 'known' ? 'btn-active' : 'btn-primary'
                }`}
                onClick={() => handleMarkStatus('known')}
              >
                ✓ Đã thuộc <kbd className="kbd fc-btn-kbd">2</kbd>
              </button>
            </div>
          </div>

          {/* Dòng gợi ý phím tắt (Desktop) & vuốt cảm ứng (Mobile) — không có jargon kỹ thuật */}
          <p className="fc-shortcut-hint fc-shortcut-hint--desktop">
            Phím tắt: <kbd className="kbd">Space</kbd> lật thẻ ·{' '}
            <kbd className="kbd">←</kbd> <kbd className="kbd">→</kbd> chuyển thẻ
            · <kbd className="kbd">1</kbd> Cần ôn lại ·{' '}
            <kbd className="kbd">2</kbd> Đã thuộc · Tự động lưu tiến độ
          </p>
          <p className="fc-shortcut-hint fc-shortcut-hint--mobile">
            Chạm vào thẻ để lật · Vuốt trái hoặc phải để chuyển thẻ · Tự động
            lưu tiến độ
          </p>
        </div>
      )}
    </section>
  );
}
