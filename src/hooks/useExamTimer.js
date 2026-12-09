import { useSyncExternalStore } from 'react';

const TIMER_STORAGE_KEY = 'literature12_tphcm_timer_v1';

export const EXAM_TIMER_MODES = Object.freeze({
  'full-30': {
    id: 'full-30',
    label: 'Thi trọn đề 30 phút (5 câu)',
    shortLabel: '30 phút • Trọn đề',
    durationSec: 30 * 60,
    stages: [
      {
        id: 'nb',
        label: 'Nhận biết',
        windowLabel: '0–7p',
        startSec: 0,
        endSec: 7 * 60,
        tone: 'jade',
        cue: 'Làm nhanh Câu 1–2 (1,0đ), trích nguyên văn trong ngoặc kép "...", hễ gặp "chính/chủ yếu" chỉ ghi 1 đáp án.',
      },
      {
        id: 'th',
        label: 'Thông hiểu',
        windowLabel: '7–19p',
        startSec: 7 * 60,
        endSec: 19 * 60,
        tone: 'ochre',
        cue: 'Xử lí Câu 3–4 (2,0đ): tách gạch đầu dòng đủ 3 lớp ý ba-rem; nếu có câu Tiếng Việt nhớ viết trọn câu sửa.',
      },
      {
        id: 'vd',
        label: 'Vận dụng Câu 5',
        windowLabel: '19–27p',
        startSec: 19 * 60,
        endSec: 27 * 60,
        tone: 'vermilion',
        cue: 'Tập trung Câu 5 (2,0đ): viết đoạn chuẩn 8–12 dòng, chốt lập trường ở câu 1, có phản đề nhẹ & hành động cụ thể.',
      },
      {
        id: 'review',
        label: 'Soát bài 3 phút',
        windowLabel: '27–30p',
        startSec: 27 * 60,
        endSec: 30 * 60,
        tone: 'vermilion',
        cue: '3 phút cuối giờ! Mở Checklist 5 bước soát lại đánh số câu, ngoặc kép và trọn câu sửa lỗi Tiếng Việt.',
      },
    ],
  },
  'essay-15': {
    id: 'essay-15',
    label: 'Luyện riêng Câu 5 (15 phút)',
    shortLabel: '15 phút • Câu 5',
    durationSec: 15 * 60,
    stages: [
      {
        id: 'outline',
        label: 'Lập dàn ý',
        windowLabel: '0–3p',
        startSec: 0,
        endSec: 3 * 60,
        tone: 'jade',
        cue: 'Chốt lập trường/1 thông điệp duy nhất, vạch nhanh 2 lí lẽ chính + hướng phản đề/chiều nghịch.',
      },
      {
        id: 'write',
        label: 'Viết đoạn 8–12 dòng',
        windowLabel: '3–12p',
        startSec: 3 * 60,
        endSec: 12 * 60,
        tone: 'ochre',
        cue: 'Triển khai mạch lạc với từ nối "Thứ nhất... Thứ hai... Tuy nhiên...", chốt hành động cụ thể của học sinh lớp 12.',
      },
      {
        id: 'polish',
        label: 'Soát & Tự chấm',
        windowLabel: '12–15p',
        startSec: 12 * 60,
        endSec: 15 * 60,
        tone: 'vermilion',
        cue: 'Kiểm tra dung lượng 8–12 dòng, rà lỗi chính tả/diễn đạt và đối chiếu từng bước ba-rem 2,0đ.',
      },
    ],
  },
});

