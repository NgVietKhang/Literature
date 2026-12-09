import {
  formatLessonNumber,
  GENRE_META,
  LEVEL_META,
} from '../../utils/vietnameseText.js';

const LEVEL_TONE_CLASS = {
  'nhan-biet': 'meta-inline-item--jade',
  'thong-hieu': 'meta-inline-item--ochre',
  'van-dung': 'meta-inline-item--vermilion',
};

/**
 * Danh sách chỉ mục 20 dạng câu hỏi tinh gọn (Warm Editorial 2.0):
 * Dùng 1 dòng .meta-inline sạch thay cho nhiều badge chồng chéo.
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
      <div className="lesson-list-empty" role="status">
        <p className="lesson-list-empty-title">Không tìm thấy dạng phù hợp</p>
        <p className="lesson-list-empty-desc">
          Thử đổi mức độ, bỏ lọc thể loại hoặc tìm từ ngắn hơn (ví dụ: <em>ngoi ke</em>,{' '}
          <em>bptt</em>, <em>the tho</em>).
        </p>
        {onResetFilters && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onResetFilters}
          >
            Hiện đủ 20 dạng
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
          title: `${LEVEL_META[levelId].label} · ${LEVEL_META[levelId].scoreLabel}`,
          items: lessons.filter((item) => item.level === levelId),
        }))
        .filter((sec) => sec.items.length > 0)
    : [{ id: 'flat', title: null, items: lessons }];

  return (
    <nav className="lesson-list-nav" aria-label="Danh sách 20 dạng câu hỏi">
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
              const levelMeta = LEVEL_META[lesson.level];
              const toneClass = LEVEL_TONE_CLASS[lesson.level] ?? '';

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
                      <span className="meta-inline lesson-list-meta">
                        <span className={`font-mono ${toneClass}`}>
                          {lesson.targetScore}
                        </span>
                        <span className="meta-inline-sep" aria-hidden="true">
                          ·
                        </span>
                        <span>{genreMeta.label}</span>
                        {!groupByLevel && levelMeta && (
                          <>
                            <span className="meta-inline-sep" aria-hidden="true">
                              ·
                            </span>
                            <span>{levelMeta.label}</span>
                          </>
                        )}
                        {lesson.relatedExamIds.length > 0 && (
                          <>
                            <span className="meta-inline-sep" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono">
                              {lesson.relatedExamIds.length} đề
                            </span>
                          </>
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
