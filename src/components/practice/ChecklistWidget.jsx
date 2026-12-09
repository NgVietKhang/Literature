import { Link } from 'react-router-dom';
import { checklist } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import ProgressRing from '../ui/ProgressRing.jsx';
import ScorePill from '../ui/ScorePill.jsx';

export default function ChecklistWidget() {
  const { progress, toggleChecklistItem, resetChecklist } = useStudyProgress();

  const checkedCount = checklist.filter(
    (item) => Boolean(progress.checklist[item.id]),
  ).length;
  const allChecked = checkedCount === checklist.length;

  return (
    <section
      className="paper-card checklist-section editorial-stack"
      aria-labelledby="cram-checklist-heading"
    >
      <div className="flashcard-header">
        <div>
          <span className="section-kicker">
            Phút 27 → Phút 30 • 5 bước chống mất điểm oan
          </span>
          <h2 id="cram-checklist-heading" className="practice-panel-title">
            Checklist 3 phút soát bài cuối giờ
          </h2>
        </div>

        <div className="checklist-head-right">
          <ProgressRing
            value={checkedCount}
            max={checklist.length}
            size={54}
            strokeWidth={4.5}
            tone={allChecked ? 'jade' : 'vermilion'}
            displayValue={`${checkedCount}/${checklist.length}`}
            label={allChecked ? 'Sẵn sàng nộp bài!' : 'Đã soát'}
            sublabel="Tick trực tiếp khi làm đề"
          />
          {checkedCount > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetChecklist}
            >
              ↻ Reset cho đề mới
            </button>
          )}
        </div>
      </div>

      {allChecked && (
        <div className="editorial-note editorial-note--jade" role="status">
          <div>
            <span className="editorial-note-label">Hoàn tất 5/5 bước soát bài!</span>
            Bài Đọc hiểu của bạn đã được rà kín lỗi trình bày, ngoặc kép, 3 lớp ý ba-rem, trọn câu
            Tiếng Việt và dung lượng Câu 5. Chuyển ngay sang phần Làm văn thật tự tin!
          </div>
        </div>
      )}

      <ol className="checklist-list">
        {checklist.map((item) => {
          const checked = Boolean(progress.checklist[item.id]);
          return (
            <li
              key={item.id}
              className="checklist-card"
              data-checked={checked ? 'true' : 'false'}
            >
              <label className="checklist-card-trigger">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleChecklistItem(item.id)}
                />
                <span className="checklist-order font-mono">0{item.order}</span>
                <span className="checklist-title-wrap">
                  <span className="checklist-title">{item.title}</span>
                  <ScorePill
                    label={checked ? '✓ Đã soát' : '30 giây'}
                    tone={checked ? 'jade' : 'vermilion'}
                    size="sm"
                  />
                </span>
              </label>

              <div className="checklist-card-details">
                <div className="checklist-detail-box checklist-detail-box--risk">
                  <span className="checklist-detail-label">Rủi ro mất điểm nếu quên:</span>
                  <p>{item.riskIfSkipped}</p>
                </div>

                <div className="checklist-detail-box checklist-detail-box--tip">
                  <span className="checklist-detail-label">Mẹo rà nhanh trong 30 giây:</span>
                  <p>{item.quickCheck30s}</p>
                </div>

                {item.relatedLessonIds?.length > 0 && (
                  <div className="checklist-lesson-links">
                    <span className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                      Dạng liên quan:
                    </span>
                    {item.relatedLessonIds.map((lessonId) => (
                      <Link
                        key={lessonId}
                        to={`/dang-bai/${lessonId}`}
                        className="matrix-exam-chip font-mono"
                      >
                        {lessonId.replace('dang-', 'D')}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
