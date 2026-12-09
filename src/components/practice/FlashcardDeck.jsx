import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { flashcards } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import ProgressRing from '../ui/ProgressRing.jsx';
import ScorePill from '../ui/ScorePill.jsx';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nhan-biet', label: 'Nhận biết' },
  { id: 'thong-hieu', label: 'Thông hiểu' },
  { id: 'tieng-viet', label: 'Tiếng Việt' },
  { id: 'van-dung', label: 'Vận dụng' },
  { id: 'unlearned', label: 'Chưa thuộc' },
];

const CATEGORY_META = {
  'nhan-biet': { label: 'Nhận biết', tone: 'nhan-biet' },
  'thong-hieu': { label: 'Thông hiểu', tone: 'thong-hieu' },
  'tieng-viet': { label: 'Tiếng Việt', tone: 'ochre' },
  'van-dung': { label: 'Vận dụng', tone: 'van-dung' },
};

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
    return { to: `/dang-bai/${linkedId}`, label: `Ôn ${linkedId.replace('dang-', 'Dạng ')}` };
  }
  return { to: `/tieng-viet/${linkedId}`, label: 'Xem chuyên đề Tiếng Việt' };
}

export default function FlashcardDeck() {
  const { progress, setFlashcardStatus } = useStudyProgress();
  const [filterId, setFilterId] = useState('all');
  const [shuffledOrder, setShuffledOrder] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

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

  const goPrev = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev <= 0 ? deck.length - 1 : prev - 1));
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev >= deck.length - 1 ? 0 : prev + 1));
  }, [deck.length]);

  const toggleFlip = useCallback(() => {
    if (!activeCard) return;
    setIsFlipped((prev) => !prev);
  }, [activeCard]);

  // Phím tắt Space lật thẻ và ← / → chuyển thẻ
  useEffect(() => {
    const handleKeyDown = (event) => {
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
        event.preventDefault();
        toggleFlip();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleFlip, goPrev, goNext]);

  const handleFilterChange = (nextFilter) => {
    setFilterId(nextFilter);
    setCurrentIdx(0);
    setIsFlipped(false);
  };

  const handleShuffle = () => {
    if (shuffledOrder) {
      setShuffledOrder(null);
    } else {
      setShuffledOrder(shuffleIds(flashcards.map((c) => c.id)));
    }
    setCurrentIdx(0);
    setIsFlipped(false);
  };

  const handleMarkStatus = (status) => {
    if (!activeCard) return;
    const nextStatus = activeStatus === status ? null : status;
    setFlashcardStatus(activeCard.id, nextStatus);
    if (nextStatus && deck.length > 1) {
      setIsFlipped(false);
      // Nếu đang lọc "Chưa thuộc" và đánh dấu "Đã thuộc", thẻ hiện tại rời khỏi bộ nên giữ nguyên chỉ số
      if (!(filterId === 'unlearned' && nextStatus === 'known')) {
        setCurrentIdx((prev) => (prev >= deck.length - 1 ? 0 : prev + 1));
      }
    }
  };

  const linkedTarget = activeCard ? resolveLinkedPath(activeCard.linkedId) : null;
  const catMeta = activeCard
    ? CATEGORY_META[activeCard.category] ?? { label: activeCard.category, tone: 'neutral' }
    : null;

  return (
    <section className="paper-card flashcard-section editorial-stack" aria-labelledby="cram-flashcards-heading">
      <div className="flashcard-header">
        <div>
          <span className="section-kicker">
            Bộ thẻ lật 3D ôn công thức • {flashcards.length} thẻ chuẩn Sở TP.HCM
          </span>
          <h2 id="cram-flashcards-heading" className="practice-panel-title">
            Flashcard Công thức &amp; Mẹo ăn điểm
          </h2>
        </div>

        <ProgressRing
          value={knownCount}
          max={flashcards.length}
          size={58}
          strokeWidth={4.5}
          tone="jade"
          displayValue={`${knownCount}/${flashcards.length}`}
          label="Thẻ đã thuộc"
          sublabel={
            reviewCount > 0
              ? `${reviewCount} thẻ đánh dấu cần ôn lại`
              : 'Nhấn Space để lật • ← → chuyển thẻ'
          }
        />
      </div>

      {/* Bộ lọc nhóm thẻ & nút xáo trộn */}
      <div className="flashcard-controls-bar">
        <div className="practice-mode-pills" role="tablist" aria-label="Lọc bộ Flashcard theo nhóm">
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filterId === f.id}
              className="practice-mode-pill"
              data-active={filterId === f.id ? 'true' : 'false'}
              onClick={() => handleFilterChange(f.id)}
            >
              <span>{f.label}</span>
              <span className="font-mono">({countsByFilter[f.id] ?? 0})</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`btn btn-sm ${shuffledOrder ? 'btn-active' : 'btn-secondary'}`}
          onClick={handleShuffle}
        >
          {shuffledOrder ? '✓ Đang trộn ngẫu nhiên' : '⇄ Trộn thẻ'}
        </button>
      </div>

      {!activeCard ? (
        <div className="practice-empty-card">
          <h3>Bạn đã thuộc toàn bộ {flashcards.length}/{flashcards.length} thẻ!</h3>
          <p className="text-secondary">
            Không còn thẻ nào trong nhóm “Chưa thuộc”. Bạn có thể quay về xem lại toàn bộ 37 thẻ để
            duy trì phản xạ trước giờ thi.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => handleFilterChange('all')}
          >
            Xem lại toàn bộ 37 thẻ →
          </button>
        </div>
      ) : (
        <div className="flashcard-stage-wrap editorial-stack">
          {/* Thẻ lật 3D CSS rotateY */}
          <div className="flashcard-scene">
            <div
              className="flashcard-card"
              data-flipped={isFlipped ? 'true' : 'false'}
              data-status={activeStatus ?? 'none'}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Đang xem mặt sau đáp án. Nhấn hoặc gõ Space để lật về mặt trước.'
                  : 'Đang xem mặt trước câu hỏi. Nhấn hoặc gõ Space để lật xem đáp án.'
              }
              onClick={toggleFlip}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  toggleFlip();
                }
              }}
            >
              {/* MẶT TRƯỚC */}
              <div className="flashcard-face flashcard-face--front">
                <div className="flashcard-face-top">
                  <div className="quiz-card-badges">
                    <ScorePill label={catMeta.label} tone={catMeta.tone} size="sm" />
                    <span className="meta-tag">{activeCard.tag}</span>
                  </div>
                  <div className="flashcard-face-right">
                    {activeStatus === 'known' && (
                      <span className="mastery-mini-badge mastery-mini-badge--done">
                        ✓ Đã thuộc
                      </span>
                    )}
                    {activeStatus === 'review' && (
                      <span className="mastery-mini-badge mastery-mini-badge--review">
                        ↻ Cần ôn lại
                      </span>
                    )}
                    <span className="font-mono text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                      {safeIdx + 1} / {deck.length}
                    </span>
                  </div>
                </div>

                <div className="flashcard-face-body">
                  <span className="flashcard-side-kicker">Câu hỏi / Gợi nhớ</span>
                  <p className="flashcard-front-text">{activeCard.front}</p>
                </div>

                <div className="flashcard-face-footer">
                  <span className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                    Nhấp vào thẻ hoặc nhấn <kbd className="kbd">Space</kbd> để lật xem công thức
                  </span>
                </div>
              </div>

              {/* MẶT SAU */}
              <div className="flashcard-face flashcard-face--back">
                <div className="flashcard-face-top">
                  <div className="quiz-card-badges">
                    <ScorePill label="Công thức chuẩn" tone="jade" size="sm" />
                    <span className="meta-tag">{activeCard.tag}</span>
                  </div>
                  <span className="font-mono text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                    {safeIdx + 1} / {deck.length}
                  </span>
                </div>

                <div className="flashcard-face-body flashcard-face-body--back">
                  <div className="flashcard-back-text">{activeCard.back}</div>
                  {activeCard.tip && (
                    <div className="flashcard-tip-box">
                      <strong>Mẹo tránh mất điểm:</strong> {activeCard.tip}
                    </div>
                  )}
                </div>

                <div className="flashcard-face-footer">
                  <span className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                    Nhấn <kbd className="kbd">Space</kbd> để lật lại mặt trước
                  </span>
                  {linkedTarget && (
                    <Link
                      to={linkedTarget.to}
                      className="btn btn-ghost btn-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {linkedTarget.label} →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Thanh nút điều khiển & Đánh dấu Đã thuộc / Cần ôn lại */}
          <div className="flashcard-action-bar">
            <div className="flashcard-nav-group">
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
                ↻ Lật thẻ <kbd className="kbd">Space</kbd>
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

            <div className="flashcard-mark-group">
              <button
                type="button"
                className={`btn btn-sm ${
                  activeStatus === 'review' ? 'btn-review-active' : 'btn-secondary'
                }`}
                onClick={() => handleMarkStatus('review')}
              >
                ↻ Cần ôn lại
              </button>
              <button
                type="button"
                className={`btn btn-sm ${
                  activeStatus === 'known' ? 'btn-active' : 'btn-primary'
                }`}
                onClick={() => handleMarkStatus('known')}
              >
                ✓ Đã thuộc
              </button>
            </div>
          </div>

          {/* Thanh phím tắt gợi ý */}
          <div className="flashcard-shortcut-hint">
            <span>
              Phím tắt: <kbd className="kbd">Space</kbd> lật thẻ • <kbd className="kbd">←</kbd>{' '}
              <kbd className="kbd">→</kbd> chuyển thẻ • Trạng thái lưu tự động trong{' '}
              <code>localStorage</code>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
