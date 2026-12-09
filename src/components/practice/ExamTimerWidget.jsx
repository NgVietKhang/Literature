import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EXAM_TIMER_MODES, useExamTimer } from '../../hooks/useExamTimer.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import ScorePill from '../ui/ScorePill.jsx';

export default function ExamTimerWidget() {
  const timer = useExamTimer();
  const {
    summary,
    exportProgressJson,
    importProgressJson,
    resetAllProgress,
  } = useStudyProgress();

  const fileInputRef = useRef(null);
  const [backupFeedback, setBackupFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadJson = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ngu-van-12-tphcm-progress-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setBackupFeedback({
      ok: true,
      message: `Đã tải tệp sao lưu (${a.download}).`,
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportProgressJson());
      setBackupFeedback({
        ok: true,
        message: 'Đã sao chép dữ liệu tiến độ vào bộ nhớ tạm.',
      });
    } catch {
      setBackupFeedback({
        ok: false,
        message:
          'Trình duyệt không cho phép sao chép tự động — bạn hãy dùng nút Tải tệp sao lưu.',
      });
    }
  };

  const handleImportFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importProgressJson(String(reader.result ?? ''));
      setBackupFeedback(result);
    };
    reader.onerror = () => {
      setBackupFeedback({
        ok: false,
        message: 'Không thể đọc tệp vừa chọn.',
      });
    };
    reader.readAsText(file, 'utf-8');
    event.target.value = '';
  };

  const handleConfirmReset = () => {
    resetAllProgress();
    setConfirmReset(false);
    setBackupFeedback({
      ok: true,
      message: 'Đã đặt lại toàn bộ tiến độ học tập về trạng thái ban đầu.',
    });
  };

  const quickPracticeLink =
    timer.modeId === 'essay-15'
      ? { to: '/luyen-tap?tab=essay', label: 'Mở Xưởng viết Câu 5 →' }
      : { to: '/de-mau', label: 'Mở Phòng Soi đề mẫu →' };

  return (
    <div className="cram-timer-grid">
      {/* Cột 1: Bảng điều khiển đồng hồ thi thử 30 phút / 15 phút */}
      <section
        className="paper-card tmr-card"
        aria-labelledby="cram-timer-heading"
      >
        <div className="tmr-head">
          <div>
            <span className="tmr-kicker">
              Chạy bền bỉ xuyên suốt mọi trang học
            </span>
            <h2 id="cram-timer-heading" className="tmr-title">
              Đồng hồ thi thử 30p / 15p
            </h2>
          </div>
          <ScorePill
            label={
              timer.status === 'running'
                ? 'Đang chạy'
                : timer.status === 'paused'
                  ? 'Tạm dừng'
                  : timer.status === 'finished'
                    ? 'Hết giờ'
                    : 'Sẵn sàng'
            }
            tone={
              timer.status === 'running'
                ? 'jade'
                : timer.status === 'finished'
                  ? 'vermilion'
                  : 'neutral'
            }
            size="sm"
          />
        </div>

        {/* Bộ chọn chế độ 30p hoặc 15p */}
        <div
          className="segmented-tabs segmented-tabs--full tmr-mode-tabs"
          role="tablist"
          aria-label="Chọn chế độ đồng hồ"
        >
          {Object.values(EXAM_TIMER_MODES).map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={timer.modeId === mode.id}
              className="segmented-tab"
              onClick={() => timer.setMode(mode.id)}
            >
              {mode.shortLabel}
            </button>
          ))}
        </div>

        {/* Màn hình đếm ngược sắc nét + Thanh timeline chặng theo tỷ lệ thời gian */}
        <div className="tmr-readout" data-status={timer.status}>
          <div className="tmr-clock-row">
            <div className="tmr-clock font-mono" aria-live="off">
              {timer.formattedRemaining}
            </div>
            <div className="tmr-stage-summary">
              <span
                className={`meta-inline-item--${timer.currentStage.tone} tmr-stage-name`}
              >
                {timer.currentStage.label}
              </span>
              <span className="font-mono tmr-stage-window">
                {timer.currentStage.windowLabel}
              </span>
            </div>
          </div>

          <p className="tmr-stage-cue">{timer.currentStage.cue}</p>

          {/* Thanh tiến trình mảnh */}
          <div className="tmr-progress-track" aria-hidden="true">
            <div
              className="tmr-progress-fill"
              data-status={timer.status}
              style={{ width: `${timer.progressPercent}%` }}
            />
          </div>

          {/* Thanh timeline các chặng chiến thuật */}
          <div
            className="tmr-timeline"
            data-count={timer.mode.stages.length}
            aria-label="Các chặng chiến thuật"
          >
            {timer.mode.stages.map((stage, idx) => {
              const isCurrent = idx === timer.currentStageIndex && timer.isActive;
              const isPassed = timer.elapsedSec >= stage.endSec;

              return (
                <div
                  key={stage.id}
                  className="tmr-timeline-seg"
                  data-current={isCurrent ? 'true' : 'false'}
                  data-passed={isPassed ? 'true' : 'false'}
                  data-tone={stage.tone}
                >
                  <span className="tmr-timeline-window font-mono">
                    {stage.windowLabel}
                  </span>
                  <span className="tmr-timeline-label">{stage.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nhắc nhẹ chuyển chặng */}
        {timer.stageNotice && (
          <div
            className="editorial-note editorial-note--ochre tmr-notice"
            role="status"
          >
            <div className="tmr-notice-body">
              <span className="editorial-note-label">
                {timer.stageNotice.title}:
              </span>
              {timer.stageNotice.message}
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={timer.dismissNotice}
              aria-label="Đóng thông báo nhắc chặng"
            >
              ✕
            </button>
          </div>
        )}

        {/* Nút điều khiển đồng hồ */}
        <div className="tmr-controls">
          {timer.status === 'running' ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={timer.pause}
            >
              ❚❚ Tạm dừng
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={timer.start}
            >
              ▶ {timer.status === 'paused' ? 'Tiếp tục đếm' : 'Bắt đầu bấm giờ'}
            </button>
          )}

          <button
            type="button"
            className="btn btn-secondary"
            disabled={timer.status === 'idle'}
            onClick={timer.reset}
          >
            ↺ Đặt lại
          </button>

          <Link to={quickPracticeLink.to} className="btn btn-ghost btn-sm">
            {quickPracticeLink.label}
          </Link>
        </div>

        <p className="tmr-footnote">
          Khi bấm chạy, đồng hồ thu gọn sẽ nổi nhẹ ở góc dưới để bạn thoải mái
          chuyển sang <strong>Phòng Soi đề mẫu</strong> hay{' '}
          <strong>Xưởng viết Câu 5</strong> mà không bị ngắt quãng.
        </p>
      </section>

      {/* Cột 2: Sao lưu & Quản lý tiến độ học (không chứa từ ngữ kỹ thuật) */}
      <section
        className="paper-card bkp-card"
        aria-labelledby="cram-backup-heading"
      >
        <div className="tmr-head">
          <div>
            <span className="tmr-kicker">Lưu tự động trên trình duyệt này</span>
            <h2 id="cram-backup-heading" className="tmr-title">
              Sao lưu &amp; Quản lý tiến độ
            </h2>
          </div>
          <ScorePill
            label="Hoàn thành"
            points={`${summary.overallPercent}%`}
            tone="jade"
            size="sm"
          />
        </div>

        <p className="bkp-desc">
          Tiến độ học tập được lưu tự động trên trình duyệt này. Bạn có thể tải
          tệp sao lưu để chuyển sang máy tính hoặc điện thoại khác bất cứ lúc
          nào.
        </p>

        <div className="bkp-stats-grid">
          <div className="bkp-stat-cell">
            <span className="font-mono bkp-stat-val">
              {summary.masteredLessonsCount}/{summary.totalLessons}
            </span>
            <span className="bkp-stat-lbl">Dạng đã nắm vững</span>
          </div>
          <div className="bkp-stat-cell">
            <span className="font-mono bkp-stat-val">
              {summary.knownFlashcardsCount}/{summary.totalFlashcards}
            </span>
            <span className="bkp-stat-lbl">Flashcard đã thuộc</span>
          </div>
          <div className="bkp-stat-cell">
            <span className="font-mono bkp-stat-val">
              {summary.viewedExamsCount}/{summary.totalExams}
            </span>
            <span className="bkp-stat-lbl">
              Đề đã soi ({summary.gradedExamsCount} tự chấm)
            </span>
          </div>
          <div className="bkp-stat-cell">
            <span className="font-mono bkp-stat-val">
              {summary.draftedEssaysCount}/{summary.totalEssays}
            </span>
            <span className="bkp-stat-lbl">
              Câu 5 ({summary.gradedEssaysCount} đã chấm)
            </span>
          </div>
          <div className="bkp-stat-cell">
            <span className="font-mono bkp-stat-val">
              {summary.completedErrorFixCount}/{summary.totalErrorFix}
            </span>
            <span className="bkp-stat-lbl">Bài sửa lỗi đạt chuẩn</span>
          </div>
          <div className="bkp-stat-cell">
            <span className="font-mono bkp-stat-val">
              {summary.quizAttemptsCount} lượt
            </span>
            <span className="bkp-stat-lbl">
              Checklist: {summary.checkedChecklistCount}/{summary.totalChecklist}
            </span>
          </div>
        </div>

        <div className="bkp-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleDownloadJson}
          >
            ↓ Tải tệp sao lưu
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopyJson}
          >
            Sao chép dữ liệu
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            ↑ Khôi phục từ tệp
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
            aria-label="Chọn tệp sao lưu tiến độ"
          />
        </div>

        {backupFeedback && (
          <div
            className={`editorial-note ${
              backupFeedback.ok ? 'editorial-note--jade' : ''
            }`}
            role="status"
          >
            <div>
              <span className="editorial-note-label">
                {backupFeedback.ok ? 'Thành công:' : 'Lưu ý:'}
              </span>
              {backupFeedback.message}
            </div>
          </div>
        )}

        <div className="bkp-danger-zone">
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm bkp-reset-trigger"
              onClick={() => setConfirmReset(true)}
            >
              Xóa toàn bộ tiến độ để bắt đầu lại…
            </button>
          ) : (
            <div className="bkp-confirm-box" role="alert">
              <span>
                Bạn chắc chắn muốn xóa toàn bộ tiến độ, bài nháp Câu 5 và điểm
                tự chấm trên trình duyệt này?
              </span>
              <div className="bkp-confirm-btns">
                <button
                  type="button"
                  className="btn btn-sm bkp-confirm-danger"
                  onClick={handleConfirmReset}
                >
                  Xác nhận xóa hết
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Hủy
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
