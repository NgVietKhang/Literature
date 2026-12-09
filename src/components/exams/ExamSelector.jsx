import { useMemo, useState } from 'react';
import { useExamTimer } from '../../hooks/useExamTimer.js';
import {
  EXAM_GROUP_META,
  VIETNAMESE_TOPIC_LABELS,
} from '../../utils/vietnameseText.js';
import SlideOverDrawer from '../ui/SlideOverDrawer.jsx';

const GROUP_ORDER = ['truyen', 'tho', 'nlxh'];
const GROUP_TAB_LABELS = {
  truyen: 'Truyện',
  tho: 'Thơ',
  nlxh: 'NLXH',
};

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
  const safe = Number.isFinite(points) ? points : 0;
  const fixed = Number.isInteger(safe * 10) ? safe.toFixed(1) : safe.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

/**
 * Thanh Ngữ cảnh Đề thi (Workspace Bar ~54px) + Ngăn kéo Chọn 9 Đề (SlideOverDrawer).
 * - Gọn 1 dòng trên Desktop: Nút chọn đề `Đề 01/09 · [Tên đề] ▾`, mũi tên ←/→,
 *   điểm tự chấm tổng `X,XX / 5,0đ`, nút `⏱ Thi thử 30p` và nút Tập trung.
 * - Ngăn kéo 3 tab nhóm (Truyện · Thơ · NLXH) giữ đủ tiểu thể loại, số chữ,
 *   chuyên đề Tiếng Việt lồng ghép và trạng thái đã xem / điểm tự chấm.
 */
