import ChecklistWidget from '../components/practice/ChecklistWidget.jsx';
import ExamTimerWidget from '../components/practice/ExamTimerWidget.jsx';
import FlashcardDeck from '../components/practice/FlashcardDeck.jsx';
import { ScorePill } from '../components/ui/index.js';
import { checklist, flashcards } from '../data/index.js';
import { useExamTimer } from '../hooks/useExamTimer.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';

export default function CramPage() {
  const { summary } = useStudyProgress();
  const timer = useExamTimer();

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="editorial-stack editorial-stack--lg cram-page">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              Ôn cấp tốc trước giờ thi • Flashcard 3D, Đồng hồ 30p &amp; Checklist 3 phút
            </div>
            <h1 className="page-title">Ôn cấp tốc &amp; Quản lý thời gian phòng thi</h1>
            <p className="page-subtitle">
              Lật nhanh trọn bộ {flashcards.length} thẻ công thức bằng phím tắt{' '}
              <kbd className="kbd">Space</kbd> / <kbd className="kbd">←</kbd>{' '}
              <kbd className="kbd">→</kbd>, chạy đồng hồ đếm ngược 30 phút xuyên trang theo 4 chặng
              chiến thuật và rà trọn {checklist.length} bước Checklist 3 phút cuối giờ.
            </p>
            <div className="page-header-meta">
              <ScorePill
                label="Flashcard đã thuộc"
                points={`${summary.knownFlashcardsCount}/${summary.totalFlashcards}`}
                tone="jade"
                size="sm"
              />
              <ScorePill
                label="Checklist 3p"
                points={`${summary.checkedChecklistCount}/${summary.totalChecklist}`}
                tone="vermilion"
                size="sm"
              />
              <ScorePill
                label="Đồng hồ"
                points={timer.formattedRemaining}
                tone={timer.status === 'running' ? 'jade' : 'ochre'}
                size="sm"
              />
            </div>
          </div>

          <div className="cram-jump-links" aria-label="Điều hướng nhanh các công cụ ôn cấp tốc">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => scrollToSection('cram-sec-flashcards')}
            >
              Flashcard 3D ({flashcards.length})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => scrollToSection('cram-sec-checklist')}
            >
              Checklist 3p ({checklist.length})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => scrollToSection('cram-sec-timer')}
            >
              Đồng hồ &amp; Sao lưu
            </button>
          </div>
        </div>
      </header>

      <div id="cram-sec-flashcards">
        <FlashcardDeck />
      </div>

      <div id="cram-sec-checklist">
        <ChecklistWidget />
      </div>

      <div id="cram-sec-timer">
        <ExamTimerWidget />
      </div>
    </div>
  );
}