export function formatTimerMMSS(totalSeconds) {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function resolveStageForElapsed(modeId, elapsedSec) {
  const mode = EXAM_TIMER_MODES[modeId] ?? EXAM_TIMER_MODES['full-30'];
  const clamped = Math.max(0, Math.min(elapsedSec, mode.durationSec));
  for (let i = 0; i < mode.stages.length; i += 1) {
    const stage = mode.stages[i];
    if (clamped < stage.endSec || i === mode.stages.length - 1) {
      return { stage, index: i };
    }
  }
  return { stage: mode.stages[0], index: 0 };
}

function createInitialTimerState(modeId = 'full-30') {
  const mode = EXAM_TIMER_MODES[modeId] ?? EXAM_TIMER_MODES['full-30'];
  return {
    modeId: mode.id,
    status: 'idle', // 'idle' | 'running' | 'paused' | 'finished'
    remainingSec: mode.durationSec,
    targetEndMs: null,
    floatingCollapsed: false,
    lastStageId: mode.stages[0].id,
    stageNotice: null,
  };
}

function loadTimerFromStorage() {
  if (typeof window === 'undefined') return createInitialTimerState();
  try {
    const raw = window.localStorage.getItem(TIMER_STORAGE_KEY);
    if (!raw) return createInitialTimerState();
    const parsed = JSON.parse(raw);
    const mode = EXAM_TIMER_MODES[parsed?.modeId] ?? EXAM_TIMER_MODES['full-30'];
    const status = parsed?.status;

    if (status === 'running' && Number.isFinite(parsed.targetEndMs)) {
      const diffSec = Math.max(0, (parsed.targetEndMs - Date.now()) / 1000);
      const elapsedSec = mode.durationSec - diffSec;
      const { stage } = resolveStageForElapsed(mode.id, elapsedSec);

      if (diffSec <= 0) {
        return {
          modeId: mode.id,
          status: 'finished',
          remainingSec: 0,
          targetEndMs: null,
          floatingCollapsed: Boolean(parsed.floatingCollapsed),
          lastStageId: mode.stages[mode.stages.length - 1].id,
          stageNotice: {
            id: 'finished',
            title: 'Hết giờ làm bài Đọc hiểu!',
            message:
              'Đã hoàn thành trọn khung thời gian. Hãy dừng bút và mở Checklist / Ba-rem để tự chấm điểm.',
            tone: 'vermilion',
          },
        };
      }

      return {
        modeId: mode.id,
        status: 'running',
        remainingSec: diffSec,
        targetEndMs: parsed.targetEndMs,
        floatingCollapsed: Boolean(parsed.floatingCollapsed),
        lastStageId: stage.id,
        stageNotice: null,
      };
    }

    if (status === 'paused' && Number.isFinite(parsed.remainingSec)) {
      const clampedRem = Math.max(
        1,
        Math.min(mode.durationSec, parsed.remainingSec),
      );
      const elapsedSec = mode.durationSec - clampedRem;
      const { stage } = resolveStageForElapsed(mode.id, elapsedSec);
      return {
        modeId: mode.id,
        status: 'paused',
        remainingSec: clampedRem,
        targetEndMs: null,
        floatingCollapsed: Boolean(parsed.floatingCollapsed),
        lastStageId: stage.id,
        stageNotice: null,
      };
    }

    if (status === 'finished') {
      return {
        modeId: mode.id,
        status: 'finished',
        remainingSec: 0,
        targetEndMs: null,
        floatingCollapsed: Boolean(parsed.floatingCollapsed),
        lastStageId: mode.stages[mode.stages.length - 1].id,
        stageNotice: null,
      };
    }

    return createInitialTimerState(mode.id);
  } catch {
    return createInitialTimerState();
  }
}

function saveTimerToStorage(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      TIMER_STORAGE_KEY,
      JSON.stringify({
        modeId: state.modeId,
        status: state.status,
        remainingSec: state.remainingSec,
        targetEndMs: state.targetEndMs,
        floatingCollapsed: state.floatingCollapsed,
      }),
    );
  } catch {
    // Bỏ qua lỗi trình duyệt
  }
}

let timerState = loadTimerFromStorage();
const listeners = new Set();
let intervalId = null;
let noticeTimeoutId = null;

function clearNoticeTimeout() {
  if (noticeTimeoutId !== null) {
    window.clearTimeout(noticeTimeoutId);
    noticeTimeoutId = null;
  }
}

function scheduleNoticeAutoDismiss(noticeId) {
  if (typeof window === 'undefined') return;
  clearNoticeTimeout();
  noticeTimeoutId = window.setTimeout(() => {
    if (timerState.stageNotice?.id === noticeId) {
      timerState = { ...timerState, stageNotice: null };
      emitTimerChange();
    }
    noticeTimeoutId = null;
  }, 7000);
}

function emitTimerChange() {
  for (const listener of listeners) {
    listener();
  }
}

function stopTicker() {
  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
}

function tick() {
  if (timerState.status !== 'running' || !timerState.targetEndMs) {
    stopTicker();
    return;
  }

  const mode = EXAM_TIMER_MODES[timerState.modeId] ?? EXAM_TIMER_MODES['full-30'];
  const nextRemaining = Math.max(0, (timerState.targetEndMs - Date.now()) / 1000);
  const prevDisplayed = Math.ceil(timerState.remainingSec);
  const nextDisplayed = Math.ceil(nextRemaining);

  if (nextRemaining <= 0) {
    stopTicker();
    clearNoticeTimeout();
    timerState = {
      ...timerState,
      status: 'finished',
      remainingSec: 0,
      targetEndMs: null,
      lastStageId: mode.stages[mode.stages.length - 1].id,
      stageNotice: {
        id: `done-${Date.now()}`,
        title: 'Hết giờ làm bài!',
        message:
          mode.id === 'full-30'
            ? 'Đã tròn 30 phút Đọc hiểu. Hãy chuyển sang phần Làm văn hoặc mở Checklist soát nhanh.'
            : 'Đã tròn 15 phút luyện Câu 5. Hãy mở bảng ba-rem 2,0đ để tự chấm bài viết của bạn.',
        tone: 'vermilion',
      },
    };
    saveTimerToStorage(timerState);
    emitTimerChange();
    return;
  }

  const elapsedSec = mode.durationSec - nextRemaining;
  const { stage } = resolveStageForElapsed(mode.id, elapsedSec);
  const stageChanged = stage.id !== timerState.lastStageId;

  if (nextDisplayed !== prevDisplayed || stageChanged) {
    const nextNoticeId = stageChanged ? `stage-${stage.id}-${Date.now()}` : null;
    timerState = {
      ...timerState,
      remainingSec: nextRemaining,
      lastStageId: stage.id,
      stageNotice: stageChanged
        ? {
            id: nextNoticeId,
            title: `Chuyển chặng: ${stage.label} (${stage.windowLabel})`,
            message: stage.cue,
            tone: stage.tone,
          }
        : timerState.stageNotice,
    };
    if (nextNoticeId) {
      scheduleNoticeAutoDismiss(nextNoticeId);
    }
    emitTimerChange();
  }
}

