import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const STAGE_META = {
  'stage-nb': {
    level: 'nhan-biet',
    shortLabel: 'Nhận biết',
    scoreChip: '1,0đ',
    tone: 'jade',
    to: '/dang-bai?level=nhan-biet',
    cta: (count) => `Ôn ${count} dạng Nhận biết`,
  },
  'stage-th': {
    level: 'thong-hieu',
    shortLabel: 'Thông hiểu',
    scoreChip: '2,0đ',
    tone: 'ochre',
    to: '/dang-bai?level=thong-hieu',
    cta: (count) => `Ôn ${count} dạng Thông hiểu`,
  },
  'stage-vd': {
    level: 'van-dung',
    shortLabel: 'Vận dụng',
    scoreChip: '2,0đ',
    tone: 'vermilion',
    to: '/dang-bai?level=van-dung',
    cta: (count) => `Ôn ${count} dạng Câu 5`,
  },
  'stage-review': {
    level: null,
    shortLabel: 'Checklist',
    scoreChip: 'Soát bài',
    tone: 'ink',
    to: '/on-cap-toc?tool=checklist',
    cta: () => 'Mở Checklist 3 phút',
  },
};

export default function ExamBlueprintSection({
  scoreStructure,
  timeAllocation,
  lessonsCountByLevel,
  totalLessonsCount,
}) {
  const [activeStageId, setActiveStageId] = useState(
    timeAllocation[0]?.id ?? 'stage-nb',
  );

  const tierByLevel = useMemo(() => {
    const map = new Map();
    for (const tier of scoreStructure) {
      map.set(tier.level, tier);
    }
    return map;
  }, [scoreStructure]);

  const stages = useMemo(() => {
    return timeAllocation.map((stage) => {
      const meta = STAGE_META[stage.id] ?? {
        level: null,
        shortLabel: stage.stage,
        scoreChip: `${stage.durationMin}p`,
        tone: 'ink',
        to: '/dang-bai',
        cta: () => 'Mở thư viện bài học',
      };
      const tier = meta.level ? tierByLevel.get(meta.level) ?? null : null;
      const lessonCount = meta.level ? lessonsCountByLevel[meta.level] ?? 0 : 0;
      return {
        ...stage,
        ...meta,
        tier,
        lessonCount,
      };
    });
  }, [timeAllocation, tierByLevel, lessonsCountByLevel]);

  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  return (
    <section className="section-block" aria-labelledby="sec-blueprint">
      <div className="section-heading">
        <div className="section-heading-left">
          <span className="section-kicker">01 · Cấu trúc 5,0 điểm &amp; Chiến thuật 30 phút</span>
          <h2 id="sec-blueprint">Bản đồ phân bổ 5,0 điểm trong 30 phút vàng</h2>
        </div>
        <Link to="/dang-bai" className="btn btn-ghost btn-sm">
          Trọn bộ {totalLessonsCount} dạng →
        </Link>
      </div>

      <div className="paper-card blueprint-card">
        {/* Thanh ngang tỷ lệ 4 chặng: 5p · 10p · 12p · 3p gắn liền điểm số */}
        <div
          className="blueprint-bar"
          role="tablist"
          aria-label="4 chặng phân bổ 5,0 điểm và 30 phút làm bài Đọc hiểu"
        >
          {stages.map((stage) => {
            const isSelected = stage.id === activeStage?.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`blueprint-tab-${stage.id}`}
                aria-selected={isSelected}
                aria-controls={`blueprint-panel-${stage.id}`}
                className="blueprint-segment"
                data-tone={stage.tone}
                data-active={isSelected ? 'true' : 'false'}
                style={{ '--stage-weight': stage.durationMin }}
                onClick={() => setActiveStageId(stage.id)}
              >
                <span className="blueprint-segment-name">{stage.shortLabel}</span>
                <span className="blueprint-segment-meta font-mono">
                  <span>{stage.durationMin}p</span>
                  <span className="blueprint-segment-sep" aria-hidden="true">·</span>
                  <span>{stage.scoreChip}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 1 khung chi tiết duy nhất cho chặng đang chọn */}
        {activeStage && (
          <div
            key={activeStage.id}
            id={`blueprint-panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`blueprint-tab-${activeStage.id}`}
            className="blueprint-panel panel-reveal"
            data-tone={activeStage.tone}
          >
            <div className="blueprint-panel-head">
              <div className="blueprint-panel-heading">
                <h3 className="blueprint-panel-title">{activeStage.stage}</h3>
                <div className="meta-inline">
                  {activeStage.tier ? (
                    <>
                      <span
                        className={`meta-inline-item meta-inline-item--${activeStage.tone}`}
                      >
                        {activeStage.tier.questionsRange}
                      </span>
                      <span className="meta-inline-sep" aria-hidden="true">·</span>
                      <span className="meta-inline-item font-mono">
                        {activeStage.tier.ratio} quỹ điểm
                      </span>
                      <span className="meta-inline-sep" aria-hidden="true">·</span>
                      <span className="meta-inline-item font-mono">
                        Phút {activeStage.startMin}–{activeStage.endMin} (linh hoạt {activeStage.tier.timeBudget})
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="meta-inline-item">5 hạng mục rà soát cuối giờ</span>
                      <span className="meta-inline-sep" aria-hidden="true">·</span>
                      <span className="meta-inline-item font-mono">
                        Phút {activeStage.startMin}–{activeStage.endMin} ({activeStage.durationMin} phút)
                      </span>
                    </>
                  )}
                </div>
              </div>

              <Link to={activeStage.to} className="btn btn-secondary btn-sm">
                {activeStage.cta(activeStage.lessonCount)} →
              </Link>
            </div>

            <div className="blueprint-panel-grid">
              <div className="blueprint-detail-col">
                <div className="blueprint-detail-label">Mục tiêu &amp; Trọng tâm chấm điểm</div>
                <p className="blueprint-detail-text">
                  {activeStage.tier ? activeStage.tier.goal : activeStage.target}
                </p>
                {activeStage.tier && (
                  <p className="blueprint-detail-sub">{activeStage.target}</p>
                )}
              </div>

              <div className="blueprint-detail-col blueprint-detail-col--tip">
                <div className="blueprint-detail-label">Mẹo chiến thuật phòng thi</div>
                <p className="blueprint-detail-text">{activeStage.tip}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
