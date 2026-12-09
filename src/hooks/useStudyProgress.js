import { useSyncExternalStore } from 'react';
import {
  checklist,
  exams,
  flashcards,
  lessons,
  practiceBank,
} from '../data/index.js';

export const PROGRESS_STORAGE_KEY = 'literature12_tphcm_progress_v1';
const SCHEMA_VERSION = 1;

function roundPoints(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

export function createInitialProgress() {
  return {
    version: SCHEMA_VERSION,
    updatedAt: null,
    masteredLessons: [],
    flashcards: {},
    exams: {},
    essays: {},
    errorFixes: {},
    quizHistory: [],
    quizMistakeCounts: {},
    checklist: {},
  };
}

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

/**
 * Chuẩn hóa & lọc an toàn dữ liệu đọc từ localStorage hoặc tệp JSON sao lưu
 * để không bao giờ gây lỗi runtime khi người dùng nhập tệp cũ/thiếu trường.
 */
function sanitizeProgress(raw) {
  const base = createInitialProgress();
  if (!isPlainObject(raw)) return base;

  const validLessonIds = new Set(lessons.map((item) => item.id));
  const validCardIds = new Set(flashcards.map((item) => item.id));
  const validExamIds = new Set(exams.map((item) => item.id));
  const validEssayIds = new Set(practiceBank.essayPrompts.map((item) => item.id));
  const validErrorFixIds = new Set(
    practiceBank.errorFixExercises.map((item) => item.id),
  );
  const validChecklistIds = new Set(checklist.map((item) => item.id));

  const masteredLessons = Array.isArray(raw.masteredLessons)
    ? Array.from(
        new Set(
          raw.masteredLessons.filter(
            (id) => typeof id === 'string' && validLessonIds.has(id),
          ),
        ),
      )
    : [];

  const sanitizedFlashcards = {};
  if (isPlainObject(raw.flashcards)) {
    for (const [cardId, status] of Object.entries(raw.flashcards)) {
      if (
        validCardIds.has(cardId) &&
        (status === 'known' || status === 'review')
      ) {
        sanitizedFlashcards[cardId] = status;
      }
    }
  }

  const sanitizedExams = {};
  if (isPlainObject(raw.exams)) {
    for (const [examId, entry] of Object.entries(raw.exams)) {
      if (!validExamIds.has(examId) || !isPlainObject(entry)) continue;
      const checkedSegmentIds = Array.isArray(entry.checkedSegmentIds)
        ? Array.from(
            new Set(
              entry.checkedSegmentIds.filter((id) => typeof id === 'string'),
            ),
          )
        : [];
      const drafts = {};
      if (isPlainObject(entry.drafts)) {
        for (const [qNum, text] of Object.entries(entry.drafts)) {
          if (typeof text === 'string') {
            drafts[qNum] = text;
          }
        }
      }
      sanitizedExams[examId] = {
        viewed: Boolean(entry.viewed || checkedSegmentIds.length > 0),
        viewedAt: typeof entry.viewedAt === 'string' ? entry.viewedAt : null,
        selfGraded: Boolean(entry.selfGraded || checkedSegmentIds.length > 0),
        checkedSegmentIds,
        score: roundPoints(entry.score ?? 0),
        drafts,
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : null,
      };
    }
  }

  const sanitizedEssays = {};
  if (isPlainObject(raw.essays)) {
    for (const [essayId, entry] of Object.entries(raw.essays)) {
      if (!validEssayIds.has(essayId) || !isPlainObject(entry)) continue;
      const checkedStepIds = Array.isArray(entry.checkedStepIds)
        ? Array.from(
            new Set(
              entry.checkedStepIds.filter((id) => typeof id === 'string'),
            ),
          )
        : [];
      sanitizedEssays[essayId] = {
        draft: typeof entry.draft === 'string' ? entry.draft : '',
        checkedStepIds,
        score: roundPoints(entry.score ?? 0),
        wordCount: Number.isFinite(entry.wordCount) ? entry.wordCount : 0,
        estimatedLines: Number.isFinite(entry.estimatedLines)
          ? entry.estimatedLines
          : 0,
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : null,
      };
    }
  }

  const sanitizedErrorFixes = {};
  if (isPlainObject(raw.errorFixes)) {
    for (const [exerciseId, entry] of Object.entries(raw.errorFixes)) {
      if (!validErrorFixIds.has(exerciseId) || !isPlainObject(entry)) continue;
      const checkedCriteriaIndexes = Array.isArray(entry.checkedCriteriaIndexes)
        ? Array.from(
            new Set(
              entry.checkedCriteriaIndexes.filter(
                (idx) => Number.isInteger(idx) && idx >= 0,
              ),
            ),
          )
        : [];
      sanitizedErrorFixes[exerciseId] = {
        draft: typeof entry.draft === 'string' ? entry.draft : '',
        checkedCriteriaIndexes,
        completed: Boolean(entry.completed),
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : null,
      };
    }
  }

  const sanitizedQuizHistory = Array.isArray(raw.quizHistory)
    ? raw.quizHistory
        .filter((item) => isPlainObject(item) && Number.isFinite(item.total))
        .slice(0, 30)
        .map((item, idx) => ({
          id:
            typeof item.id === 'string'
              ? item.id
              : `quiz-${Date.now()}-${idx}`,
          date:
            typeof item.date === 'string'
              ? item.date
              : new Date().toISOString(),
          mode: typeof item.mode === 'string' ? item.mode : 'all',
          score: Number.isFinite(item.score) ? item.score : 0,
          total: Number.isFinite(item.total) ? item.total : 0,
          wrongItems: Array.isArray(item.wrongItems)
            ? item.wrongItems
                .filter((w) => isPlainObject(w) && typeof w.quizId === 'string')
                .map((w) => ({
                  quizId: w.quizId,
                  subCategory:
                    typeof w.subCategory === 'string' ? w.subCategory : '',
                  linkedLessonId:
                    typeof w.linkedLessonId === 'string'
                      ? w.linkedLessonId
                      : undefined,
                  vietnameseTopicId:
                    typeof w.vietnameseTopicId === 'string'
                      ? w.vietnameseTopicId
                      : undefined,
                }))
            : [],
        }))
    : [];

  const sanitizedQuizMistakeCounts = {};
  if (isPlainObject(raw.quizMistakeCounts)) {
    for (const [quizId, count] of Object.entries(raw.quizMistakeCounts)) {
      if (Number.isFinite(count) && count > 0) {
        sanitizedQuizMistakeCounts[quizId] = Math.floor(count);
      }
    }
  }

  const sanitizedChecklist = {};
  if (isPlainObject(raw.checklist)) {
    for (const [chkId, checked] of Object.entries(raw.checklist)) {
      if (validChecklistIds.has(chkId)) {
        sanitizedChecklist[chkId] = Boolean(checked);
      }
    }
  }

  return {
    version: SCHEMA_VERSION,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : null,
    masteredLessons,
    flashcards: sanitizedFlashcards,
    exams: sanitizedExams,
    essays: sanitizedEssays,
    errorFixes: sanitizedErrorFixes,
    quizHistory: sanitizedQuizHistory,
    quizMistakeCounts: sanitizedQuizMistakeCounts,
    checklist: sanitizedChecklist,
  };
}

function readFromStorage() {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw);
    return sanitizeProgress(parsed);
  } catch {
    return createInitialProgress();
  }
}

