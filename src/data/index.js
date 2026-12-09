/**
 * Tầng xuất dữ liệu trung tâm của ứng dụng.
 *
 * - Phase 0 → Phase 1: trỏ tới `fixtures/seedData.js` (`DATA_MODE = 'seed'`).
 * - Phase 2 → Phase 7: chuyển dần từng nhóm sang dữ liệu nội dung hoàn chỉnh
 *   (`overview.js`, `lessons*.js`, `vietnameseTopics.js`, `exams*.js`, `practiceBank.js`, `flashcards.js`, `checklist.js`).
 */

import {
  seedChecklist,
  seedExams,
  seedFlashcards,
  seedLessons,
  seedOverview,
  seedPracticeBank,
  seedVietnameseTopics,
} from './fixtures/seedData.js';

export const DATA_MODE = 'seed';

export const overview = seedOverview;
export const lessons = seedLessons;
export const vietnameseTopics = seedVietnameseTopics;
export const exams = seedExams;
export const practiceBank = seedPracticeBank;
export const flashcards = seedFlashcards;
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
