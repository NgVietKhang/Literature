import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CollapsibleSection,
  ProgressRing,
  ScorePill,
} from '../components/ui/index.js';
import {
  exams,
  getDatasetStats,
  lessons,
  overview,
} from '../data/index.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';
import {
  EXAM_GROUP_META,
  findExamsForMatrixGenre,
  GENRE_META,
  LEVEL_META,
  VIETNAMESE_TOPIC_LABELS,
} from '../utils/vietnameseText.js';

const TIMELINE_TONES = ['jade', 'ochre', 'vermilion', 'ink'];

const TIMELINE_SHORTCUTS = {
  'stage-nb': {
    label: 'Ôn 10 dạng Nhận biết',
    to: '/dang-bai?level=nhan-biet',
  },
  'stage-th': {
    label: 'Ôn 7 dạng Thông hiểu',
    to: '/dang-bai?level=thong-hieu',
  },
  'stage-vd': {
    label: 'Ôn 3 dạng Câu 5 (2,0đ)',
    to: '/dang-bai?level=van-dung',
  },
  'stage-review': {
    label: 'Xem Checklist 3 phút',
    to: '/on-cap-toc',
  },
};

function formatScoreVN(points) {
  const fixed = Number.isInteger(points * 10)
    ? points.toFixed(1)
    : points.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

export default function HomePage() {
  const stats = useMemo(() => getDatasetStats(), []);
  const { progress, summary } = useStudyProgress();
  const [activeStageId, setActiveStageId] = useState(
    overview.timeAllocation[0]?.id ?? 'stage-nb',
  );
  const [openRules, setOpenRules] = useState(() =>
    new Set([overview.goldenRules[0]?.id].filter(Boolean)),
  );

  const lessonsCountByLevel = useMemo(() => {
    const counts = { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 };
    for (const item of lessons) {
      if (counts[item.level] !== undefined) {
        counts[item.level] += 1;
      }
    }
    return counts;
  }, []);

  const examsByGroup = useMemo(() => {
    return ['truyen', 'tho', 'nlxh'].map((groupId) => ({
      group: EXAM_GROUP_META[groupId],
      items: exams.filter((exam) => exam.group === groupId),
    }));
  }, []);

  const activeStageIndex = Math.max(
    0,
    overview.timeAllocation.findIndex((item) => item.id === activeStageId),
  );
  const activeStage = overview.timeAllocation[activeStageIndex] ?? overview.timeAllocation[0];
  const activeStageTone = TIMELINE_TONES[activeStageIndex % TIMELINE_TONES.length];
  const activeShortcut = activeStage ? TIMELINE_SHORTCUTS[activeStage.id] : null;

  const allRulesOpen = openRules.size === overview.goldenRules.length;

  const toggleRule = (ruleId, nextOpen) => {
    setOpenRules((prev) => {
      const next = new Set(prev);
      if (nextOpen) next.add(ruleId);
      else next.delete(ruleId);
      return next;
    });
  };

  const toggleAllRules = () => {
    if (allRulesOpen) {
      setOpenRules(new Set());
    } else {
      setOpenRules(new Set(overview.goldenRules.map((rule) => rule.id)));
    }
  };

  const practiceTotal =
    stats.quickQuizzesCount + stats.errorFixCount + stats.essayPromptsCount;

  return (
    <div className="editorial-stack editorial-stack--lg">
      {/* ====================================================================
          HERO HỌC THUẬT TINH GỌN
          ==================================================================== */}
      <header className="page-header home-hero">
        <div className="page-header-row">
          <div className="home-hero-copy">
            <div className="page-eyebrow">{overview.examContext}</div>
            <h1 className="page-title">{overview.title}</h1>
            <p className="page-subtitle">{overview.subtitle}</p>

            <div className="home-hero-actions">
              <Link to="/dang-bai" className="btn btn-primary">
                Thư viện {stats.lessonsCount} Dạng câu hỏi
              </Link>
              <Link to="/tieng-viet" className="btn btn-secondary">
                {stats.vietnameseTopicsCount} Chuyên đề Tiếng Việt
              </Link>
              <Link to="/de-mau" className="btn btn-ghost">
                Soi {stats.examsCount} Đề mẫu →
              </Link>
            </div>
          </div>

          <div className="home-hero-seal">
            <ProgressRing
              value={5}
              max={5}
              size={88}
              strokeWidth={5.5}
              tone="vermilion"
              displayValue="5,0đ"
              label="Mục tiêu tuyệt đối"
              sublabel="5 câu • 30 phút • Ngữ liệu ≤ 700 chữ"
            />
            <div className="home-hero-pills">
              <ScorePill label="Nhận biết" points={1.0} tone="nhan-biet" size="sm" />
              <ScorePill label="Thông hiểu" points={2.0} tone="thong-hieu" size="sm" />
              <ScorePill label="Vận dụng" points={2.0} tone="van-dung" size="sm" />
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          TIẾN ĐỘ ÔN TẬP THỰC TẾ (ĐỒNG BỘ LOCALSTORAGE)
          ==================================================================== */}
      <section
        className="paper-card home-progress-strip"
        aria-label="Tiến độ ôn tập hiện tại của bạn"
      >
        <div className="home-progress-left">
          <ProgressRing
            value={summary.overallPercent}
            max={100}
            size={64}
            strokeWidth={4.5}
            tone={summary.overallPercent >= 60 ? 'jade' : 'vermilion'}
            displayValue={`${summary.overallPercent}%`}
            label="Tiến độ chinh phục 5,0đ của bạn"
            sublabel="Tự động lưu trên trình duyệt • Hỗ trợ xuất/nhập JSON"
          />
        </div>

        <div className="home-progress-badges">
          <Link to="/dang-bai" className="home-progress-chip">
            <span className="font-mono">
              {summary.masteredLessonsCount}/{summary.totalLessons}
            </span>
            <span>Dạng nắm vững</span>
          </Link>
          <Link to="/de-mau" className="home-progress-chip">
            <span className="font-mono">
              {summary.gradedExamsCount}/{summary.totalExams}
            </span>
            <span>Đề tự chấm ({summary.viewedExamsCount} đã xem)</span>
          </Link>
          <Link to="/luyen-tap?tab=essay" className="home-progress-chip">
            <span className="font-mono">
              {summary.gradedEssaysCount}/{summary.totalEssays}
            </span>
            <span>Câu 5 tự chấm</span>
          </Link>
          <Link to="/on-cap-toc" className="home-progress-chip">
            <span className="font-mono">
              {summary.knownFlashcardsCount}/{summary.totalFlashcards}
            </span>
            <span>Flashcard thuộc</span>
          </Link>
        </div>

        <div className="home-progress-actions">
          <Link to="/luyen-tap" className="btn btn-primary btn-sm">
            Vào Phòng Luyện tập →
          </Link>
          <Link to="/on-cap-toc" className="btn btn-secondary btn-sm">
            Ôn cấp tốc
          </Link>
        </div>
      </section>

      {/* ====================================================================
          01 • SƠ ĐỒ PHÂN BỔ ĐIỂM 5,0Đ
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-score-structure">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">01 • Sơ đồ phân bổ 5,0 điểm</span>
            <h2 id="sec-score-structure">Cấu trúc 3 tầng nhận thức theo ba-rem Sở TP.HCM</h2>
          </div>
          <Link to="/dang-bai" className="btn btn-secondary btn-sm">
            Mở trọn bộ {stats.lessonsCount} dạng →
          </Link>
        </div>

        {/* Thanh tỷ lệ điểm số trực quan 20% - 40% - 40% */}
        <div className="score-distribution-bar" role="group" aria-label="Tỷ lệ phân bổ 5,0 điểm Đọc hiểu">
          {overview.scoreStructure.map((tier) => (
            <Link
              key={tier.level}
              to={`/dang-bai?level=${tier.level}`}
              className="score-dist-segment"
              data-tone={tier.level}
              style={{ flexGrow: tier.points }}
              title={`Xem các dạng mức ${tier.label} (${tier.questionsRange})`}
            >
              <span className="score-dist-label">{tier.label}</span>
              <span className="score-dist-value font-mono">
                {tier.points.toFixed(1).replace('.', ',')}đ ({tier.ratio})
              </span>
            </Link>
          ))}
        </div>

        <div className="editorial-grid editorial-grid--3">
          {overview.scoreStructure.map((tier) => {
            const levelMeta = LEVEL_META[tier.level];
            const count = lessonsCountByLevel[tier.level] ?? 0;
            return (
              <article key={tier.level} className="paper-card home-tier-card">
                <div className="formula-step-head">
                  <ScorePill
                    label={tier.label}
                    points={tier.points}
                    tone={levelMeta.tone}
                  />
                  <span className="meta-tag font-mono">{tier.timeBudget}</span>
                </div>

                <ProgressRing
                  value={tier.points}
                  max={5}
                  size={52}
                  strokeWidth={4}
                  tone={levelMeta.ringTone}
                  displayValue={tier.ratio}
                  label={tier.questionsRange}
                  sublabel={`Chiếm ${tier.ratio} quỹ điểm Đọc hiểu`}
                />

                <p className="home-tier-goal">{tier.goal}</p>

                <div className="home-tier-footer">
                  <Link
                    to={`/dang-bai?level=${tier.level}`}
                    className="btn btn-secondary btn-sm"
                  >
                    Luyện {count} dạng {tier.label} →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          02 • DÒNG THỜI GIAN CHIẾN THUẬT 30 PHÚT TƯƠNG TÁC
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-timeline">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">02 • Chiến lược phòng thi</span>
            <h2 id="sec-timeline">Dòng thời gian chiến thuật 30 phút vàng</h2>
          </div>
          <span className="meta-tag">Nhấn vào từng chặng để xem mục tiêu &amp; mẹo</span>
        </div>

        {/* Thanh thời gian tỷ lệ theo số phút */}
        <div className="timeline-track" role="tablist" aria-label="4 chặng thời gian 30 phút">
          {overview.timeAllocation.map((stage, idx) => {
            const tone = TIMELINE_TONES[idx % TIMELINE_TONES.length];
            const isSelected = stage.id === activeStage?.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`tab-${stage.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${stage.id}`}
                className="timeline-track-segment"
                data-tone={tone}
                data-active={isSelected ? 'true' : 'false'}
                style={{ flexGrow: stage.durationMin }}
                onClick={() => setActiveStageId(stage.id)}
              >
                <span className="timeline-track-min font-mono">
                  {stage.startMin}–{stage.endMin}p
                </span>
                <span className="timeline-track-dur font-mono">{stage.durationMin} phút</span>
              </button>
            );
          })}
        </div>

        {/* 4 thẻ chặng tương tác */}
        <div className="timeline-strip">
          {overview.timeAllocation.map((stage, idx) => {
            const tone = TIMELINE_TONES[idx % TIMELINE_TONES.length];
            const pct = Math.round((stage.durationMin / 30) * 100);
            const isSelected = stage.id === activeStage?.id;
            return (
              <button
                key={stage.id}
                type="button"
                className="timeline-stage timeline-stage--interactive"
                data-tone={tone}
                data-active={isSelected ? 'true' : 'false'}
                aria-pressed={isSelected}
                onClick={() => setActiveStageId(stage.id)}
              >
                <div className="formula-step-head">
                  <span className="font-mono timeline-stage-window">
                    Phút {stage.startMin}–{stage.endMin}
                  </span>
                  <ScorePill
                    label={`${stage.durationMin}p`}
                    tone={isSelected ? (tone === 'ink' ? 'neutral' : tone) : 'neutral'}
                    size="sm"
                  />
                </div>
                <div className="timeline-bar" aria-hidden="true">
                  <div className="timeline-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="timeline-stage-title">{stage.stage}</span>
                <span className="timeline-stage-hint">
                  {isSelected ? 'Đang xem chi tiết bên dưới' : 'Nhấn để xem mục tiêu & mẹo'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bảng chi tiết chặng đang chọn */}
        {activeStage && (
          <div
            id={`panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeStage.id}`}
            className="timeline-detail-card"
            data-tone={activeStageTone}
          >
            <div className="timeline-detail-head">
              <div>
                <span className="section-kicker">
                  Mốc phút {activeStage.startMin} → {activeStage.endMin} ({activeStage.durationMin} phút)
                </span>
                <h3 className="timeline-detail-title">{activeStage.stage}</h3>
              </div>
              {activeShortcut && (
                <Link to={activeShortcut.to} className="btn btn-secondary btn-sm">
                  {activeShortcut.label} →
                </Link>
              )}
            </div>

            <div className="editorial-grid editorial-grid--2">
              <div className="timeline-detail-box">
                <div className="timeline-detail-box-label">Mục tiêu chặng</div>
                <p>{activeStage.target}</p>
              </div>
              <div className="timeline-detail-box">
                <div className="timeline-detail-box-label">Mẹo chiến thuật phòng thi</div>
                <p>{activeStage.tip}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ====================================================================
          03 • BẢN ĐỒ MA TRẬN 5 THỂ LOẠI SỞ GD&ĐT TP.HCM
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-matrix-genres">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">03 • Ma trận ngữ liệu Sở GD&amp;ĐT TP.HCM</span>
            <h2 id="sec-matrix-genres">5 Thể loại trọng tâm ngoài SGK (≤ 700 chữ)</h2>
          </div>
          <Link to="/tieng-viet" className="btn btn-ghost btn-sm">
            Phụ lục 6 Tiếng Việt →
          </Link>
        </div>

        <div className="editorial-note home-exclusion-callout" role="note">
          <div className="home-exclusion-body">
            <div>
              <span className="editorial-note-label">Lưu ý trọng yếu (Không thi Hài kịch):</span>
              {overview.excludedNote}
            </div>
            <div className="home-exclusion-badges">
              <span className="exclusion-pill">KHÔNG thi Hài kịch</span>
              <Link to="/tieng-viet" className="meta-tag">
                Có thể lồng ghép 01 câu Tiếng Việt Phụ lục 6 →
              </Link>
            </div>
          </div>
        </div>

        <div className="matrix-grid">
          {overview.matrixGenres.map((genreItem, idx) => {
            const groupMeta = GENRE_META[genreItem.group] ?? GENRE_META.chung;
            const relatedExams = findExamsForMatrixGenre(genreItem, exams);
            return (
              <article key={genreItem.id} className="paper-card paper-card--interactive matrix-card">
                <div className="matrix-card-top">
                  <span className="matrix-index font-mono">0{idx + 1}</span>
                  <ScorePill
                    label={groupMeta.label}
                    tone={groupMeta.tone}
                    size="sm"
                  />
                  <span className="meta-tag font-mono">
                    {genreItem.linkedLessonIds.length} dạng áp dụng
                  </span>
                </div>

                <h3 className="matrix-card-title">{genreItem.name}</h3>
                <p className="matrix-card-desc">{genreItem.description}</p>

                <div className="matrix-signals">
                  <div className="matrix-signals-label">Tín hiệu ra đề cần bắt nhanh</div>
                  <ul className="bullet-list">
                    {genreItem.keySignals.map((signal, sIdx) => (
                      <li key={sIdx}>{signal}</li>
                    ))}
                  </ul>
                </div>

                <div className="matrix-card-actions">
                  <Link
                    to={`/dang-bai?genre=${genreItem.group}`}
                    className="btn btn-secondary btn-sm"
                  >
                    Xem dạng {groupMeta.label} →
                  </Link>

                  {relatedExams.length === 1 ? (
                    <Link
                      to={`/de-mau/${relatedExams[0].id}`}
                      className="btn btn-ghost btn-sm matrix-exam-btn"
                    >
                      Đề mẫu: {relatedExams[0].title} →
                    </Link>
                  ) : (
                    <div className="matrix-exam-links">
                      {relatedExams.map((exam, eIdx) => (
                        <Link
                          key={exam.id}
                          to={`/de-mau/${exam.id}`}
                          className="matrix-exam-chip"
                          title={`${exam.title} (${exam.subGenre})`}
                        >
                          Đề {eIdx + 1}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          04 • 4 NGUYÊN TẮC VÀNG CHẤM ĐIỂM
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-golden-rules">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">04 • Ba-rem &amp; Trình bày chuẩn Sở</span>
            <h2 id="sec-golden-rules">4 Nguyên tắc vàng ăn điểm tuyệt đối</h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={toggleAllRules}
          >
            {allRulesOpen ? 'Thu gọn tất cả' : 'Mở xem cả 4 nguyên tắc'}
          </button>
        </div>

        <div className="editorial-stack">
          {overview.goldenRules.map((rule) => (
            <CollapsibleSection
              key={rule.id}
              indexLabel={`0${rule.number}`}
              title={rule.title}
              subtitle={rule.summary}
              open={openRules.has(rule.id)}
              onToggle={(next) => toggleRule(rule.id, next)}
              badge={<ScorePill label="Nguyên tắc Sở" tone="jade" size="sm" />}
            >
              <div className="editorial-grid editorial-grid--2">
                <div className="rule-compare-box rule-compare-box--do">
                  <div className="rule-compare-label">Nên viết trong bài thi</div>
                  <p>{rule.doExample}</p>
                </div>
                <div className="rule-compare-box rule-compare-box--dont">
                  <div className="rule-compare-label">Lỗi cần tránh mất điểm oan</div>
                  <p>{rule.dontExample}</p>
                </div>
              </div>
            </CollapsibleSection>
          ))}
        </div>
      </section>

      {/* ====================================================================
          05 • THỐNG KÊ KHO DỮ LIỆU & LỐI TẮT VÀO 9 ĐỀ MẪU
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-library-overview">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">05 • Toàn cảnh kho học liệu chính thức</span>
            <h2 id="sec-library-overview">Thống kê dữ liệu &amp; Lối tắt 9 Đề Đọc hiểu mẫu</h2>
          </div>
          <Link to="/de-mau" className="btn btn-primary btn-sm">
            Vào Phòng Soi đề mẫu →
          </Link>
        </div>

        {/* Thanh thống kê tổng quan kho dữ liệu */}
        <div className="dataset-stats-grid" aria-label="Thống kê kho học liệu">
          <Link to="/dang-bai" className="stat-tile">
            <span className="stat-tile-value font-mono">{stats.lessonsCount}</span>
            <span className="stat-tile-label">Dạng câu hỏi</span>
            <span className="stat-tile-meta">
              Đã nắm vững: {summary.masteredLessonsCount}/{stats.lessonsCount}
            </span>
          </Link>
          <Link to="/tieng-viet" className="stat-tile">
            <span className="stat-tile-value font-mono">{stats.vietnameseTopicsCount}</span>
            <span className="stat-tile-label">Chuyên đề Tiếng Việt</span>
            <span className="stat-tile-meta">Phụ lục 6 chuẩn Sở</span>
          </Link>
          <Link to="/de-mau" className="stat-tile">
            <span className="stat-tile-value font-mono">{stats.examsCount}</span>
            <span className="stat-tile-label">Đề Đọc hiểu mẫu</span>
            <span className="stat-tile-meta">
              Đã soi {summary.viewedExamsCount}/{stats.examsCount} • Tự chấm {summary.gradedExamsCount}
            </span>
          </Link>
          <Link to="/luyen-tap" className="stat-tile">
            <span className="stat-tile-value font-mono">{practiceTotal}</span>
            <span className="stat-tile-label">Bài luyện tập</span>
            <span className="stat-tile-meta">
              {summary.completedErrorFixCount}/{stats.errorFixCount} sửa lỗi • {summary.gradedEssaysCount}/{stats.essayPromptsCount} Câu 5
            </span>
          </Link>
          <Link to="/on-cap-toc" className="stat-tile">
            <span className="stat-tile-value font-mono">{stats.flashcardsCount}</span>
            <span className="stat-tile-label">Thẻ Flashcard</span>
            <span className="stat-tile-meta">
              Thuộc {summary.knownFlashcardsCount}/{stats.flashcardsCount} • Checklist {summary.checkedChecklistCount}/{stats.checklistCount}
            </span>
          </Link>
        </div>

        {/* 9 Đề mẫu chia 3 nhóm Truyện / Thơ / NLXH */}
        <div className="editorial-grid editorial-grid--3 home-exams-grid">
          {examsByGroup.map(({ group, items }) => (
            <div key={group.id} className="paper-card exam-group-column">
              <div className="exam-group-header">
                <ScorePill label={group.label} tone={group.tone} size="sm" />
                <span className="meta-tag font-mono">{items.length} đề</span>
              </div>

              <ul className="exam-shortcut-list">
                {items.map((exam, idx) => {
                  const embeddedTopics = Array.from(
                    new Set(
                      exam.questions
                        .map((q) => q.hasVietnameseTopic)
                        .filter(Boolean),
                    ),
                  );
                  const examProg = progress.exams[exam.id];
                  const isSelfGraded =
                    examProg?.selfGraded &&
                    (examProg.checkedSegmentIds?.length ?? 0) > 0;
                  const isViewed = Boolean(examProg?.viewed);

                  return (
                    <li key={exam.id}>
                      <Link to={`/de-mau/${exam.id}`} className="exam-shortcut-item">
                        <div className="exam-shortcut-head">
                          <span className="exam-shortcut-code font-mono">
                            Đề 0{idx + 1}
                          </span>
                          {isSelfGraded ? (
                            <span className="mastery-mini-badge mastery-mini-badge--done font-mono">
                              ✓ {formatScoreVN(examProg.score)}/5,0đ
                            </span>
                          ) : isViewed ? (
                            <span className="mastery-mini-badge mastery-mini-badge--viewed">
                              Đã xem
                            </span>
                          ) : (
                            <span className="exam-shortcut-words font-mono">
                              {exam.wordCount} chữ
                            </span>
                          )}
                        </div>
                        <span className="exam-shortcut-title">{exam.title}</span>
                        <span className="exam-shortcut-sub">{exam.subGenre}</span>
                        {embeddedTopics.length > 0 && (
                          <div className="exam-shortcut-tags">
                            {embeddedTopics.map((topicId) => (
                              <span key={topicId} className="exam-topic-badge">
                                TV: {VIETNAMESE_TOPIC_LABELS[topicId] ?? topicId}
                              </span>
                            ))}
                          </div>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
