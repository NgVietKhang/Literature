import { useMemo, useState } from 'react';
import {
  EXAM_GROUP_META,
  VIETNAMESE_TOPIC_LABELS,
} from '../../utils/vietnameseText.js';
import ScorePill from '../ui/ScorePill.jsx';

const GROUP_ORDER = ['truyen', 'tho', 'nlxh'];

function getEmbeddedTopics(exam) {
  const seen = new Set();
  const topics = [];
  for (const q of exam.questions ?? []) {
    if (q.hasVietnameseTopic && !seen.has(q.hasVietnameseTopic)) {
      seen.add(q.hasVietnameseTopic);
      topics.push({
        id: q.hasVietnameseTopic,
        label: VIETNAMESE_TOPIC_LABELS[q.hasVietnameseTopic] ?? q.hasVietnameseTopic,
      });
    }
  }
  return topics;
}

function formatScoreVN(points) {
  const fixed = Number.isInteger(points * 10)
    ? points.toFixed(1)
    : points.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

/**
 * Bộ chọn nhanh 9 đề Đọc hiểu mẫu phân theo 3 nhóm (Truyện / Thơ / NLXH).
 * Hiển thị tiểu thể loại, số chữ (<= 700), chuyên đề Tiếng Việt lồng ghép và trạng thái đã xem / đã tự chấm.
 */
export default function ExamSelector({
  exams,
  activeExam,
  examProgressMap = {},
  onSelectExam,
}) {
  const [groupOverride, setGroupOverride] = useState(null);

  const visibleGroup =
    groupOverride && groupOverride.forExamId === activeExam?.id
      ? groupOverride.group
      : (activeExam?.group ?? 'truyen');

  const examsByGroup = useMemo(() => {
    const map = { truyen: [], tho: [], nlxh: [] };
    for (const exam of exams) {
      if (map[exam.group]) {
        map[exam.group].push(exam);
      }
    }
    return map;
  }, [exams]);

  const activeIndex = exams.findIndex((item) => item.id === activeExam?.id);
  const prevExam = activeIndex > 0 ? exams[activeIndex - 1] : null;
  const nextExam =
    activeIndex >= 0 && activeIndex < exams.length - 1
      ? exams[activeIndex + 1]
      : null;

  const visibleExams = examsByGroup[visibleGroup] ?? [];

  const handleGroupTabClick = (groupKey) => {
    setGroupOverride({ forExamId: activeExam?.id ?? '', group: groupKey });
  };

  return (
    <section className="paper-card exam-selector" aria-label="Bộ chọn nhanh 9 đề Đọc hiểu mẫu">
      <div className="exam-selector-top">
        <div
          className="exam-group-tabs"
          role="tablist"
          aria-label="Phân nhóm 9 đề mẫu theo thể loại"
        >
          {GROUP_ORDER.map((groupKey) => {
            const meta = EXAM_GROUP_META[groupKey];
            const groupList = examsByGroup[groupKey] ?? [];
            const isTabSelected = visibleGroup === groupKey;
            const containsActiveExam = activeExam?.group === groupKey;

            return (
              <button
                key={groupKey}
                type="button"
                role="tab"
                id={`exam-group-tab-${groupKey}`}
                aria-selected={isTabSelected}
                aria-controls={`exam-group-panel-${groupKey}`}
                className="exam-group-tab"
                data-tone={meta.tone}
                data-has-active={containsActiveExam ? 'true' : 'false'}
                onClick={() => handleGroupTabClick(groupKey)}
              >
                <span className="exam-group-tab-dot" aria-hidden="true" />
                <span className="exam-group-tab-label">{meta.label}</span>
                <span className="exam-group-tab-count font-mono">{groupList.length} đề</span>
              </button>
            );
          })}
        </div>

        <div className="exam-selector-pager" aria-label="Chuyển nhanh giữa 9 đề mẫu">
          <span className="exam-pager-status font-mono">
            Đề {activeIndex >= 0 ? activeIndex + 1 : 1}/{exams.length}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!prevExam}
            onClick={() => prevExam && onSelectExam(prevExam.id)}
            aria-label={prevExam ? `Chuyển về đề trước: ${prevExam.title}` : 'Đang ở đề đầu tiên'}
            title={prevExam ? prevExam.title : 'Đề đầu tiên'}
          >
            ← Đề trước
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!nextExam}
            onClick={() => nextExam && onSelectExam(nextExam.id)}
            aria-label={nextExam ? `Chuyển sang đề tiếp theo: ${nextExam.title}` : 'Đang ở đề cuối cùng'}
            title={nextExam ? nextExam.title : 'Đề cuối cùng'}
          >
            Đề sau →
          </button>
        </div>
      </div>

      <div
        id={`exam-group-panel-${visibleGroup}`}
        role="tabpanel"
        aria-labelledby={`exam-group-tab-${visibleGroup}`}
        className="exam-selector-grid"
      >
        {visibleExams.map((exam, idx) => {
          const isActive = exam.id === activeExam?.id;
          const embeddedTopics = getEmbeddedTopics(exam);
          const groupMeta = EXAM_GROUP_META[exam.group];
          const examProg = examProgressMap[exam.id];
          const isSelfGraded =
            examProg?.selfGraded && (examProg.checkedSegmentIds?.length ?? 0) > 0;
          const isViewed = Boolean(examProg?.viewed);

          return (
            <button
              key={exam.id}
              type="button"
              className="exam-selector-card"
              data-active={isActive ? 'true' : 'false'}
              data-tone={groupMeta?.tone ?? 'jade'}
              aria-pressed={isActive}
              onClick={() => onSelectExam(exam.id)}
            >
              <div className="exam-card-head">
                <div className="exam-card-code-wrap">
                  <span className="exam-card-code font-mono">
                    Đề {String(idx + 1).padStart(2, '0')} • {exam.id}
                  </span>
                </div>
                {isActive ? (
                  <ScorePill label="Đang soi" tone="vermilion" size="sm" />
                ) : isSelfGraded ? (
                  <span className="mastery-mini-badge mastery-mini-badge--done font-mono">
                    ✓ {formatScoreVN(examProg.score)}/5,0đ
                  </span>
                ) : isViewed ? (
                  <span className="mastery-mini-badge mastery-mini-badge--viewed">
                    Đã xem
                  </span>
                ) : (
                  <span className="exam-card-words font-mono">
                    {exam.wordCount} chữ
                  </span>
                )}
              </div>

              <span className="exam-card-title">{exam.title}</span>
              <span className="exam-card-subgenre">{exam.subGenre}</span>

              <div className="exam-card-footer">
                <span className="exam-card-meta-chip font-mono">
                  {exam.format === 'poem' ? 'Thơ' : 'Văn xuôi'} • {exam.wordCount} chữ
                </span>
                {isActive && isSelfGraded && (
                  <span className="mastery-mini-badge mastery-mini-badge--done font-mono">
                    Tự chấm: {formatScoreVN(examProg.score)}/5,0đ
                  </span>
                )}
                {embeddedTopics.length > 0 ? (
                  embeddedTopics.map((topic) => (
                    <span key={topic.id} className="exam-topic-badge">
                      TV: {topic.label}
                    </span>
                  ))
                ) : (
                  <span className="exam-card-meta-chip font-mono">5 câu • 5,0đ</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
