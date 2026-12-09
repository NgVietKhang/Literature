/**
 * Tầng xuất dữ liệu trung tâm của ứng dụng.
 *
 * - Phase 0 → Phase 1: trỏ tới `fixtures/seedData.js` (`DATA_MODE = 'seed'`).
 * - Phase 2 (hiện tại): nối dữ liệu thật cho `overview.js`, 10 dạng Nhận biết (`lessonsNhanBiet.js`)
 *   và bộ thẻ lật Nhận biết (`flashcards.js`); giữ phần dữ liệu seed cho các nhóm Phase 3–7
 *   (Thông hiểu, Vận dụng, Tiếng Việt, Checklist, Ngân hàng bài tập, Đề mẫu) để app và validator
 *   hoạt động đồng bộ, bảo toàn toàn vẹn liên kết hai chiều.
 * - Phase 3 → Phase 7: tiếp tục thay thế dần phần seed còn lại tới `DATA_MODE = 'full'`.
 */

import {
  seedChecklist,
  seedExams,
  seedFlashcards,
  seedLessons,
  seedPracticeBank,
  seedVietnameseTopics,
} from './fixtures/seedData.js';
import { flashcards as phase2Flashcards } from './flashcards.js';
import { lessonsNhanBiet } from './lessonsNhanBiet.js';
import { overview as overviewData } from './overview.js';

export const DATA_MODE = 'phase-2';

// Cầu nối tạm thời giữ đối xứng liên kết hai chiều với đề seed `de-seed-01`
// (sẽ gỡ bỏ khi Phase 5–7 thay thế `seedExams` bằng bộ 9 đề mẫu hoàn chỉnh).
const SEED_EXAM_LESSON_BRIDGE = Object.freeze({
  'dang-01': ['de-seed-01'],
});

const hydratedNhanBietLessons = lessonsNhanBiet.map((lesson) => {
  const bridgedExamIds = SEED_EXAM_LESSON_BRIDGE[lesson.id];
  if (!bridgedExamIds) return lesson;
  return {
    ...lesson,
    relatedExamIds: Array.from(new Set([...lesson.relatedExamIds, ...bridgedExamIds])),
  };
});

// Giữ lại các dạng seed thuộc mức Thông hiểu & Vận dụng (Phase 3 chưa biên soạn)
const pendingSeedLessons = seedLessons.filter((lesson) => lesson.level !== 'nhan-biet');

export const overview = overviewData;
export const lessons = [...hydratedNhanBietLessons, ...pendingSeedLessons];
export const vietnameseTopics = seedVietnameseTopics;
export const exams = seedExams;
export const practiceBank = seedPracticeBank;
export const flashcards = [...phase2Flashcards, ...seedFlashcards];
export const checklist = seedChecklist;

export const dataset = {
  overview,
  lessons,
  vietnameseTopics,
  exams,
  practiceBank,
  flashcards,
  checklist,
};

export function getLessonById(id) {
  return lessons.find((item) => item.id === id) ?? null;
}

export function getExamById(id) {
  return exams.find((item) => item.id === id) ?? null;
}

export function getVietnameseTopicById(id) {
  return vietnameseTopics.find((item) => item.id === id) ?? null;
}

export function getDatasetStats() {
  return {
    mode: DATA_MODE,
    lessonsCount: lessons.length,
    vietnameseTopicsCount: vietnameseTopics.length,
    examsCount: exams.length,
    examQuestionsCount: exams.reduce((total, exam) => total + exam.questions.length, 0),
    quickQuizzesCount: practiceBank.quickQuizzes.length,
    errorFixCount: practiceBank.errorFixExercises.length,
    essayPromptsCount: practiceBank.essayPrompts.length,
    flashcardsCount: flashcards.length,
    checklistCount: checklist.length,
  };
}
