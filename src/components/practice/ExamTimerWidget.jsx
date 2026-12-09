import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  EXAM_TIMER_MODES,
  useExamTimer,
} from '../../hooks/useExamTimer.js';
import {
  PROGRESS_STORAGE_KEY,
  useStudyProgress,
} from '../../hooks/useStudyProgress.js';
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
      message: `Đã tải tệp sao lưu JSON (${a.download}).`,
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportProgressJson());
      setBackupFeedback({
        ok: true,
        message: 'Đã sao chép toàn bộ JSON tiến độ vào bộ nhớ tạm.',
      });
    } catch {
      setBackupFeedback({
        ok: false,
        message: 'Trình duyệt không cho phép sao chép tự động — hãy dùng nút Tải tệp JSON.',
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

  return (
    <div className="editorial-grid editorial-grid--2 cram-tools-grid">
      {/* Bảng điều khiển đồng hồ thi thử 30 phút / 15 phút */}
      <section className="paper-card timer-widget editorial-stack" aria-labelledby="cram-timer-heading">
        <div className="formula-step-head">
          <div>
            <span className="section-kicker">Đồng hồ chạy bền bỉ xuyên mọi trang</span>
            <h2 id="cram-timer-heading" className="practice-panel-title">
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

        {/* Chọn chế độ 30p hoặc 15p */}
        <div className="timer-mode-switch" role="tablist" aria-label="Chọn chế độ đồng hồ">
          {Object.values(EXAM_TIMER_MODES).map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={timer.modeId === mode.id}
              className="practice-mode-pill"
              data-active={timer.modeId === mode.id ? 'true' : 'false'}
              onClick={() => timer.setMode(mode.id)}
            >
              {mode.shortLabel}
            </button>
          ))}
        </div>

        {/* Màn hình đếm ngược chính */}
        <div className="timer-readout-card" data-status={timer.status}>
          <div className="timer-clock font-mono" aria-live="off">
            {timer.formattedRemaining}
          </div>

          <div className="timer-stage-active">
            <ScorePill
              label={`${timer.currentStage.label} (${timer.currentStage.windowLabel})`}
              tone={timer.currentStage.tone}
              size="sm"
            />
            <p className="timer-stage-cue">{timer.currentStage.cue}</p>
          </div>

          {/* Thanh tiến trình theo các chặng */}
          <div className="timer-progress-track" aria-hidden="true">
            <div
              className="timer-progress-fill"
              style={{ width: `${timer.progressPercent}%` }}
            />
          </div>

          {/* Các chặng chiến thuật */}
          <div className="timer-stages-list">
            {timer.mode.stages.map((stage, idx) => {
              const isCurrent = idx === timer.currentStageIndex && timer.isActive;
              const isPassed = timer.elapsedSec >= stage.endSec;
              return (
                <div
                  key={stage.id}
                  className="timer-stage-pill"
                  data-current={isCurrent ? 'true' : 'false'}
                  data-passed={isPassed ? 'true' : 'false'}
                >
                  <span className="font-mono">{stage.windowLabel}</span>
                  <span>{stage.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nhắc nhẹ chuyển chặng */}
        {timer.stageNotice && (
          <div className="editorial-note editorial-note--ochre timer-notice-banner" role="status">
            <div style={{ flex: 1 }}>
              <span className="editorial-note-label">{timer.stageNotice.title}:</span>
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
        <div className="timer-controls-row">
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

          <Link to="/de-mau" className="btn btn-ghost btn-sm">
            Mở Phòng Soi đề mẫu →
          </Link>
        </div>

        <p className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
          Khi bấm chạy, thanh đồng hồ thu gọn sẽ tự động nổi ở góc dưới màn hình để bạn thoải mái
          chuyển sang <strong>Phòng Soi đề mẫu</strong> hay <strong>Xưởng viết Câu 5</strong> mà
          không bị ngắt quãng.
        </p>
      </section>

      {/* Khu vực Sao lưu JSON & Quản lý tiến độ localStorage */}
      <section className="paper-card backup-widget editorial-stack" aria-labelledby="cram-backup-heading">
        <div className="formula-step-head">
          <div>
            <span className="section-kicker">
              Namespace: <code>{PROGRESS_STORAGE_KEY}</code>
            </span>
            <h2 id="cram-backup-heading" className="practice-panel-title">
              Sao lưu &amp; Quản lý tiến độ học
            </h2>
          </div>
          <ScorePill
            label="Tổng tiến độ"
            points={`${summary.overallPercent}%`}
            tone="jade"
            size="sm"
          />
        </div>

        <div className="backup-stats-grid">
          <div className="backup-stat-cell">
            <span className="font-mono backup-stat-val">
              {summary.masteredLessonsCount}/{summary.totalLessons}
            </span>
            <span className="backup-stat-lbl">Dạng đã nắm vững</span>
          </div>
          <div className="backup-stat-cell">
            <span className="font-mono backup-stat-val">
              {summary.knownFlashcardsCount}/{summary.totalFlashcards}
            </span>
            <span className="backup-stat-lbl">Flashcard đã thuộc</span>
          </div>
          <div className="backup-stat-cell">
            <span className="font-mono backup-stat-val">
              {summary.viewedExamsCount}/{summary.totalExams}
            </span>
            <span className="backup-stat-lbl">
              Đề đã soi ({summary.gradedExamsCount} tự chấm)
            </span>
          </div>
          <div className="backup-stat-cell">
            <span className="font-mono backup-stat-val">
              {summary.draftedEssaysCount}/{summary.totalEssays}
            </span>
            <span className="backup-stat-lbl">
              Xưởng Câu 5 ({summary.gradedEssaysCount} đã chấm)
            </span>
          </div>
          <div className="backup-stat-cell">
            <span className="font-mono backup-stat-val">
              {summary.completedErrorFixCount}/{summary.totalErrorFix}
            </span>
            <span className="backup-stat-lbl">Bài sửa lỗi đạt chuẩn</span>
          </div>
          <div className="backup-stat-cell">
            <span className="font-mono backup-stat-val">
              {summary.quizAttemptsCount} lượt
            </span>
            <span className="backup-stat-lbl">
              Checklist: {summary.checkedChecklistCount}/{summary.totalChecklist}
            </span>
          </div>
        </div>

        <div className="backup-actions-group">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleDownloadJson}
          >
            ↓ Xuất sao lưu JSON
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopyJson}
          >
            Sao chép JSON
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            ↑ Nhập tệp sao lưu JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
            aria-label="Chọn tệp sao lưu tiến độ JSON"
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

        <div className="backup-danger-zone">
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm backup-reset-trigger"
              onClick={() => setConfirmReset(true)}
            >
              Đặt lại toàn bộ tiến độ cục bộ…
            </button>
          ) : (
            <div className="backup-confirm-box" role="alert">
              <span>
                Bạn chắc chắn muốn xóa sạch toàn bộ tiến độ, nháp Câu 5 và điểm tự chấm trên trình
                duyệt này?
              </span>
              <div className="backup-confirm-btns">
                <button
                  type="button"
                  className="btn btn-sm backup-confirm-danger"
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