function writeToStorage(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Bỏ qua khi trình duyệt chặn storage hoặc hết dung lượng
  }
}

let currentState = readFromStorage();
const listeners = new Set();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function updateState(updater) {
  const nextDraft =
    typeof updater === 'function' ? updater(currentState) : updater;
  const nextState = {
    ...nextDraft,
    version: SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
  };
  currentState = nextState;
  writeToStorage(currentState);
  emitChange();
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === PROGRESS_STORAGE_KEY) {
      currentState = readFromStorage();
      emitChange();
    }
  });
}

function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return currentState;
}

/* --------------------------------------------------------------------------
   Các hành động cập nhật tiến độ tập trung
   -------------------------------------------------------------------------- */
export function toggleMasteredLesson(lessonId) {
  if (!lessonId) return;
  updateState((prev) => {
    const exists = prev.masteredLessons.includes(lessonId);
    const masteredLessons = exists
      ? prev.masteredLessons.filter((id) => id !== lessonId)
      : [...prev.masteredLessons, lessonId];
    return { ...prev, masteredLessons };
  });
}

export function setFlashcardStatus(cardId, status) {
  if (!cardId) return;
  updateState((prev) => {
    const nextFlashcards = { ...prev.flashcards };
    if (status === 'known' || status === 'review') {
      nextFlashcards[cardId] = status;
    } else {
      delete nextFlashcards[cardId];
    }
    return { ...prev, flashcards: nextFlashcards };
  });
}

