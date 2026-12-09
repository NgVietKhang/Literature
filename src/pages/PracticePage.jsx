import { useSearchParams } from 'react-router-dom';
import ErrorFixer from '../components/practice/ErrorFixer.jsx';
import EssayRubricGrader from '../components/practice/EssayRubricGrader.jsx';
import QuickQuiz from '../components/practice/QuickQuiz.jsx';
import { ScorePill } from '../components/ui/index.js';
import { practiceBank } from '../data/index.js';
import { useExamTimer } from '../hooks/useExamTimer.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';

const PRACTICE_TABS = [
  {
    id: 'quiz',
    label: 'Trắc nghiệm phản xạ',
    count: practiceBank.quickQuizzes.length,
    unit: 'câu',
    tone: 'nhan-biet',
    desc: 'Nhận biết & Tiếng Việt',
  },
  {
    id: 'error',
    label: 'Sửa lỗi Tiếng Việt',
    count: practiceBank.errorFixExercises.length,
    unit: 'bài',
    tone: 'thong-hieu',
    desc: 'Lỗi logic, Câu mơ hồ, Nói mỉa, Nghịch ngữ',
  },
  {
    id: 'essay',
    label: 'Xưởng viết Câu 5 (2,0đ)',
    count: practiceBank.essayPrompts.length,
    unit: 'đề',
    tone: 'van-dung',
    desc: 'Đếm dòng 8–12 & Tự chấm ba-rem',
  },
];

const VALID_TABS = new Set(PRACTICE_TABS.map((t) => t.id));

export default function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { summary } = useStudyProgress();
  const timer = useExamTimer();

  const rawTab = searchParams.get('tab') ?? 'quiz';
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'quiz';

  const handleTabChange = (nextTab) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextTab === 'quiz') {
      nextParams.delete('tab');
    } else {
      nextParams.set('tab', nextTab);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleStartEssayTimer = () => {
    timer.setMode('essay-15');
    timer.start();
  };

  return (
    <div className="editorial-stack editorial-stack--lg practice-page">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              Phòng Luyện tập Chủ động • Tự chấm Ba-rem &amp; Lưu tiến độ localStorage
            </div>
            <h1 className="page-title">Phòng Luyện tập Tự chấm Ba-rem</h1>
            <p className="page-subtitle">
              Thực hành trọn bộ {practiceBank.quickQuizzes.length} câu phản xạ Nhận biết &amp;
              Tiếng Việt, {practiceBank.errorFixExercises.length} bài sửa lỗi chuyên sâu và{' '}
              {practiceBank.essayPrompts.length} đề Xưởng viết Câu 5 (2,0đ) có bộ đếm chữ/dòng, tự
              động lưu nháp và bảng ba-rem cộng điểm trực tiếp.
            </p>
            <div className="page-header-meta">
              <ScorePill
                label="Quiz đã luyện"
                points={`${summary.quizAttemptsCount} lượt`}
                tone="nhan-biet"
                size="sm"
              />
              <ScorePill
                label="Sửa lỗi đạt chuẩn"
                points={`${summary.completedErrorFixCount}/${summary.totalErrorFix}`}
                tone="thong-hieu"
                size="sm"
              />
              <ScorePill
                label="Câu 5 tự chấm"
                points={`${summary.gradedEssaysCount}/${summary.totalEssays}`}
                tone="van-dung"
                size="sm"
              />
            </div>
          </div>

          <div className="practice-header-timer-cta">
            {activeTab === 'essay' && !timer.isActive && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleStartEssayTimer}
              >
                ⏱ Bấm giờ 15p viết Câu 5
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Thanh chuyển 3 chế độ luyện tập */}
      <nav
        className="practice-tab-grid"
        role="tablist"
        aria-label="3 phân khu Phòng Luyện tập"
      >
        {PRACTICE_TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className="practice-tab-card"
              data-active={isSelected ? 'true' : 'false'}
              data-tone={tab.tone}
              onClick={() => handleTabChange(tab.id)}
            >
              <div className="practice-tab-card-top">
                <span className="practice-tab-title">{tab.label}</span>
                <span className="meta-tag font-mono">
                  {tab.count} {tab.unit}
                </span>
              </div>
              <span className="practice-tab-desc">{tab.desc}</span>
            </button>
          );
        })}
      </nav>

      {/* Nội dung từng phân khu */}
      <div role="tabpanel">
        {activeTab === 'quiz' && <QuickQuiz />}
        {activeTab === 'error' && <ErrorFixer />}
        {activeTab === 'essay' && <EssayRubricGrader />}
      </div>
    </div>
  );
}