function ensureTicker() {
  if (typeof window === 'undefined') return;
  if (timerState.status === 'running' && intervalId === null) {
    intervalId = window.setInterval(tick, 250);
  }
}

if (typeof window !== 'undefined' && timerState.status === 'running') {
  ensureTicker();
}

function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return timerState;
}

export function setTimerMode(modeId) {
  if (!EXAM_TIMER_MODES[modeId]) return;
  stopTicker();
  clearNoticeTimeout();
  timerState = createInitialTimerState(modeId);
  saveTimerToStorage(timerState);
  emitTimerChange();
}

export function startTimer() {
  const mode = EXAM_TIMER_MODES[timerState.modeId] ?? EXAM_TIMER_MODES['full-30'];
  const baseRemaining =
    timerState.status === 'paused' && timerState.remainingSec > 0
      ? timerState.remainingSec
      : mode.durationSec;

  const targetEndMs = Date.now() + baseRemaining * 1000;
  const elapsedSec = mode.durationSec - baseRemaining;
  const { stage } = resolveStageForElapsed(mode.id, elapsedSec);
  const shouldAnnounceStart =
    timerState.status === 'idle' || timerState.status === 'finished';
  const startNoticeId = shouldAnnounceStart ? `start-${Date.now()}` : null;

  timerState = {
    ...timerState,
    status: 'running',
    remainingSec: baseRemaining,
    targetEndMs,
    lastStageId: stage.id,
    stageNotice: shouldAnnounceStart
      ? {
          id: startNoticeId,
          title: `Bắt đầu chặng 1: ${stage.label} (${stage.windowLabel})`,
          message: stage.cue,
          tone: stage.tone,
        }
      : timerState.stageNotice,
  };
  if (startNoticeId) {
    scheduleNoticeAutoDismiss(startNoticeId);
  }
  saveTimerToStorage(timerState);
  ensureTicker();
  emitTimerChange();
}

export function pauseTimer() {
  if (timerState.status !== 'running') return;
  const remainingSec = timerState.targetEndMs
    ? Math.max(0, (timerState.targetEndMs - Date.now()) / 1000)
    : timerState.remainingSec;

  stopTicker();
  timerState = {
    ...timerState,
    status: remainingSec <= 0 ? 'finished' : 'paused',
    remainingSec,
    targetEndMs: null,
  };
  saveTimerToStorage(timerState);
  emitTimerChange();
}

export function resetTimer() {
  stopTicker();
  clearNoticeTimeout();
  timerState = createInitialTimerState(timerState.modeId);
  saveTimerToStorage(timerState);
  emitTimerChange();
}

export function setFloatingCollapsed(collapsed) {
  timerState = {
    ...timerState,
    floatingCollapsed: Boolean(collapsed),
  };
  saveTimerToStorage(timerState);
  emitTimerChange();
}

export function dismissTimerNotice() {
  clearNoticeTimeout();
  if (!timerState.stageNotice) return;
  timerState = {
    ...timerState,
    stageNotice: null,
  };
  emitTimerChange();
}

/**
 * Hook đồng hồ đếm ngược 30 phút (hoặc 15 phút Câu 5) bền bỉ xuyên trang,
 * nhắc nhẹ theo 4 chặng chiến thuật của Sở GD&ĐT TP.HCM.
 */
export function useExamTimer() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const mode = EXAM_TIMER_MODES[state.modeId] ?? EXAM_TIMER_MODES['full-30'];
  const elapsedSec = Math.max(0, mode.durationSec - state.remainingSec);
  const { stage: currentStage, index: currentStageIndex } =
    resolveStageForElapsed(mode.id, elapsedSec);
  const progressPercent = Math.min(
    100,
    Math.max(0, (elapsedSec / mode.durationSec) * 100),
  );

  return {
    ...state,
    mode,
    durationSec: mode.durationSec,
    elapsedSec,
    currentStage,
    currentStageIndex,
    progressPercent,
    formattedRemaining: formatTimerMMSS(state.remainingSec),
    isActive: state.status !== 'idle',
    start: startTimer,
    pause: pauseTimer,
    resume: startTimer,
    reset: resetTimer,
    setMode: setTimerMode,
    setFloatingCollapsed,
    dismissNotice: dismissTimerNotice,
  };
}
