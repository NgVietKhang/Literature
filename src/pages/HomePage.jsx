import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ExamBlueprintSection from '../components/home/ExamBlueprintSection.jsx';
import GenreMatrixTabs from '../components/home/GenreMatrixTabs.jsx';
import NextStepCard from '../components/home/NextStepCard.jsx';
import { CollapsibleSection } from '../components/ui/index.js';
import {
  exams,
  getDatasetStats,
  lessons,
  overview,
} from '../data/index.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';
import {
  EXAM_GROUP_META,
  VIETNAMESE_TOPIC_LABELS,
} from '../utils/vietnameseText.js';

function formatScoreVN(points) {
  const fixed = Number.isInteger(points * 10)
    ? points.toFixed(1)
    : points.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

export default function HomePage() {
  const stats = useMemo(() => getDatasetStats(), []);
  const { progress, summary } = useStudyProgress();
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

  return (
    <div className="home-page">
      {/* ====================================================================
          HERO EDITORIAL THOÁNG RỘNG
          ==================================================================== */}
      <header className="home-hero">
        <div className="page-eyebrow">{overview.examContext}</div>
        <h1 className="page-title home-hero-title">{overview.title}</h1>
        <p className="page-subtitle home-hero-subtitle">{overview.subtitle}</p>

        <div className="home-hero-actions">
          <Link to="/dang-bai" className="btn btn-primary">
            Thư viện {stats.lessonsCount} Dạng câu hỏi
          </Link>
          <Link to="/de-mau" className="btn btn-secondary">
            Soi {stats.examsCount} Đề mẫu →
          </Link>
        </div>
      </header>

      {/* ====================================================================
          GỢI Ý BƯỚC HỌC TIẾP THEO & TIẾN ĐỘ HỢP NHẤT
          ==================================================================== */}
      <div className="section-block">
        <NextStepCard progress={progress} summary={summary} />
      </div>

      {/* ====================================================================
          01 · BẢN ĐỒ 5,0 ĐIỂM × 30 PHÚT HỢP NHẤT
          ==================================================================== */}
      <ExamBlueprintSection
        scoreStructure={overview.scoreStructure}
        timeAllocation={overview.timeAllocation}
        lessonsCountByLevel={lessonsCountByLevel}
        totalLessonsCount={stats.lessonsCount}
      />

      {/* ====================================================================
          02 · MA TRẬN 5 THỂ LOẠI TRỌNG TÂM (DẠNG TAB GỌN)
          ==================================================================== */}
      <GenreMatrixTabs
        matrixGenres={overview.matrixGenres}
        excludedNote={overview.excludedNote}
        exams={exams}
      />

      {/* ====================================================================
          03 · 4 NGUYÊN TẮC VÀNG CHẤM ĐIỂM
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-golden-rules">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">03 · Chuẩn trình bày &amp; Ba-rem Sở</span>
            <h2 id="sec-golden-rules">4 Nguyên tắc vàng ăn điểm tuyệt đối</h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={toggleAllRules}
          >
            {allRulesOpen ? 'Thu gọn tất cả' : 'Mở cả 4 nguyên tắc'}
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
            >
              <div className="rule-compare-grid">
                <div className="rule-compare-card rule-compare-card--do">
                  <div className="rule-compare-head">
                    <span className="rule-compare-icon" aria-hidden="true">✓</span>
                    <span>Nên viết trong bài thi</span>
                  </div>
                  <p className="rule-compare-body">{rule.doExample}</p>
                </div>

                <div className="rule-compare-card rule-compare-card--dont">
                  <div className="rule-compare-head">
                    <span className="rule-compare-icon" aria-hidden="true">✕</span>
                    <span>Cần tránh mất điểm oan</span>
                  </div>
                  <p className="rule-compare-body">{rule.dontExample}</p>
                </div>
              </div>
            </CollapsibleSection>
          ))}
        </div>
      </section>

      {/* ====================================================================
          04 · KỆ 9 ĐỀ ĐỌC HIỂU MẪU (TRUYỆN / THƠ / NLXH)
          ==================================================================== */}
      <section className="section-block" aria-labelledby="sec-exam-shelf">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">
              04 · Thực chiến {stats.examsCount} đề mẫu · {stats.examQuestionsCount} câu · 45,0 điểm
            </span>
            <h2 id="sec-exam-shelf">Kệ 9 Đề Đọc hiểu mẫu</h2>
          </div>
          <Link to="/de-mau" className="btn btn-secondary btn-sm">
            Vào Phòng Soi đề →
          </Link>
        </div>

        <div className="editorial-grid editorial-grid--3 home-exam-shelf">
          {examsByGroup.map(({ group, items }) => (
            <div key={group.id} className="paper-card shelf-group-card">
              <div className="shelf-group-head">
                <span className="shelf-group-name">
                  <span
                    className="shelf-group-dot"
                    data-tone={group.tone}
                    aria-hidden="true"
                  />
                  <span>{group.shortLabel}</span>
                </span>
                <span className="shelf-group-count font-mono">{items.length} đề</span>
              </div>

              <ul className="shelf-exam-list">
                {items.map((exam, idx) => {
                  const embeddedTopic = exam.questions
                    .map((q) => q.hasVietnameseTopic)
                    .find(Boolean);
                  const examProg = progress.exams[exam.id];
                  const isSelfGraded =
                    examProg?.selfGraded &&
                    (examProg.checkedSegmentIds?.length ?? 0) > 0;
                  const isViewed = Boolean(examProg?.viewed);

                  return (
                    <li key={exam.id}>
                      <Link to={`/de-mau/${exam.id}`} className="shelf-exam-row">
                        <div className="shelf-exam-top">
                          <span className="shelf-exam-code font-mono">Đề 0{idx + 1}</span>
                          {isSelfGraded ? (
                            <span className="shelf-exam-status shelf-exam-status--done font-mono">
                              ✓ {formatScoreVN(examProg.score)}
                            </span>
                          ) : isViewed ? (
                            <span className="shelf-exam-status shelf-exam-status--viewed">
                              Đã xem
                            </span>
                          ) : (
                            <span className="shelf-exam-status font-mono">
                              {exam.wordCount} chữ
                            </span>
                          )}
                        </div>

                        <span className="shelf-exam-title">{exam.title}</span>

                        <div className="shelf-exam-meta meta-inline">
                          <span>{exam.subGenre}</span>
                          {embeddedTopic && (
                            <>
                              <span className="meta-inline-sep" aria-hidden="true">·</span>
                              <span className="shelf-exam-topic">
                                TV: {VIETNAMESE_TOPIC_LABELS[embeddedTopic] ?? embeddedTopic}
                              </span>
                            </>
                          )}
                        </div>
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
