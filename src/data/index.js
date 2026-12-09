/**
 * Tầng xuất dữ liệu trung tâm của ứng dụng.
 *
 * - Phase 0 → Phase 1: trỏ tới `fixtures/seedData.js` (`DATA_MODE = 'seed'`).
 * - Phase 2: nối dữ liệu thật cho `overview.js`, 10 dạng Nhận biết (`lessonsNhanBiet.js`)
 *   và bộ thẻ lật Nhận biết (`flashcards.js`).
 * - Phase 3: nối trọn bộ 20/20 dạng câu hỏi thật (`lessonsNhanBiet.js` +
 *   `lessonsThongHieu.js` + `lessonsVanDung.js`) cùng bộ thẻ lật Nhận biết – Thông hiểu – Vận dụng.
 * - Phase 4 (hiện tại): nối trọn bộ dữ liệu thật cho 4 Chuyên đề Tiếng Việt (`vietnameseTopics.js`),
 *   Checklist 3 phút (`checklist.js`), Ngân hàng Luyện tập & Xưởng Câu 5 (`practiceBank.js`) và
 *   toàn bộ bộ thẻ lật (`flashcards.js`, đã gồm `flashcardsTiengViet`); chỉ còn giữ tạm `seedExams`
 *   cùng cầu nối đối xứng `de-seed-01` cho tới Phase 5–7.
 * - Phase 5 → Phase 7: thay thế `seedExams` bằng bộ 9 đề mẫu hoàn chỉnh tới `DATA_MODE = 'full'`.
 */

import { checklist as checklistData } from './checklist.js';
import { seedExams } from './fixtures/seedData.js';
import { flashcards as authoredFlashcards } from './flashcards.js';
import { lessonsNhanBiet } from './lessonsNhanBiet.js';
import { lessonsThongHieu } from './lessonsThongHieu.js';
import { lessonsVanDung } from './lessonsVanDung.js';
import { overview as overviewData } from './overview.js';
import { practiceBank as practiceBankData } from './practiceBank.js';
import { vietnameseTopics as authoredVietnameseTopics } from './vietnameseTopics.js';

export const DATA_MODE = 'phase-4';

// Cầu nối tạm thời giữ đối xứng liên kết hai chiều với đề seed `de-seed-01`
// (sẽ gỡ bỏ khi Phase 5–7 thay thế `seedExams` bằng bộ 9 đề mẫu hoàn chỉnh).
const SEED_EXAM_LESSON_BRIDGE = Object.freeze({
  'dang-01': ['de-seed-01'],
  'dang-11': ['de-seed-01'],
  'dang-18': ['de-seed-01'],
});

const SEED_EXAM_TOPIC_BRIDGE = Object.freeze({
  'noi-mia': ['de-seed-01'],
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

const hydratedVietnameseTopics = authoredVietnameseTopics.map((topic) => {
  const bridgedExamIds = SEED_EXAM_TOPIC_BRIDGE[topic.id];
  if (!bridgedExamIds) return topic;
  return {
    ...topic,
    relatedExamIds: Array.from(new Set([...topic.relatedExamIds, ...bridgedExamIds])),
  };
});

export const overview = overviewData;
export const lessons = hydratedLessons;
export const vietnameseTopics = hydratedVietnameseTopics;
export const exams = seedExams;
export const practiceBank = practiceBankData;
export const flashcards = authoredFlashcards;
export const checklist = checklistData;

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
