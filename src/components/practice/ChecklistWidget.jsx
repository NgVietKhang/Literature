import { useState } from 'react';
import { Link } from 'react-router-dom';
import { checklist } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';

export default function ChecklistWidget() {
  const { progress, toggleChecklistItem, resetChecklist } = useStudyProgress();
  const [expandedIds, setExpandedIds] = useState(() => new Set());

  const checkedCount = checklist.filter((item) =>
    Boolean(progress.checklist[item.id]),
  ).length;
  const allChecked = checkedCount === checklist.length;
  const progressPercent = Math.round((checkedCount / checklist.length) * 100);
  const allExpanded = expandedIds.size === checklist.length;

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(checklist.map((item) => item.id)));
    }
  };

  return (
    <section
      className="chk-section"
      aria-labelledby="cram-checklist-heading"
    >
      {/* Thanh tổng quan gọn 1 dòng */}
      <div className="chk-topbar">
        <div className="chk-topbar-left">
          <div className="meta-inline">
            <span className="meta-inline-item--ochre">Phút 27 → Phút 30</span>
            <span className="meta-inline-sep" aria-hidden="true">
              ·
            </span>
            <span>5 bước chống mất điểm oan</span>
          </div>
          <h2 id="cram-checklist-heading" className="chk-heading">
            Checklist 3 phút soát bài cuối giờ
          </h2>
        </div>

        <div className="chk-topbar-actions">
          <span
            className="practice-progress-chip font-mono"
            data-tone={allChecked ? 'jade' : 'ochre'}
          >
            {allChecked ? '✓ ' : ''}
            {checkedCount}/{checklist.length} bước
          </span>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={toggleExpandAll}
          >
            {allExpanded ? 'Thu gọn chi tiết' : 'Mở tất cả chi tiết'}
          </button>

          {checkedCount > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetChecklist}
            >
              ↻ Soát đề mới
            </button>
          )}
        </div>
      </div>

      {/* Thanh tiến độ mảnh */}
      <div
        className="chk-progress-track"
        role="progressbar"
        aria-label="Tiến độ soát bài 5 bước"
        aria-valuenow={checkedCount}
        aria-valuemin={0}
        aria-valuemax={checklist.length}
      >
        <div
          className="chk-progress-fill"
          data-complete={allChecked ? 'true' : 'false'}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {allChecked && (
        <div className="editorial-note editorial-note--jade" role="status">
          <div>
            <span className="editorial-note-label">
              Hoàn tất 5/5 bước soát bài!
            </span>
            Bài Đọc hiểu của bạn đã được rà kín lỗi trình bày, ngoặc kép, 3 lớp
            ý ba-rem, trọn câu Tiếng Việt và dung lượng Câu 5. Chuyển ngay sang
            phần Làm văn thật tự tin!
          </div>
        </div>
      )}

      {/* Danh sách 5 bước 2 tầng — quét trọn 5 bước trên 1 màn hình */}
      <ol className="chk-list">
        {checklist.map((item) => {
          const checked = Boolean(progress.checklist[item.id]);
          const isExpanded = expandedIds.has(item.id);
          const detailId = `chk-detail-${item.id}`;

          return (
            <li
              key={item.id}
              className="chk-row"
              data-checked={checked ? 'true' : 'false'}
              data-expanded={isExpanded ? 'true' : 'false'}
            >
              {/* Tầng 1: Checkbox + Số bước + Tiêu đề + Mẹo rà 30s + Nút mở chi tiết */}
              <div className="chk-row-main">
                <label className="chk-check-wrap">
                  <input
                    type="checkbox"
                    className="chk-checkbox"
                    checked={checked}
                    onChange={() => toggleChecklistItem(item.id)}
                  />
                  <span className="chk-order font-mono">0{item.order}</span>
                  <span className="chk-main-text">
                    <span className="chk-title">{item.title}</span>
                    <span className="chk-quick-tip">
                      <span className="chk-quick-label">Rà 30s:</span>{' '}
                      {item.quickCheck30s}
                    </span>
                  </span>
                </label>

                <button
                  type="button"
                  className="chk-expand-btn"
                  aria-expanded={isExpanded}
                  aria-controls={detailId}
                  onClick={() => toggleExpand(item.id)}
                >
                  <span>
                    {isExpanded
                      ? 'Thu gọn'
                      : 'Rủi ro & dạng liên quan'}
                  </span>
                  <svg
                    className="chk-expand-chevron"
                    width="14"
                    height="14"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 7.5 10 12.5 15 7.5" />
                  </svg>
                </button>
              </div>

              {/* Tầng 2: Rủi ro nếu bỏ sót & Dạng bài liên quan (mở rộng mượt khi cần) */}
              {isExpanded && (
                <div id={detailId} className="chk-row-details">
                  <div className="chk-risk-callout">
                    <span className="chk-risk-dot" aria-hidden="true" />
                    <div>
                      <strong className="chk-risk-label">
                        Rủi ro mất điểm nếu bỏ sót:
                      </strong>{' '}
                      <span>{item.riskIfSkipped}</span>
                    </div>
                  </div>

                  {item.relatedLessonIds?.length > 0 && (
                    <div className="chk-lesson-links">
                      <span className="chk-links-label">
                        Dạng bài liên quan:
                      </span>
                      {item.relatedLessonIds.map((lessonId) => (
                        <Link
                          key={lessonId}
                          to={`/dang-bai/${lessonId}`}
                          className="chk-lesson-chip font-mono"
                        >
                          {lessonId.replace('dang-', 'Dạng ')}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
