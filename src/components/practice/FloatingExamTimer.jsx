import { Link, useLocation } from 'react-router-dom';
import { useExamTimer } from '../../hooks/useExamTimer.js';

/**
 * Thanh đồng hồ đếm ngược thu gọn nổi ở góc màn hình khi người dùng đang chạy đồng hồ
 * và di chuyển giữa các trang (Phòng Soi đề, Phòng Luyện tập, Thư viện 20 Dạng...).
 */
export default function FloatingExamTimer() {
  const timer = useExamTimer();
  const { pathname } = useLocation();

  // Chỉ hiện thanh nổi khi đồng hồ đang hoạt động (running / paused / finished)
  if (!timer.isActive) return null;

  const isOnCramPage = pathname.startsWith('/on-cap-toc');

  return (
    <aside
      className="floating-timer"
      data-status={timer.status}
      data-collapsed={timer.floatingCollapsed ? 'true' : 'false'}
      data-tone={timer.currentStage.tone}
      aria-label="Đồng hồ thi thử đang chạy"
    >
      {/* Nhắc nhẹ khi chuyển sang chặng chiến thuật mới */}
      {timer.stageNotice && !isOnCramPage && (
        <div className="floating-timer-notice" role="status">
          <span className="floating-timer-notice-dot" aria-hidden="true" />
          <div className="floating-timer-notice-body">
            <strong>{timer.stageNotice.title}</strong>
            <span>{timer.stageNotice.message}</span>
          </div>
          <button
            type="button"
            className="floating-timer-icon-btn"
            onClick={timer.dismissNotice}
            aria-label="Đóng nhắc nhở chuyển chặng"
          >
            ✕
          </button>
        </div>
      )}

      <div className="floating-timer-capsule">
        <div className="floating-timer-bar">
          <span
            className="floating-timer-dot"
            data-running={timer.status === 'running' ? 'true' : 'false'}
            aria-hidden="true"
          />

          <span className="floating-timer-time font-mono">
            {timer.formattedRemaining}
          </span>

          {!timer.floatingCollapsed && (
            <div className="floating-timer-meta">
              <span className="floating-timer-stage">
                {timer.currentStage.label}
              </span>
            </div>
          )}

          <div className="floating-timer-actions">
            {timer.status === 'running' ? (
              <button
                type="button"
                className="floating-timer-icon-btn"
                onClick={timer.pause}
                title="Tạm dừng đồng hồ"
                aria-label="Tạm dừng đồng hồ"
              >
                ❚❚
              </button>
            ) : timer.status === 'paused' ? (
              <button
                type="button"
                className="floating-timer-icon-btn"
                onClick={timer.resume}
                title="Tiếp tục đồng hồ"
                aria-label="Tiếp tục đồng hồ"
              >
                ▶
              </button>
            ) : (
              <button
                type="button"
                className="floating-timer-icon-btn"
                onClick={timer.reset}
                title="Đặt lại đồng hồ"
                aria-label="Đặt lại đồng hồ"
              >
                ↺
              </button>
            )}

            {!isOnCramPage && !timer.floatingCollapsed && (
              <Link
                to="/on-cap-toc?tool=timer"
                className="floating-timer-link"
                title="Mở bảng điều khiển đồng hồ & Checklist 3 phút"
              >
                Đồng hồ
              </Link>
            )}

            <button
              type="button"
              className="floating-timer-icon-btn"
              onClick={() => timer.setFloatingCollapsed(!timer.floatingCollapsed)}
              title={
                timer.floatingCollapsed
                  ? 'Mở rộng thanh đồng hồ'
                  : 'Thu gọn thanh đồng hồ'
              }
              aria-label={
                timer.floatingCollapsed
                  ? 'Mở rộng thanh đồng hồ'
                  : 'Thu gọn thanh đồng hồ'
              }
            >
              {timer.floatingCollapsed ? '↗' : '–'}
            </button>

            {timer.status !== 'running' && (
              <button
                type="button"
                className="floating-timer-icon-btn"
                onClick={timer.reset}
                title="Tắt thanh đồng hồ"
                aria-label="Tắt thanh đồng hồ"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Thanh tiến độ mảnh sát mép đáy viên thuốc */}
        <div className="floating-timer-progress" aria-hidden="true">
          <div
            className="floating-timer-progress-fill"
            style={{ width: `${timer.progressPercent}%` }}
          />
        </div>
      </div>
    </aside>
  );
}
