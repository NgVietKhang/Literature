const LEVEL_OPTIONS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nhan-biet', label: 'Nhận biết' },
  { id: 'thong-hieu', label: 'Thông hiểu' },
  { id: 'van-dung', label: 'Vận dụng' },
];

const GENRE_OPTIONS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'truyen', label: 'Truyện' },
  { id: 'tho', label: 'Thơ' },
  { id: 'nlxh', label: 'NLXH' },
  { id: 'chung', label: 'Chung' },
];

/**
 * Thanh lọc kết hợp Mức độ × Thể loại × Tìm kiếm từ khóa tiếng Việt không dấu/có dấu.
 */
export default function LessonFilterBar({
  level,
  genre,
  query,
  levelCounts,
  genreCounts,
  matchedCount,
  totalCount,
  onLevelChange,
  onGenreChange,
  onQueryChange,
  onReset,
}) {
  const hasActiveFilters = level !== 'all' || genre !== 'all' || query.trim() !== '';

  return (
    <section
      className="paper-card lesson-filter-bar"
      aria-label="Bộ lọc và tìm kiếm 20 dạng câu hỏi"
    >
      <div className="lesson-filter-top">
        <label className="lesson-search-field" htmlFor="lesson-search-input">
          <svg
            className="lesson-search-icon"
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.75" />
            <path d="m13.5 13.5 3.25 3.25" />
          </svg>
          <input
            id="lesson-search-input"
            type="search"
            className="lesson-search-input"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Tìm không dấu hoặc có dấu: ngoi ke, the tho, bptt, luan de, cau 5..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="lesson-search-clear"
              onClick={() => onQueryChange('')}
              aria-label="Xóa từ khóa tìm kiếm"
            >
              ×
            </button>
          )}
        </label>

        <div className="lesson-filter-summary">
          <span className="meta-tag font-mono" aria-live="polite">
            {matchedCount}/{totalCount} dạng
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onReset}
            >
              Đặt lại lọc
            </button>
          )}
        </div>
      </div>

      <div className="lesson-filter-rows">
        <div className="lesson-filter-group" role="group" aria-label="Lọc theo mức độ nhận thức">
          <span className="lesson-filter-label">Mức độ</span>
          <div className="filter-chip-row">
            {LEVEL_OPTIONS.map((opt) => {
              const active = level === opt.id;
              const count = levelCounts?.[opt.id];
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="filter-chip"
                  data-tone={opt.id === 'all' ? 'neutral' : opt.id}
                  aria-pressed={active}
                  onClick={() => onLevelChange(opt.id)}
                >
                  <span>{opt.label}</span>
                  {typeof count === 'number' && (
                    <span className="filter-chip-count font-mono">{count}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lesson-filter-group" role="group" aria-label="Lọc theo nhóm thể loại">
          <span className="lesson-filter-label">Thể loại</span>
          <div className="filter-chip-row">
            {GENRE_OPTIONS.map((opt) => {
              const active = genre === opt.id;
              const count = genreCounts?.[opt.id];
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="filter-chip"
                  data-tone="neutral"
                  aria-pressed={active}
                  onClick={() => onGenreChange(opt.id)}
                >
                  <span>{opt.label}</span>
                  {typeof count === 'number' && (
                    <span className="filter-chip-count font-mono">{count}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
