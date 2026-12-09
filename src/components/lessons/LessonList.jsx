import ScorePill from '../ui/ScorePill.jsx';
import {
  formatLessonNumber,
  GENRE_META,
  LEVEL_META,
} from '../../utils/vietnameseText.js';

/**
 * Danh sách chỉ mục 20 dạng câu hỏi (hỗ trợ nhóm theo mức độ hoặc phẳng khi lọc).
 */
export default function LessonList({
  lessons = [],
  activeLessonId,
  masteredLessonIds = [],
  groupByLevel = false,
  onSelectLesson,
  onResetFilters,
}) {
  if (lessons.length === 0) {
    return (
      <div className="paper-card lesson-list-empty" role="status">
        <h3>Không tìm thấy dạng câu hỏi phù hợp</h3>
        <p className="text-secondary">
          Thử đổi mức độ, bỏ chọn thể loại hoặc nhập từ khóa ngắn hơn (ví dụ:{' '}
          <em>bptt</em>, <em>ngoi ke</em>, <em>the tho</em>, <em>luan de</em>).
        </p>
        {onResetFilters && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onResetFilters}
          >
            Xem lại toàn bộ 20 dạng
          </button>
        )}
      </div>
    );
  }

  const masteredSet = new Set(masteredLessonIds);

  const sections = groupByLevel
    ? ['nhan-biet', 'thong-hieu', 'van-dung']
        .map((levelId) => ({
          id: levelId,
          title: `${LEVEL_META[levelId].label} • ${LEVEL_META[levelId].scoreLabel}`,
          items: lessons.filter((item) => item.level === levelId),
        }))
        .filter((sec) => sec.items.length > 0)
    : [{ id: 'flat', title: null, items: lessons }];

  return (
    <nav className="lesson-list-nav" aria-label="Danh sách dạng câu hỏi">
      {sections.map((section) => (
        <div key={section.id} className="lesson-list-section">
          {section.title && (
            <div className="lesson-list-group-header">
              <span>{section.title}</span>
              <span className="font-mono">{section.items.length}</span>
            </div>
          )}

          <ul className="lesson-list">
            {section.items.map((lesson) => {
              const isActive = lesson.id === activeLessonId;
              const isMastered = masteredSet.has(lesson.id);
              const genreMeta = GENRE_META[lesson.genre] ?? GENRE_META.chung;
              return (
                <li key={lesson.id}>
                  <button
                    type="button"
                    className="lesson-list-item"
                    data-active={isActive ? 'true' : 'false'}
                    data-mastered={isMastered ? 'true' : 'false'}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => onSelectLesson(lesson.id)}
                  >
                    <span className="lesson-list-num font-mono">
                      {isMastered ? '✓' : formatLessonNumber(lesson.number)}
                    </span>
                    <span className="lesson-list-body">
                      <span className="lesson-list-title">{lesson.title}</span>
                      <span className="lesson-list-meta">
                        <ScorePill
                          points={lesson.targetScore}
                          tone={lesson.level}
                          size="sm"
                        />
                        <span className="lesson-list-tag">{genreMeta.label}</span>
                        <span className="lesson-list-tag font-mono">
                          {lesson.relatedExamIds.length} đề
                        </span>
                        {isMastered && (
                          <span className="mastery-mini-badge mastery-mini-badge--done">
                            Đã nắm vững
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