export function markExamViewed(examId) {
  if (!examId) return;
  const existing = currentState.exams[examId];
  if (existing?.viewed) return;

  const now = new Date().toISOString();
  updateState((prev) => ({
    ...prev,
    exams: {
      ...prev.exams,
      [examId]: {
        viewed: true,
        viewedAt: now,
        selfGraded: prev.exams[examId]?.selfGraded ?? false,
        checkedSegmentIds: prev.exams[examId]?.checkedSegmentIds ?? [],
        score: prev.exams[examId]?.score ?? 0,
        drafts: prev.exams[examId]?.drafts ?? {},
        updatedAt: now,
      },
    },
  }));
}

export function toggleExamRubricSegment(examId, segmentId, allSegments = []) {
  if (!examId || !segmentId) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.exams[examId] ?? {
      viewed: true,
      viewedAt: now,
      selfGraded: false,
      checkedSegmentIds: [],
      score: 0,
      drafts: {},
    };
    const hasSeg = existing.checkedSegmentIds.includes(segmentId);
    const checkedSegmentIds = hasSeg
      ? existing.checkedSegmentIds.filter((id) => id !== segmentId)
      : [...existing.checkedSegmentIds, segmentId];

    const segmentPointsMap = new Map(
      allSegments.map((seg) => [seg.id, seg.points]),
    );
    const score = roundPoints(
      checkedSegmentIds.reduce(
        (sum, id) => sum + (segmentPointsMap.get(id) ?? 0),
        0,
      ),
    );

    return {
      ...prev,
      exams: {
        ...prev.exams,
        [examId]: {
          ...existing,
          viewed: true,
          viewedAt: existing.viewedAt ?? now,
          selfGraded: checkedSegmentIds.length > 0,
          checkedSegmentIds,
          score,
          updatedAt: now,
        },
      },
    };
  });
}

export function saveExamQuestionDraft(examId, questionNumber, draftText) {
  if (!examId || !questionNumber) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.exams[examId] ?? {
      viewed: true,
      viewedAt: now,
      selfGraded: false,
      checkedSegmentIds: [],
      score: 0,
      drafts: {},
    };
    return {
      ...prev,
      exams: {
        ...prev.exams,
        [examId]: {
          ...existing,
          viewed: true,
          viewedAt: existing.viewedAt ?? now,
          drafts: {
            ...(existing.drafts ?? {}),
            [String(questionNumber)]: draftText,
          },
          updatedAt: now,
        },
      },
    };
  });
}

export function resetExamSelfGrade(examId) {
  if (!examId) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.exams[examId];
    if (!existing) return prev;
    return {
      ...prev,
      exams: {
        ...prev.exams,
        [examId]: {
          ...existing,
          selfGraded: false,
          checkedSegmentIds: [],
          score: 0,
          updatedAt: now,
        },
      },
    };
  });
}

export function updateEssayDraft(
  essayId,
  draft,
  { wordCount = 0, estimatedLines = 0 } = {},
) {
  if (!essayId) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.essays[essayId] ?? {
      draft: '',
      checkedStepIds: [],
      score: 0,
      wordCount: 0,
      estimatedLines: 0,
    };
    return {
      ...prev,
      essays: {
        ...prev.essays,
        [essayId]: {
          ...existing,
          draft,
          wordCount,
          estimatedLines,
          updatedAt: now,
        },
      },
    };
  });
}

export function toggleEssayRubricStep(essayId, stepId, rubricSteps = []) {
  if (!essayId || !stepId) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.essays[essayId] ?? {
      draft: '',
      checkedStepIds: [],
      score: 0,
      wordCount: 0,
      estimatedLines: 0,
    };
    const exists = existing.checkedStepIds.includes(stepId);
    const checkedStepIds = exists
      ? existing.checkedStepIds.filter((id) => id !== stepId)
      : [...existing.checkedStepIds, stepId];

    const stepPointsMap = new Map(
      rubricSteps.map((step) => [step.id, step.points]),
    );
    const score = roundPoints(
      checkedStepIds.reduce(
        (sum, id) => sum + (stepPointsMap.get(id) ?? 0),
        0,
      ),
    );

    return {
      ...prev,
      essays: {
        ...prev.essays,
        [essayId]: {
          ...existing,
          checkedStepIds,
          score,
          updatedAt: now,
        },
      },
    };
  });
}

