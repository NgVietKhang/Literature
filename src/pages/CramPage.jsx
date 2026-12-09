import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ChecklistWidget from '../components/practice/ChecklistWidget.jsx';
import ExamTimerWidget from '../components/practice/ExamTimerWidget.jsx';
import FlashcardDeck from '../components/practice/FlashcardDeck.jsx';
import { checklist, flashcards } from '../data/index.js';
import { useExamTimer } from '../hooks/useExamTimer.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';

const VALID_TOOLS = new Set(['flashcards', 'checklist', 'timer']);

export default function CramPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { summary } = useStudyProgress();
  const timer = useExamTimer();

  const rawTool = searchParams.get('tool') ?? 'flashcards';
  const activeTool = VALID_TOOLS.has(rawTool) ? rawTool : 'flashcards';
  const cardParam = searchParams.get('card');

  const handleToolChange = (nextTool) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tool', nextTool);
    if (nextTool !== 'flashcards') {
      nextParams.delete('card');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleClearCardParam = useCallback(() => {
    if (!searchParams.has('card')) return;
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('card');
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams]);

  const tabs = [
    {
      id: 'flashcards',
      label: 'Flashcard 3D',
      tone: 'jade',
      progressText: `${summary.knownFlashcardsCount}/${summary.totalFlashcards}`,
    },
    {
      id: 'checklist',
      label: 'Checklist 3 phút',
      tone: 'ochre',
      progressText: `${summary.checkedChecklistCount}/${summary.totalChecklist}`,
    },
    {
      id: 'timer',
      label: 'Đồng hồ & Sao lưu',
      tone: 'vermilion',
      progressText: timer.isActive ? timer.formattedRemaining : '30p / 15p',
    },
  ];

  return (
    <div className="practice-page cram-page">
      {/* Đầu trang gọn & Thanh chuyển 3 công cụ Ôn cấp tốc */}
      <header className="practice-header cram-header">
        <div className="practice-header-top">
          <div className="meta-inline practice-header-meta">
            <span className="meta-inline-item--vermilion">Ôn cấp tốc</span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span>Trước giờ vào phòng thi</span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span>Tự động lưu tiến độ</span>
          </div>

          <h1 className="practice-page-title">Trung tâm Ôn cấp tốc</h1>
          <p className="practice-page-subtitle">
            Lật nhanh {flashcards.length} thẻ công thức trọng tâm, soát gọn{' '}
            {checklist.length} bước cuối giờ và bấm giờ thi thử 30 phút / 15
            phút xuyên suốt các trang.
          </p>
        </div>

        <nav
          className="segmented-tabs segmented-tabs--full practice-segmented-tabs"
          role="tablist"
          aria-label="3 công cụ Trung tâm Ôn cấp tốc"
        >
          {tabs.map((tab) => {
            const isSelected = activeTool === tab.id;
            return (
              <button
                key={tab.id}
                id={`cram-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`cram-panel-${tab.id}`}
                className="segmented-tab practice-seg-tab"
                data-tone={tab.tone}
                onClick={() => handleToolChange(tab.id)}
              >
                <span
                  className="practice-seg-dot"
                  data-tone={tab.tone}
                  aria-hidden="true"
                />
                <span className="practice-seg-label">{tab.label}</span>
                <span className="practice-seg-count font-mono">
                  {tab.progressText}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      <div
        key={activeTool}
        role="tabpanel"
        id={`cram-panel-${activeTool}`}
        aria-labelledby={`cram-tab-${activeTool}`}
        className="practice-tabpanel cram-tabpanel panel-reveal"
      >
        {activeTool === 'flashcards' && (
          <FlashcardDeck
            targetCardId={cardParam}
            onClearTargetCard={handleClearCardParam}
          />
        )}
        {activeTool === 'checklist' && <ChecklistWidget />}
        {activeTool === 'timer' && <ExamTimerWidget />}
      </div>
    </div>
  );
}