export default function ExamSelector({
  exams,
  activeExam,
  examProgressMap = {},
  onSelectExam,
  focusMode = false,
  onToggleFocusMode,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [groupOverride, setGroupOverride] = useState(null);
  const timer = useExamTimer();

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
  const displayOrder = activeIndex >= 0 ? activeIndex + 1 : 1;
  const prevExam = activeIndex > 0 ? exams[activeIndex - 1] : null;
  const nextExam =
    activeIndex >= 0 && activeIndex < exams.length - 1
      ? exams[activeIndex + 1]
      : null;

  const activeGroupMeta = EXAM_GROUP_META[activeExam?.group];
  const activeProg = activeExam ? examProgressMap[activeExam.id] : null;
  const activeScore = activeProg?.score ?? 0;
  const activeCheckedCount = activeProg?.checkedSegmentIds?.length ?? 0;
  const totalSegmentsForActive = useMemo(
    () =>
      (activeExam?.questions ?? []).reduce(
        (sum, q) => sum + (q.rubricSegments?.length ?? 0),
        0,
      ),
    [activeExam],
  );

  const drawerSummary = useMemo(() => {
    let viewed = 0;
    let graded = 0;
    for (const exam of exams) {
      const entry = examProgressMap[exam.id];
      if (entry?.viewed) viewed += 1;
      if (entry?.selfGraded && (entry.checkedSegmentIds?.length ?? 0) > 0) {
        graded += 1;
      }
    }
    return { viewed, graded };
  }, [exams, examProgressMap]);

  const visibleExams = examsByGroup[visibleGroup] ?? [];

  const isFull30Running =
    timer.modeId === 'full-30' && timer.status === 'running';
  const isFull30Paused =
    timer.modeId === 'full-30' && timer.status === 'paused';

  const handleTimerClick = () => {
    if (isFull30Running) {
      timer.pause();
      return;
    }
    if (isFull30Paused) {
      timer.resume();
      return;
    }
    if (timer.modeId !== 'full-30') {
      timer.setMode('full-30');
    }
    timer.setFloatingCollapsed(false);
    timer.start();
  };

  const handleOpenDrawer = () => {
    setGroupOverride({
      forExamId: activeExam?.id ?? '',
      group: activeExam?.group ?? 'truyen',
    });
    setDrawerOpen(true);
  };

  const handlePickExam = (examId) => {
    setDrawerOpen(false);
    onSelectExam(examId);
  };

  const scoreTone =
    activeScore >= 4 ? 'jade' : activeCheckedCount > 0 ? 'ochre' : 'neutral';

  return (
    <>
      <section
        className="exams-workspace-bar"
        aria-label="Thanh ngữ cảnh đề thi Đọc hiểu"
      >
        <div className="exams-bar-left">
          <button
            type="button"
            className="exams-drawer-trigger"
            onClick={handleOpenDrawer}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            aria-controls="exams-catalog-drawer"
          >
            <span
              className="exams-group-dot"
              data-tone={activeGroupMeta?.tone ?? 'jade'}
              aria-hidden="true"
            />
            <span className="exams-trigger-index font-mono">
              Đề {String(displayOrder).padStart(2, '0')}/
              {String(exams.length).padStart(2, '0')}
            </span>
            <span className="exams-trigger-sep" aria-hidden="true">
              ·
            </span>
            <span className="exams-trigger-title">
              {activeExam?.title ?? 'Chọn đề mẫu'}
            </span>
            <svg
              className="exams-trigger-chevron"
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 8 4 4 4-4" />
            </svg>
          </button>

          <div className="exams-bar-arrows" aria-label="Chuyển nhanh đề trước / đề sau">
            <button
              type="button"
              className="btn-icon exams-arrow-btn"
              disabled={!prevExam}
              onClick={() => prevExam && onSelectExam(prevExam.id)}
              aria-label={
                prevExam ? `Đề trước: ${prevExam.title}` : 'Đang ở đề đầu tiên'
              }
              title={prevExam ? `Đề trước: ${prevExam.title}` : 'Đề đầu tiên'}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 5 7.5 10l5 5" />
              </svg>
            </button>
            <button
              type="button"
              className="btn-icon exams-arrow-btn"
              disabled={!nextExam}
              onClick={() => nextExam && onSelectExam(nextExam.id)}
              aria-label={
                nextExam ? `Đề sau: ${nextExam.title}` : 'Đang ở đề cuối cùng'
              }
              title={nextExam ? `Đề sau: ${nextExam.title}` : 'Đề cuối cùng'}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m7.5 5 5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>

        <div className="exams-bar-right">
          <div
            className="exams-score-chip font-mono"
            data-tone={scoreTone}
            title={`Tự chấm đề này: ${activeCheckedCount}/${totalSegmentsForActive} lớp ý đạt`}
            aria-label={`Điểm tự chấm đề này ${formatScoreVN(activeScore)} trên 5,0 điểm`}
          >
            <span className="exams-score-label">Tự chấm</span>
            <strong className="exams-score-value">
              {formatScoreVN(activeScore)} / 5,0đ
            </strong>
          </div>

          <button
            type="button"
            className="exams-action-btn"
            data-active={isFull30Running || isFull30Paused ? 'true' : 'false'}
            data-running={isFull30Running ? 'true' : 'false'}
            onClick={handleTimerClick}
            title={
              isFull30Running
                ? 'Tạm dừng đồng hồ thi thử 30 phút'
                : isFull30Paused
                  ? 'Tiếp tục đồng hồ thi thử 30 phút'
                  : 'Bắt đầu đồng hồ thi thử trọn đề 30 phút (4 chặng TP.HCM)'
            }
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="10" cy="11" r="6.5" />
              <path d="M10 7.5V11l2.4 1.4M8 2.5h4" />
            </svg>
            <span className={isFull30Running || isFull30Paused ? 'font-mono' : ''}>
              {isFull30Running
                ? timer.formattedRemaining
                : isFull30Paused
                  ? `▶ ${timer.formattedRemaining}`
                  : 'Thi thử 30p'}
            </span>
          </button>

          {onToggleFocusMode && (
            <button
              type="button"
              className="exams-action-btn exams-focus-btn"
              data-active={focusMode ? 'true' : 'false'}
              aria-pressed={focusMode}
              onClick={onToggleFocusMode}
              title="Bật/tắt Chế độ Tập trung ẩn thanh bên (Phím F)"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {focusMode ? (
                  <path d="M7 3v4H3m14 0h-4V3m0 14v-4h4M3 13h4v4" />
                ) : (
                  <path d="M3 7V3h4m6 0h4v4m0 6v4h-4M7 17H3v-4" />
                )}
              </svg>
              <span className="exams-focus-label">
                {focusMode ? 'Thoát Tập trung' : 'Tập trung'}
              </span>
            </button>
          )}
        </div>
      </section>

      <SlideOverDrawer
        id="exams-catalog-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Chọn đề Đọc hiểu mẫu"
        subtitle={`Đã xem ${drawerSummary.viewed}/${exams.length} đề · Tự chấm ${drawerSummary.graded}/${exams.length} đề`}
        side="left"
        size="md"
      >
        <div className="exams-drawer-content">
          <div
            className="exams-drawer-tabs"
            role="tablist"
            aria-label="Phân nhóm 9 đề mẫu theo thể loại"
          >
            {GROUP_ORDER.map((groupKey) => {
              const meta = EXAM_GROUP_META[groupKey];
              const groupList = examsByGroup[groupKey] ?? [];
              const isSelected = visibleGroup === groupKey;
              const containsActive = activeExam?.group === groupKey;

              return (
                <button
                  key={groupKey}
                  type="button"
                  role="tab"
                  id={`exam-drawer-tab-${groupKey}`}
                  aria-selected={isSelected}
                  aria-controls={`exam-drawer-panel-${groupKey}`}
                  className="exams-drawer-tab"
                  data-tone={meta.tone}
                  data-has-active={containsActive ? 'true' : 'false'}
                  title={meta.label}
                  onClick={() =>
                    setGroupOverride({
                      forExamId: activeExam?.id ?? '',
                      group: groupKey,
                    })
                  }
                >
                  <span
                    className="exams-group-dot"
                    data-tone={meta.tone}
                    aria-hidden="true"
                  />
                  <span>{GROUP_TAB_LABELS[groupKey] ?? meta.label}</span>
                  <span className="exams-drawer-tab-count font-mono">
                    {groupList.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`exam-drawer-panel-${visibleGroup}`}
            role="tabpanel"
            aria-labelledby={`exam-drawer-tab-${visibleGroup}`}
            className="exams-drawer-list"
          >
            {visibleExams.map((exam) => {
              const globalIdx = exams.findIndex((item) => item.id === exam.id) + 1;
              const isActive = exam.id === activeExam?.id;
              const embeddedTopics = getEmbeddedTopics(exam);
              const groupMeta = EXAM_GROUP_META[exam.group];
              const examProg = examProgressMap[exam.id];
              const isSelfGraded =
                examProg?.selfGraded &&
                (examProg.checkedSegmentIds?.length ?? 0) > 0;
              const isViewed = Boolean(examProg?.viewed);

              return (
                <button
                  key={exam.id}
                  type="button"
                  className="exams-drawer-item"
                  data-active={isActive ? 'true' : 'false'}
                  data-tone={groupMeta?.tone ?? 'jade'}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handlePickExam(exam.id)}
                >
                  <div className="exams-drawer-item-top">
                    <span className="exams-drawer-item-code font-mono">
                      Đề {String(globalIdx).padStart(2, '0')}
                    </span>
                    <div className="exams-drawer-item-status">
                      {isSelfGraded && (
                        <span className="exams-status-pill exams-status-pill--graded font-mono">
                          ✓ {formatScoreVN(examProg.score)}/5,0đ
                        </span>
                      )}
                      {isActive ? (
                        <span className="exams-status-pill exams-status-pill--active">
                          Đang soi
                        </span>
                      ) : !isSelfGraded && isViewed ? (
                        <span className="exams-status-pill exams-status-pill--viewed">
                          Đã xem
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <span className="exams-drawer-item-title">{exam.title}</span>
                  <span className="exams-drawer-item-subgenre">
                    {exam.subGenre}
                  </span>

                  <div className="exams-drawer-item-meta">
                    <span className="meta-inline">
                      <span>{exam.format === 'poem' ? 'Thơ' : 'Văn xuôi'}</span>
                      <span className="font-mono">{exam.wordCount} chữ</span>
                      <span className="font-mono">5 câu · 5,0đ</span>
                    </span>
                    {embeddedTopics.length > 0 && (
                      <div className="exams-drawer-topics">
                        {embeddedTopics.map((topic) => (
                          <span key={topic.id} className="exams-topic-tag">
                            TV: {topic.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </SlideOverDrawer>
    </>
  );
}
