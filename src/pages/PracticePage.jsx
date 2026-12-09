import { useSearchParams } from 'react-router-dom';
import ErrorFixer from '../components/practice/ErrorFixer.jsx';
import EssayRubricGrader from '../components/practice/EssayRubricGrader.jsx';
import QuickQuiz from '../components/practice/QuickQuiz.jsx';
import { practiceBank } from '../data/index.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';

const VALID_TABS = new Set(['quiz', 'error', 'essay']);

export default function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { summary } = useStudyProgress();

  const rawTab = searchParams.get('tab') ?? 'quiz';
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'quiz';

  const handleTabChange = (nextTab) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tab', nextTab);
    setSearchParams(nextParams, { replace: true });
  };

  const tabs = [
    {
      id: 'quiz',
      label: 'Trắc nghiệm',
      tone: 'jade',
      progressText:
        summary.quizAttemptsCount > 0
          ? `${summary.quizAttemptsCount} lượt`
          : `${practiceBank.quickQuizzes.length} câu`,
    },
    {
      id: 'error',
      label: 'Sửa lỗi Tiếng Việt',
      tone: 'ochre',
      progressText: `${summary.completedErrorFixCount}/${summary.totalErrorFix}`,
    },
    {
      id: 'essay',
      label: 'Xưởng viết Câu 5',
      tone: 'vermilion',
      progressText: `${summary.gradedEssaysCount}/${summary.totalEssays}`,
    },
  ];

  return (
    <div className="practice-page">
      {/* Đầu trang gọn & Thanh chuyển 3 phân khu tinh tế */}
      <header className="practice-header">
        <div className="practice-header-top">
          <div className="meta-inline practice-header-meta">
            <span className="meta-inline-item--jade">Phòng Luyện tập</span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span>Tự chấm ba-rem chuẩn Sở TP.HCM</span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span>Tự động lưu tiến độ</span>
          </div>

          <h1 className="practice-page-title">Phòng Luyện tập</h1>
          <p className="practice-page-subtitle">
            Phản xạ nhanh {practiceBank.quickQuizzes.length} câu trắc nghiệm, sửa{' '}
            {practiceBank.errorFixExercises.length} bài Tiếng Việt Phụ lục 6 và luyện viết{' '}
            {practiceBank.essayPrompts.length} đề Câu 5 có thước đo 8–12 dòng.
          </p>
        </div>

        <nav
          className="segmented-tabs segmented-tabs--full practice-segmented-tabs"
          role="tablist"
          aria-label="3 phân khu Phòng Luyện tập"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`practice-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`practice-panel-${tab.id}`}
                className="segmented-tab practice-seg-tab"
                data-tone={tab.tone}
                onClick={() => handleTabChange(tab.id)}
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
        key={activeTab}
        role="tabpanel"
        id={`practice-panel-${activeTab}`}
        aria-labelledby={`practice-tab-${activeTab}`}
        className="practice-tabpanel panel-reveal"
      >
        {activeTab === 'quiz' && <QuickQuiz />}
        {activeTab === 'error' && <ErrorFixer />}
        {activeTab === 'essay' && <EssayRubricGrader />}
      </div>
    </div>
  );
}
