/**
 * Tầng xuất dữ liệu trung tâm của ứng dụng.
 *
 * - Phase 0 → Phase 1: trỏ tới `fixtures/seedData.js` (`DATA_MODE = 'seed'`).
 * - Phase 2: nối dữ liệu thật cho `overview.js`, 10 dạng Nhận biết (`lessonsNhanBiet.js`)
 *   và bộ thẻ lật Nhận biết (`flashcards.js`).
 * - Phase 3 (hiện tại): nối trọn bộ 20/20 dạng câu hỏi thật (`lessonsNhanBiet.js` +
 *   `lessonsThongHieu.js` + `lessonsVanDung.js`) cùng bộ thẻ lật Nhận biết – Thông hiểu – Vận dụng;
 *   giữ phần dữ liệu seed cho Tiếng Việt, Checklist, Ngân hàng bài tập và Đề mẫu (Phase 4–7)
 *   với cầu nối đối xứng `de-seed-01`.
 * - Phase 4 → Phase 7: tiếp tục thay thế phần seed còn lại tới `DATA_MODE = 'full'`.
 */

import {
  seedChecklist,
  seedExams,
  seedFlashcards,
  seedPracticeBank,
  seedVietnameseTopics,
} from './fixtures/seedData.js';
import { flashcards as authoredFlashcards } from './flashcards.js';
import { lessonsNhanBiet } from './lessonsNhanBiet.js';
import { lessonsThongHieu } from './lessonsThongHieu.js';
import { lessonsVanDung } from './lessonsVanDung.js';
import { overview as overviewData } from './overview.js';

export const DATA_MODE = 'phase-3';

// Cầu nối tạm thời giữ đối xứng liên kết hai chiều với đề seed `de-seed-01`
// (sẽ gỡ bỏ khi Phase 5–7 thay thế `seedExams` bằng bộ 9 đề mẫu hoàn chỉnh).
const SEED_EXAM_LESSON_BRIDGE = Object.freeze({
  'dang-01': ['de-seed-01'],
  'dang-11': ['de-seed-01'],
  'dang-18': ['de-seed-01'],
});

const allAuthoredLessons = [...lessonsNhanBiet, ...lessonsThongHieu, ...lessonsVanDung];

const hydratedLessons = allAuthoredLessons.map((lesson) => {
  const bridgedExamIds = SEED_EXAM_LESSON_BRIDGE[lesson.id];
  if (!bridgedExamIds) return lesson;
  return {
    ...lesson,
    relatedExamIds: Array.from(new Set([...lesson.relatedExamIds, ...bridgedExamIds])),
  };
});

// Chỉ giữ lại thẻ seed thuộc chuyên đề Tiếng Việt (Phase 4 chưa biên soạn),
// bỏ thẻ seed `fc-seed-01` bị trùng Dạng 11 đã có đầy đủ trong `flashcards.js`.
const pendingSeedFlashcards = seedFlashcards.filter((card) => card.category === 'tieng-viet');

export const overview = overviewData;
export const lessons = hydratedLessons;
export const vietnameseTopics = seedVietnameseTopics;
export const exams = seedExams;
export const practiceBank = seedPracticeBank;
export const flashcards = [...authoredFlashcards, ...pendingSeedFlashcards];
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
