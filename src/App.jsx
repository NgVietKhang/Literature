import { useEffect, useState } from 'react';
import {
  HashRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import {
  CollapsibleSection,
  ComparisonSplit,
  FormulaBox,
  ProgressRing,
  ReadingPaper,
  ScorePill,
} from './components/ui/index.js';
import {
  checklist,
  DATA_MODE,
  exams,
  flashcards,
  getDatasetStats,
  lessons,
  overview,
  practiceBank,
  vietnameseTopics,
} from './data/index.js';

const LEVEL_TONE = {
  'nhan-biet': 'nhan-biet',
  'thong-hieu': 'thong-hieu',
  'van-dung': 'van-dung',
};

const LEVEL_RING_TONE = {
  'nhan-biet': 'jade',
  'thong-hieu': 'ochre',
  'van-dung': 'vermilion',
};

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
   Route 1: `/` — Tổng quan Ma trận & Design System Showcase (Seed Data)
   -------------------------------------------------------------------------- */
function OverviewShowcaseView() {
  const stats = getDatasetStats();
  const sampleLesson = lessons.find((item) => item.id === 'dang-11') ?? lessons[0];
  const sampleExam = exams[0];
  const [demoAnchorIds, setDemoAnchorIds] = useState(['a-bptt-so-sanh']);

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">{overview.examContext}</div>
            <h1 className="page-title">{overview.title}</h1>
            <p className="page-subtitle">{overview.subtitle}</p>
            <div className="page-header-meta">
              <ScorePill label="Nhận biết" points={1.0} tone="nhan-biet" />
              <ScorePill label="Thông hiểu" points={2.0} tone="thong-hieu" />
              <ScorePill label="Vận dụng" points={2.0} tone="van-dung" />
              <span className="meta-tag font-mono">data={DATA_MODE}</span>
            </div>
          </div>

          <ProgressRing
            value={5}
            max={5}
            size={84}
            strokeWidth={5.5}
            tone="vermilion"
            displayValue="5,0đ"
            label="Mục tiêu tuyệt đối"
            sublabel="5 câu • 30 phút làm bài"
          />
        </div>
      </header>

      <div className="editorial-note">
        <div>
          <span className="editorial-note-label">Phạm vi ma trận:</span>
          {overview.excludedNote}
        </div>
      </div>

      {/* Phân bổ 3 mức độ nhận thức */}
      <section className="section-block" aria-labelledby="sec-score-structure">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">01 • Cấu trúc điểm số</span>
            <h2 id="sec-score-structure">Phân tầng 5,0 điểm Đọc hiểu</h2>
          </div>
          <Link to="/dang-bai" className="btn btn-secondary btn-sm">
            Xem khung Thư viện Dạng bài ({stats.lessonsCount})
          </Link>
        </div>

        <div className="editorial-grid editorial-grid--3">
          {overview.scoreStructure.map((tier) => (
            <article key={tier.level} className="paper-card editorial-stack">
              <div className="formula-step-head">
                <ScorePill
                  label={tier.label}
                  points={tier.points}
                  tone={LEVEL_TONE[tier.level]}
                />
                <span className="meta-tag font-mono">{tier.timeBudget}</span>
              </div>
              <ProgressRing
                value={tier.points}
                max={5}
                size={52}
                strokeWidth={4}
                tone={LEVEL_RING_TONE[tier.level]}
                displayValue={tier.ratio}
                label={tier.questionsRange}
                sublabel={`Chiếm ${tier.ratio} quỹ điểm Đọc hiểu`}
              />
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                {tier.goal}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Dòng thời gian chiến thuật 30 phút */}
      <section className="section-block" aria-labelledby="sec-timeline">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">02 • Chiến lược thời gian</span>
            <h2 id="sec-timeline">Thanh phân bổ 30 phút vàng</h2>
          </div>
          <Link to="/on-cap-toc" className="btn btn-ghost btn-sm">
            Mở khung Ôn cấp tốc →
          </Link>
        </div>

        <div className="timeline-strip">
          {overview.timeAllocation.map((stage, idx) => {
            const tones = ['jade', 'ochre', 'vermilion', 'ink'];
            const pct = Math.round((stage.durationMin / 30) * 100);
            return (
              <div
                key={stage.id}
                className="timeline-stage"
                data-tone={tones[idx % tones.length]}
              >
                <div className="formula-step-head">
                  <span className="font-mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)' }}>
                    {stage.startMin}–{stage.endMin} phút
                  </span>
                  <ScorePill label={`${stage.durationMin}p`} tone="neutral" size="sm" />
                </div>
                <div className="timeline-bar" aria-hidden="true">
                  <div className="timeline-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <h4>{stage.stage}</h4>
                <p className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                  {stage.tip}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Showcase trực tiếp bộ UI Primitives với Seed Data */}
      <section className="section-block" aria-labelledby="sec-showcase">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">03 • Paper &amp; Ink UI Primitives</span>
            <h2 id="sec-showcase">Kiểm duyệt thẩm mỹ &amp; tương tác với Seed Data</h2>
          </div>
          <Link to="/de-mau" className="btn btn-primary btn-sm">
            Mở Phòng Soi đề mẫu →
          </Link>
        </div>

        <div className="editorial-stack editorial-stack--lg">
          {sampleExam && (
            <div className="editorial-stack">
              <div className="rubric-segment-actions">
                <span className="text-secondary" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                  Thử tô sáng dẫn chứng trong ReadingPaper:
                </span>
                {[
                  { id: 'a-ngoi-ke', label: 'Ngôi kể (Đoạn 1)' },
                  { id: 'a-noi-mia', label: 'Nói mỉa "rảnh rỗi" (Đoạn 2)' },
                  { id: 'a-bptt-so-sanh', label: 'BPTT So sánh (Đoạn 2)' },
                  { id: 'a-thong-diep', label: 'Thông điệp (Đoạn 3)' },
                ].map((anchor) => {
                  const active = demoAnchorIds.includes(anchor.id);
                  return (
                    <button
                      key={anchor.id}
                      type="button"
                      className={['btn', 'btn-sm', active ? 'btn-active' : 'btn-secondary'].join(' ')}
                      onClick={() => setDemoAnchorIds(active ? [] : [anchor.id])}
                    >
                      {anchor.label}
                    </button>
                  );
                })}
              </div>

              <ReadingPaper
                eyebrow={sampleExam.subGenre}
                title={sampleExam.title}
                sourceNote={sampleExam.sourceNote}
                format={sampleExam.format}
                wordCount={sampleExam.wordCount}
                paragraphs={sampleExam.passage}
                activeAnchorIds={demoAnchorIds}
                footer={
                  <Link to={`/de-mau/${sampleExam.id}`}>
                    Soi đủ {sampleExam.questions.length} câu hỏi ba-rem →
                  </Link>
                }
              />
            </div>
          )}

          {sampleLesson && (
            <>
              <FormulaBox
                title={`Dạng ${sampleLesson.number}: ${sampleLesson.title}`}
                totalScore={sampleLesson.targetScore}
                tone={sampleLesson.level}
                steps={sampleLesson.formulaSteps}
              />

              <ComparisonSplit
                context={sampleLesson.workedExample.context}
                question={sampleLesson.workedExample.question}
                fullScoreAnswer={sampleLesson.workedExample.fullScoreAnswer}
                weakAnswer={sampleLesson.workedExample.weakAnswer}
                weakDiagnosis={sampleLesson.workedExample.weakDiagnosis}
                weakHighlights={sampleLesson.workedExample.weakHighlights}
                targetScore={sampleLesson.targetScore}
              />
            </>
          )}
        </div>
      </section>

      {/* 4 Nguyên tắc vàng Sở GD&ĐT TP.HCM (CollapsibleSection) */}
      <section className="section-block" aria-labelledby="sec-golden-rules">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">04 • Quy tắc chấm điểm</span>
            <h2 id="sec-golden-rules">4 Nguyên tắc vàng ăn điểm tuyệt đối</h2>
          </div>
        </div>

        <div className="editorial-stack">
          {overview.goldenRules.map((rule, idx) => (
            <CollapsibleSection
              key={rule.id}
              indexLabel={`0${rule.number}`}
              title={rule.title}
              subtitle={rule.summary}
              defaultOpen={idx === 0}
              badge={<ScorePill label="Nguyên tắc Sở" tone="jade" size="sm" />}
            >
              <div className="editorial-grid editorial-grid--2">
                <div>
                  <div className="section-kicker" style={{ color: 'var(--accent-jade-ink)', marginBottom: '4px' }}>
                    Nên viết
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)' }}>{rule.doExample}</p>
                </div>
                <div>
                  <div className="section-kicker" style={{ color: 'var(--accent-vermilion-ink)', marginBottom: '4px' }}>
                    Tránh mắc lỗi
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)' }}>{rule.dontExample}</p>
                </div>
              </div>
            </CollapsibleSection>
          ))}
        </div>
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Route 2: `/dang-bai` — Khung Thư viện 20 Dạng (Seed Preview)
   -------------------------------------------------------------------------- */
function LessonsSeedView() {
  const { lessonId } = useParams();
  const activeLesson =
    lessons.find((item) => item.id === lessonId) ?? lessons[0];

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-eyebrow">Thư viện 20 Dạng câu hỏi • Khung Phase 1</div>
        <h1 className="page-title">Khung Thư viện Dạng bài (Seed Preview)</h1>
        <p className="page-subtitle">
          Đang hiển thị {lessons.length} dạng mẫu chuẩn schema từ <code>src/data/index.js</code>.
          Toàn bộ 20 dạng chính thức sẽ được nạp ở Phase 2–3 và gắn bộ lọc nâng cao ở Phase 8.
        </p>
        <div className="page-header-meta">
          {lessons.map((item) => {
            const isCurrent = item.id === activeLesson?.id;
            return (
              <Link
                key={item.id}
                to={`/dang-bai/${item.id}`}
                className={['btn', 'btn-sm', isCurrent ? 'btn-primary' : 'btn-secondary'].join(' ')}
              >
                Dạng {item.number} ({item.targetScore})
              </Link>
            );
          })}
        </div>
      </header>

      {activeLesson && (
        <div className="editorial-stack editorial-stack--lg">
          <div className="paper-card editorial-stack">
            <div className="formula-step-head">
              <div className="page-header-meta" style={{ marginTop: 0 }}>
                <ScorePill
                  tone={activeLesson.level}
                  points={activeLesson.targetScore}
                  showLevelLabel
                />
                <span className="meta-tag font-mono">{activeLesson.timeBudget}</span>
                <span className="meta-tag">Thể loại: {activeLesson.genre}</span>
              </div>
            </div>
            <h2>
              Dạng {activeLesson.number}: {activeLesson.title}
            </h2>
            <div>
              <h4 style={{ marginBottom: 'var(--space-2)' }}>Dấu hiệu nhận diện nhanh trong đề</h4>
              <ul className="bullet-list">
                {activeLesson.recognitionCues.map((cue, idx) => (
                  <li key={idx}>{cue}</li>
                ))}
              </ul>
            </div>
          </div>

          <FormulaBox
            title="Công thức điền khuyết theo từng lớp điểm"
            totalScore={activeLesson.targetScore}
            tone={activeLesson.level}
            steps={activeLesson.formulaSteps}
          />

          <ComparisonSplit
            context={activeLesson.workedExample.context}
            question={activeLesson.workedExample.question}
            fullScoreAnswer={activeLesson.workedExample.fullScoreAnswer}
            weakAnswer={activeLesson.workedExample.weakAnswer}
            weakDiagnosis={activeLesson.workedExample.weakDiagnosis}
            weakHighlights={activeLesson.workedExample.weakHighlights}
            targetScore={activeLesson.targetScore}
          />

          <CollapsibleSection
            title="Bẫy thường gặp gây mất điểm oan"
            subtitle={`${activeLesson.pitfalls.length} lưu ý trọng tâm từ ba-rem chấm`}
            defaultOpen
            badge={<ScorePill label="Cảnh báo" tone="vermilion" size="sm" />}
          >
            <ul className="bullet-list">
              {activeLesson.pitfalls.map((pitfall, idx) => (
                <li key={idx}>{pitfall}</li>
              ))}
            </ul>
          </CollapsibleSection>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Route 3: `/tieng-viet` — Khung 4 Chuyên đề Tiếng Việt (Seed Preview)
   -------------------------------------------------------------------------- */
function VietnameseSeedView() {
  const topic = vietnameseTopics[0];

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-eyebrow">Phụ lục 6 — Tiếng Việt 12 • Khung Phase 1</div>
        <h1 className="page-title">Chuyên đề Tiếng Việt Trọng tâm</h1>
        <p className="page-subtitle">
          Kết nối trực tiếp {vietnameseTopics.length} chuyên đề mẫu từ <code>seedData</code>.
          Đầy đủ 4 chuyên đề (Nói mỉa, Nghịch ngữ, Lỗi logic, Câu mơ hồ) sẽ được biên soạn ở Phase 4.
        </p>
      </header>

      {topic && (
        <div className="editorial-stack editorial-stack--lg">
          <ReadingPaper
            eyebrow={topic.appendixRef}
            title={topic.title}
            sourceNote={topic.subtitle}
            showFontControls={false}
          >
            <p>{topic.definition}</p>
          </ReadingPaper>

          <FormulaBox
            title={`Công thức phân tích ${topic.shortTitle}`}
            tone="jade"
            totalScore="1,0 điểm"
            steps={topic.formulaSteps}
          />

          {topic.examples.map((ex, idx) => (
            <CollapsibleSection
              key={ex.id}
              indexLabel={`VD ${idx + 1}`}
              title={ex.original}
              subtitle={ex.source}
              defaultOpen
              badge={<ScorePill label="Lời giải mẫu" tone="jade" size="sm" />}
            >
              <div className="editorial-stack">
                <ul className="bullet-list">
                  {ex.analysisSteps.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ul>
                <div className="editorial-note editorial-note--jade">
                  <div>
                    <span className="editorial-note-label">Diễn đạt ăn điểm:</span>
                    {ex.modelAnswer}
                  </div>
                </div>
              </div>
            </CollapsibleSection>
          ))}
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Route 4: `/de-mau` — Khung Phòng Soi Đề mẫu Split-Pane (Seed Preview)
   -------------------------------------------------------------------------- */
function ExamsSeedView() {
  const { examId } = useParams();
  const exam = exams.find((item) => item.id === examId) ?? exams[0];
  const [activeAnchorIds, setActiveAnchorIds] = useState(['a-bptt-so-sanh']);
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
            <div className="page-eyebrow">Phòng Soi Đề mẫu Split-Pane • Khung Phase 1</div>
            <h1 className="page-title">{exam ? exam.title : 'Phòng Soi Đề mẫu'}</h1>
            <p className="page-subtitle">
              Kiểm chứng bố cục hai cột Ngữ liệu ↔ Ba-rem giải phẫu điểm với đề mẫu{' '}
              <code>{exam?.id}</code>. Bộ 9 đề hoàn chỉnh (3 Truyện, 3 Thơ, 3 NLXH) sẽ triển khai ở Phase 5–7 &amp; Phase 9.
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
        <div>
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
                format={exam.format}
                wordCount={exam.wordCount}
                paragraphs={exam.passage}
                activeAnchorIds={activeAnchorIds}
                headerExtra={<ScorePill points={5.0} tone="vermilion" size="sm" />}
              />
            </div>

            <div className="split-pane-right editorial-stack">
              {exam.questions.map((q, qIdx) => (
                <CollapsibleSection
                  key={q.number}
                  indexLabel={`Câu ${q.number}`}
                  title={q.prompt}
                  subtitle={q.formulaHint}
                  defaultOpen={qIdx === 2}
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
   Route 5: `/luyen-tap` — Khung Phòng Luyện tập (Seed Preview)
   -------------------------------------------------------------------------- */
function PracticeSeedView() {
  const quiz = practiceBank.quickQuizzes[0];
  const errorFix = practiceBank.errorFixExercises[0];
  const essay = practiceBank.essayPrompts[0];

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-eyebrow">Phòng Luyện tập &amp; Tự chấm • Khung Phase 1</div>
        <h1 className="page-title">Phòng Luyện tập Tự chấm Ba-rem</h1>
        <p className="page-subtitle">
          Xem trước cấu trúc hiển thị 3 chế độ luyện tập từ <code>seedPracticeBank</code>.
          Tương tác làm bài, bộ đếm dòng Câu 5 và lưu <code>localStorage</code> sẽ hoàn thiện ở Phase 10.
        </p>
      </header>

      <div className="editorial-grid editorial-grid--3">
        <article className="paper-card editorial-stack">
          <ScorePill label="Trắc nghiệm nhanh" tone="nhan-biet" size="sm" />
          <h3>{quiz.subCategory}</h3>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            {quiz.question}
          </p>
          <span className="meta-tag font-mono">{practiceBank.quickQuizzes.length} câu mẫu</span>
        </article>

        <article className="paper-card editorial-stack">
          <ScorePill label="Sửa lỗi Tiếng Việt" tone="thong-hieu" size="sm" />
          <h3>{errorFix.subType}</h3>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            “{errorFix.faultySentence}”
          </p>
          <span className="meta-tag font-mono">{practiceBank.errorFixExercises.length} bài mẫu</span>
        </article>

        <article className="paper-card editorial-stack">
          <ScorePill label="Xưởng viết Câu 5" points={2.0} tone="van-dung" size="sm" />
          <h3>{essay.title}</h3>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            Chuẩn độ dài {essay.targetLines[0]}–{essay.targetLines[1]} dòng •{' '}
            {essay.rubricSteps.length} bước ba-rem tự chấm.
          </p>
          <span className="meta-tag font-mono">{practiceBank.essayPrompts.length} đề mẫu</span>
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
   Route 6: `/on-cap-toc` — Khung Ôn cấp tốc (Seed Preview)
   -------------------------------------------------------------------------- */
function CramSeedView() {
  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-eyebrow">Ôn cấp tốc trước giờ thi • Khung Phase 1</div>
        <h1 className="page-title">Flashcard, Đồng hồ 30p &amp; Checklist 3 phút</h1>
        <p className="page-subtitle">
          Xem trước dữ liệu thẻ lật ({flashcards.length} thẻ) và checklist soát bài (
          {checklist.length} hạng mục) từ <code>seedData</code>. Tương tác lật thẻ 3D và đồng hồ
          đếm ngược sẽ triển khai ở Phase 10.
        </p>
      </header>

      <section className="section-block">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">Flashcard công thức</span>
            <h2>Thẻ ghi nhớ mẫu</h2>
          </div>
        </div>
        <div className="editorial-grid editorial-grid--2">
          {flashcards.map((card) => (
            <CollapsibleSection
              key={card.id}
              title={card.front}
              subtitle={card.tag}
              defaultOpen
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
    </div>
  );
}

function RoutedAppShell() {
  const { pathname } = useLocation();
  const isWide = pathname.startsWith('/de-mau');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <AppShell wide={isWide}>
      <Routes>
        <Route path="/" element={<OverviewShowcaseView />} />
        <Route path="/dang-bai" element={<LessonsSeedView />} />
        <Route path="/dang-bai/:lessonId" element={<LessonsSeedView />} />
        <Route path="/tieng-viet" element={<VietnameseSeedView />} />
        <Route path="/de-mau" element={<ExamsSeedView />} />
        <Route path="/de-mau/:examId" element={<ExamsSeedView />} />
        <Route path="/luyen-tap" element={<PracticeSeedView />} />
        <Route path="/on-cap-toc" element={<CramSeedView />} />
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
