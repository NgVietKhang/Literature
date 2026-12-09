import { useEffect, useState } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import {
  CollapsibleSection,
  ReadingPaper,
  ScorePill,
} from './components/ui/index.js';
import {
  checklist,
  exams,
  flashcards,
  practiceBank,
} from './data/index.js';
import HomePage from './pages/HomePage.jsx';
import LessonsPage from './pages/LessonsPage.jsx';
import VietnamesePage from './pages/VietnamesePage.jsx';

function highlightKeywords(text, keywords = [], enabled = false) {
  if (!enabled || !keywords || keywords.length === 0) return text;
  const escaped = keywords
    .filter(Boolean)
    .map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return text;
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark key={idx} className="keyword-highlight">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/* --------------------------------------------------------------------------
   Route 4: `/de-mau` — Khung Phòng Soi Đề mẫu Split-Pane (chờ hoàn thiện ở Phase 9)
   -------------------------------------------------------------------------- */
function ExamsPreviewView() {
  const { examId } = useParams();
  const [searchParams] = useSearchParams();
  const exam = exams.find((item) => item.id === examId) ?? exams[0];
  const requestedQuestionNum = Number(searchParams.get('cau')) || 3;
  const [activeAnchorIds, setActiveAnchorIds] = useState([]);
  const [showKeywords, setShowKeywords] = useState(true);
  const [mobileTab, setMobileTab] = useState('passage');

  const handleInspectAnchors = (ids) => {
    setActiveAnchorIds(ids);
    setMobileTab('passage');
  };

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">Phòng Soi Đề mẫu Split-Pane • Sẵn sàng nâng cấp Phase 9</div>
            <h1 className="page-title">{exam ? exam.title : 'Phòng Soi Đề mẫu'}</h1>
            <p className="page-subtitle">
              Đang hiển thị ngữ liệu và ba-rem đề <code>{exam?.id}</code> ({exam?.subGenre}).
              Trải nghiệm chọn nhanh 9 đề &amp; lộ trình lật 4 nấc chuyên sâu sẽ hoàn thiện ở Phase 9.
            </p>
          </div>

          <div className="rubric-segment-actions">
            <button
              type="button"
              className={['btn', 'btn-sm', showKeywords ? 'btn-active' : 'btn-secondary'].join(' ')}
              aria-pressed={showKeywords}
              onClick={() => setShowKeywords((prev) => !prev)}
            >
              {showKeywords ? 'Đang bật Bút nhớ từ khóa' : 'Bật Bút nhớ từ khóa'}
            </button>
          </div>
        </div>
      </header>

      {exam && (
        <div key={exam.id}>
          <div className="split-pane-mobile-tabs" role="tablist" aria-label="Chuyển đổi cột xem trên điện thoại">
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'passage'}
              className="mobile-tab-btn"
              onClick={() => setMobileTab('passage')}
            >
              Ngữ liệu ({exam.wordCount} chữ)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'questions'}
              className="mobile-tab-btn"
              onClick={() => setMobileTab('questions')}
            >
              Ba-rem ({exam.questions.length} câu)
            </button>
          </div>

          <div className="split-pane" data-mobile-tab={mobileTab}>
            <div className="split-pane-left split-pane-sticky">
              <ReadingPaper
                eyebrow={exam.subGenre}
                title={exam.title}
                sourceNote={exam.sourceNote}
                format={exam.format === 'poem' ? 'poetry' : 'prose'}
                wordCount={exam.wordCount}
                paragraphs={exam.passage}
                activeAnchorIds={activeAnchorIds}
                headerExtra={<ScorePill points={5.0} tone="vermilion" size="sm" />}
              />
            </div>

            <div className="split-pane-right editorial-stack">
              {exam.questions.map((q) => (
                <CollapsibleSection
                  key={`${exam.id}-q-${q.number}`}
                  indexLabel={`Câu ${q.number}`}
                  title={q.prompt}
                  subtitle={q.formulaHint}
                  defaultOpen={q.number === requestedQuestionNum}
                  badge={
                    <ScorePill
                      points={q.points}
                      tone={q.level}
                      showLevelLabel
                      size="sm"
                    />
                  }
                >
                  <div className="editorial-stack">
                    {q.rubricSegments.map((seg) => {
                      const isLinked =
                        seg.passageAnchorIds.length > 0 &&
                        seg.passageAnchorIds.every((id) =>
                          activeAnchorIds.includes(id),
                        );
                      return (
                        <div key={seg.id} className="rubric-segment-card">
                          <div className="rubric-segment-head">
                            <strong style={{ fontSize: 'var(--text-xs)' }}>
                              {seg.layerLabel}
                            </strong>
                            <ScorePill points={seg.points} tone={q.level} size="sm" />
                          </div>
                          <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                            {highlightKeywords(seg.answerText, seg.keywords, showKeywords)}
                          </p>
                          <p className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                            <strong>Giám khảo:</strong> {seg.examinerNote}
                          </p>
                          {seg.passageAnchorIds.length > 0 && (
                            <div className="rubric-segment-actions">
                              <button
                                type="button"
                                className={['btn', 'btn-sm', isLinked ? 'btn-active' : 'btn-secondary'].join(' ')}
                                onClick={() => handleInspectAnchors(seg.passageAnchorIds)}
                              >
                                {isLinked
                                  ? 'Đang tô sáng trong ngữ liệu'
                                  : 'Soi dẫn chứng trong ngữ liệu'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CollapsibleSection>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Route 5: `/luyen-tap` — Khung Phòng Luyện tập (chờ hoàn thiện ở Phase 10)
   -------------------------------------------------------------------------- */
function PracticePreviewView() {
  const quiz = practiceBank.quickQuizzes[0];
  const errorFix = practiceBank.errorFixExercises[0];
  const essay = practiceBank.essayPrompts[0];

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-eyebrow">Phòng Luyện tập &amp; Tự chấm • Chờ triển khai Phase 10</div>
        <h1 className="page-title">Phòng Luyện tập Tự chấm Ba-rem</h1>
        <p className="page-subtitle">
          Kho dữ liệu thật đã sẵn sàng ({practiceBank.quickQuizzes.length} trắc nghiệm,{' '}
          {practiceBank.errorFixExercises.length} sửa lỗi Tiếng Việt,{' '}
          {practiceBank.essayPrompts.length} xưởng viết Câu 5). Tương tác làm bài, bộ đếm dòng và
          lưu <code>localStorage</code> sẽ hoàn thiện ở Phase 10.
        </p>
      </header>

      <div className="editorial-grid editorial-grid--3">
        <article className="paper-card editorial-stack">
          <ScorePill label="Trắc nghiệm nhanh" tone="nhan-biet" size="sm" />
          <h3>{quiz.subCategory}</h3>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            {quiz.question}
          </p>
          <span className="meta-tag font-mono">{practiceBank.quickQuizzes.length} câu hỏi</span>
        </article>

        <article className="paper-card editorial-stack">
          <ScorePill label="Sửa lỗi Tiếng Việt" tone="thong-hieu" size="sm" />
          <h3>{errorFix.subType}</h3>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            “{errorFix.faultySentence}”
          </p>
          <span className="meta-tag font-mono">{practiceBank.errorFixExercises.length} bài tập</span>
        </article>

        <article className="paper-card editorial-stack">
          <ScorePill label="Xưởng viết Câu 5" points={2.0} tone="van-dung" size="sm" />
          <h3>{essay.title}</h3>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            Chuẩn độ dài {essay.targetLines[0]}–{essay.targetLines[1]} dòng •{' '}
            {essay.rubricSteps.length} bước ba-rem tự chấm.
          </p>
          <span className="meta-tag font-mono">{practiceBank.essayPrompts.length} đề luyện</span>
        </article>
      </div>

      {essay && (
        <ReadingPaper
          eyebrow={`Xưởng viết Câu 5 • Bài mẫu đạt 2,0/2,0đ (${essay.modelEssay.lineCount} dòng)`}
          title={essay.title}
          sourceNote={essay.prompt}
          showFontControls={false}
        >
          <p>{essay.modelEssay.text}</p>
        </ReadingPaper>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Route 6: `/on-cap-toc` — Khung Ôn cấp tốc (chờ hoàn thiện ở Phase 10)
   -------------------------------------------------------------------------- */
function CramPreviewView() {
  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-eyebrow">Ôn cấp tốc trước giờ thi • Chờ triển khai Phase 10</div>
        <h1 className="page-title">Flashcard, Đồng hồ 30p &amp; Checklist 3 phút</h1>
        <p className="page-subtitle">
          Đã kết nối đủ {flashcards.length} thẻ ghi nhớ và {checklist.length} hạng mục Checklist 3
          phút cuối giờ. Tương tác lật thẻ 3D và đồng hồ thi thử 30 phút sẽ triển khai ở Phase 10.
        </p>
      </header>

      <section className="section-block">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">Checklist 3 phút cuối giờ</span>
            <h2>Rà soát chống mất điểm oan</h2>
          </div>
        </div>
        <div className="editorial-stack">
          {checklist.map((item) => (
            <CollapsibleSection
              key={item.id}
              indexLabel={`0${item.order}`}
              title={item.title}
              subtitle={item.riskIfSkipped}
              defaultOpen
              badge={<ScorePill label="30 giây" tone="vermilion" size="sm" />}
            >
              <p style={{ fontSize: 'var(--text-sm)' }}>
                <strong>Cách rà nhanh:</strong> {item.quickCheck30s}
              </p>
            </CollapsibleSection>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">Flashcard công thức ({flashcards.length} thẻ)</span>
            <h2>Xem trước thẻ ghi nhớ</h2>
          </div>
        </div>
        <div className="editorial-grid editorial-grid--2">
          {flashcards.slice(0, 6).map((card) => (
            <CollapsibleSection
              key={card.id}
              title={card.front}
              subtitle={card.tag}
              defaultOpen={false}
              badge={<ScorePill label="Lật đáp án" tone="jade" size="sm" />}
            >
              <div className="editorial-stack">
                <p style={{ whiteSpace: 'pre-line', fontSize: 'var(--text-sm)' }}>
                  {card.back}
                </p>
                {card.tip && (
                  <p className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                    <strong>Mẹo nhớ:</strong> {card.tip}
                  </p>
                )}
              </div>
            </CollapsibleSection>
          ))}
        </div>
      </section>
    </div>
  );
}

function RoutedAppShell() {
  const { pathname } = useLocation();
  const isWide =
    pathname.startsWith('/de-mau') || pathname.startsWith('/dang-bai');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <AppShell wide={isWide}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dang-bai" element={<LessonsPage />} />
        <Route path="/dang-bai/:lessonId" element={<LessonsPage />} />
        <Route path="/tieng-viet" element={<VietnamesePage />} />
        <Route path="/tieng-viet/:topicId" element={<VietnamesePage />} />
        <Route path="/de-mau" element={<ExamsPreviewView />} />
        <Route path="/de-mau/:examId" element={<ExamsPreviewView />} />
        <Route path="/luyen-tap" element={<PracticePreviewView />} />
        <Route path="/on-cap-toc" element={<CramPreviewView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RoutedAppShell />
    </HashRouter>
  );
}