export function resetEssayProgress(essayId) {
  if (!essayId) return;
  updateState((prev) => {
    const nextEssays = { ...prev.essays };
    delete nextEssays[essayId];
    return { ...prev, essays: nextEssays };
  });
}

export function updateErrorFixDraft(exerciseId, draft) {
  if (!exerciseId) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.errorFixes[exerciseId] ?? {
      draft: '',
      checkedCriteriaIndexes: [],
      completed: false,
    };
    return {
      ...prev,
      errorFixes: {
        ...prev.errorFixes,
        [exerciseId]: {
          ...existing,
          draft,
          updatedAt: now,
        },
      },
    };
  });
}

export function toggleErrorFixCriterion(exerciseId, index, totalCriteria = 0) {
  if (!exerciseId || !Number.isInteger(index)) return;
  const now = new Date().toISOString();
  updateState((prev) => {
    const existing = prev.errorFixes[exerciseId] ?? {
      draft: '',
      checkedCriteriaIndexes: [],
      completed: false,
    };
    const exists = existing.checkedCriteriaIndexes.includes(index);
    const checkedCriteriaIndexes = exists
      ? existing.checkedCriteriaIndexes.filter((i) => i !== index)
      : [...existing.checkedCriteriaIndexes, index].sort((a, b) => a - b);

    const completed =
      totalCriteria > 0 && checkedCriteriaIndexes.length >= totalCriteria;

    return {
      ...prev,
      errorFixes: {
        ...prev.errorFixes,
        [exerciseId]: {
          ...existing,
          checkedCriteriaIndexes,
          completed,
          updatedAt: now,
        },
      },
    };
  });
}

export function resetErrorFixProgress(exerciseId) {
  if (!exerciseId) return;
  updateState((prev) => {
    const nextMap = { ...prev.errorFixes };
    delete nextMap[exerciseId];
    return { ...prev, errorFixes: nextMap };
  });
}

export function recordQuizSession({ mode = 'all', score = 0, total = 0, wrongItems = [] }) {
  const now = new Date().toISOString();
  const entry = {
    id: `qz-session-${Date.now()}`,
    date: now,
    mode,
    score,
    total,
    wrongItems,
  };
  updateState((prev) => {
    const nextMistakeCounts = { ...prev.quizMistakeCounts };
    for (const item of wrongItems) {
      if (item?.quizId) {
        nextMistakeCounts[item.quizId] =
          (nextMistakeCounts[item.quizId] ?? 0) + 1;
      }
    }
    return {
      ...prev,
      quizHistory: [entry, ...prev.quizHistory].slice(0, 30),
      quizMistakeCounts: nextMistakeCounts,
    };
  });
}

export function toggleChecklistItem(checkId) {
  if (!checkId) return;
  updateState((prev) => ({
    ...prev,
    checklist: {
      ...prev.checklist,
      [checkId]: !prev.checklist[checkId],
    },
  }));
}

export function resetChecklist() {
  updateState((prev) => ({
    ...prev,
    checklist: {},
  }));
}

export function exportProgressJson() {
  return JSON.stringify(currentState, null, 2);
}

export function importProgressJson(rawJson) {
  try {
    const parsed = JSON.parse(rawJson);
    if (!isPlainObject(parsed)) {
      return {
        ok: false,
        message: 'Tệp JSON không đúng cấu trúc đối tượng tiến độ học tập.',
      };
    }
    const sanitized = sanitizeProgress(parsed);
    updateState(sanitized);
    return {
      ok: true,
      message: `Đã khôi phục tiến độ: ${sanitized.masteredLessons.length}/20 dạng, ${
        Object.values(sanitized.flashcards).filter((v) => v === 'known').length
      }/${flashcards.length} flashcard, ${Object.keys(sanitized.exams).length}/${
        exams.length
      } đề mẫu.`,
    };
  } catch {
    return {
      ok: false,
      message: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại định dạng tệp sao lưu.',
    };
  }
}

export function resetAllProgress() {
  const fresh = createInitialProgress();
  currentState = fresh;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Bỏ qua lỗi trình duyệt
    }
  }
  emitChange();
}

export function computeProgressSummary(progress) {
  const masteredLessonsCount = progress.masteredLessons.length;
  const flashcardValues = Object.values(progress.flashcards);
  const knownFlashcardsCount = flashcardValues.filter((s) => s === 'known').length;
  const reviewFlashcardsCount = flashcardValues.filter((s) => s === 'review').length;

  const examEntries = Object.values(progress.exams);
  const viewedExamsCount = examEntries.filter((e) => e.viewed).length;
  const gradedExamsCount = examEntries.filter(
    (e) => e.selfGraded && e.checkedSegmentIds.length > 0,
  ).length;

  const essayEntries = Object.values(progress.essays);
  const draftedEssaysCount = essayEntries.filter(
    (e) => e.draft && e.draft.trim().length > 0,
  ).length;
  const gradedEssaysCount = essayEntries.filter(
    (e) => e.checkedStepIds.length > 0,
  ).length;

  const errorFixEntries = Object.values(progress.errorFixes);
  const completedErrorFixCount = errorFixEntries.filter((e) => e.completed).length;

  const checkedChecklistCount = checklist.filter(
    (item) => Boolean(progress.checklist[item.id]),
  ).length;

  const quizAttemptsCount = progress.quizHistory.length;
  const latestQuiz = progress.quizHistory[0] ?? null;

  // Tổng hợp phần trăm sẵn sàng thi (trọng số cân đối giữa 5 trụ cột ôn tập)
  const lessonsRatio = lessons.length > 0 ? masteredLessonsCount / lessons.length : 0;
  const flashcardsRatio =
    flashcards.length > 0 ? knownFlashcardsCount / flashcards.length : 0;
  const examsRatio =
    exams.length > 0
      ? (viewedExamsCount * 0.4 + gradedExamsCount * 0.6) / exams.length
      : 0;
  const essaysRatio =
    practiceBank.essayPrompts.length > 0
      ? Math.max(draftedEssaysCount * 0.5, gradedEssaysCount) /
        practiceBank.essayPrompts.length
      : 0;
  const errorFixRatio =
    practiceBank.errorFixExercises.length > 0
      ? completedErrorFixCount / practiceBank.errorFixExercises.length
      : 0;

  const overallPercent = Math.round(
    (lessonsRatio * 0.3 +
      examsRatio * 0.25 +
      flashcardsRatio * 0.2 +
      essaysRatio * 0.15 +
      errorFixRatio * 0.1) *
      100,
  );

  return {
    masteredLessonsCount,
    totalLessons: lessons.length,
    knownFlashcardsCount,
    reviewFlashcardsCount,
    totalFlashcards: flashcards.length,
    viewedExamsCount,
    gradedExamsCount,
    totalExams: exams.length,
    draftedEssaysCount,
    gradedEssaysCount,
    totalEssays: practiceBank.essayPrompts.length,
    completedErrorFixCount,
    totalErrorFix: practiceBank.errorFixExercises.length,
    checkedChecklistCount,
    totalChecklist: checklist.length,
    quizAttemptsCount,
    latestQuiz,
    overallPercent,
  };
}

/**
 * Hook quản lý tập trung toàn bộ tiến độ ôn tập Đọc hiểu Ngữ văn 12 trong `localStorage`
 * dưới 1 namespace duy nhất `literature12_tphcm_progress_v1`.
 */
export function useStudyProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const summary = computeProgressSummary(progress);

  return {
    progress,
    summary,
    isLessonMastered: (lessonId) => progress.masteredLessons.includes(lessonId),
    toggleMasteredLesson,
    setFlashcardStatus,
    markExamViewed,
    toggleExamRubricSegment,
    saveExamQuestionDraft,
    resetExamSelfGrade,
    updateEssayDraft,
    toggleEssayRubricStep,
    resetEssayProgress,
    updateErrorFixDraft,
    toggleErrorFixCriterion,
    resetErrorFixProgress,
    recordQuizSession,
    toggleChecklistItem,
    resetChecklist,
    exportProgressJson,
    importProgressJson,
    resetAllProgress,
  };
}
