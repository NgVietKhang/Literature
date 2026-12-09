/**
 * Tầng xuất dữ liệu trung tâm của ứng dụng.
 *
 * - Phase 0 → Phase 1: trỏ tới `fixtures/seedData.js` (`DATA_MODE = 'seed'`).
 * - Phase 2: nối dữ liệu thật cho `overview.js`, 10 dạng Nhận biết (`lessonsNhanBiet.js`)
 *   và bộ thẻ lật Nhận biết (`flashcards.js`).
 * - Phase 3: nối trọn bộ 20/20 dạng câu hỏi thật (`lessonsNhanBiet.js` +
 *   `lessonsThongHieu.js` + `lessonsVanDung.js`) cùng bộ thẻ lật Nhận biết – Thông hiểu – Vận dụng.
 * - Phase 4: nối trọn bộ dữ liệu thật cho 4 Chuyên đề Tiếng Việt (`vietnameseTopics.js`),
 *   Checklist 3 phút (`checklist.js`), Ngân hàng Luyện tập & Xưởng Câu 5 (`practiceBank.js`) và
 *   toàn bộ bộ thẻ lật (`flashcards.js`, đã gồm `flashcardsTiengViet`).
 * - Phase 5: thay thế hoàn toàn `seedExams` bằng bộ 3 đề Đọc hiểu mẫu Nhóm 1: TRUYỆN
 *   (`examsTruyen.js`), đồng bộ tự động hai chiều `relatedExamIds` trên `lessons` và `vietnameseTopics`.
 * - Phase 6: nối thêm bộ 3 đề Đọc hiểu mẫu Nhóm 2: THƠ (`examsTho.js`),
 *   nâng tổng số đề mẫu lên 6 đề (3 Truyện + 3 Thơ) với đồng bộ tự động hai chiều `relatedExamIds`.
 * - Phase 7 (hiện tại): bổ sung bộ 3 đề Đọc hiểu mẫu Nhóm 3: NGHỊ LUẬN XÃ HỘI (`examsNLXH.js`),
 *   hoàn thiện trọn bộ 9 đề mẫu = 45 câu hỏi = 45,0 điểm (3 Truyện + 3 Thơ + 3 NLXH),
 *   đồng bộ tự động hai chiều trên đủ 20/20 dạng & 4/4 chuyên đề Tiếng Việt (`DATA_MODE = 'full'`).
 */

import { checklist as checklistData } from './checklist.js';
import { examsNLXH } from './examsNLXH.js';
import { examsTho } from './examsTho.js';
import { examsTruyen } from './examsTruyen.js';
import { flashcards as authoredFlashcards } from './flashcards.js';
import { lessonsNhanBiet } from './lessonsNhanBiet.js';
import { lessonsThongHieu } from './lessonsThongHieu.js';
import { lessonsVanDung } from './lessonsVanDung.js';
import { overview as overviewData } from './overview.js';
import { practiceBank as practiceBankData } from './practiceBank.js';
import { vietnameseTopics as authoredVietnameseTopics } from './vietnameseTopics.js';

export const DATA_MODE = 'full';

const allAuthoredLessons = [...lessonsNhanBiet, ...lessonsThongHieu, ...lessonsVanDung];
const allAuthoredExams = [...examsTruyen, ...examsTho, ...examsNLXH];

// Đồng bộ tự động 100% đối xứng hai chiều `relatedExamIds` theo `linkedLessonIds`
// và `hasVietnameseTopic` khai báo trong các đề thi mẫu.
const lessonExamMap = new Map();
const topicExamMap = new Map();

for (const exam of allAuthoredExams) {
  for (const question of exam.questions) {
    for (const lessonId of question.linkedLessonIds) {
      if (!lessonExamMap.has(lessonId)) lessonExamMap.set(lessonId, new Set());
      lessonExamMap.get(lessonId).add(exam.id);
    }
    if (question.hasVietnameseTopic) {
      if (!topicExamMap.has(question.hasVietnameseTopic)) {
        topicExamMap.set(question.hasVietnameseTopic, new Set());
      }
      topicExamMap.get(question.hasVietnameseTopic).add(exam.id);
    }
  }
}

const hydratedLessons = allAuthoredLessons.map((lesson) => {
  const syncedExamIds = Array.from(
    new Set([...lesson.relatedExamIds, ...(lessonExamMap.get(lesson.id) ?? [])]),
  );
  return {
    ...lesson,
    relatedExamIds: syncedExamIds,
  };
});

const hydratedVietnameseTopics = authoredVietnameseTopics.map((topic) => {
  const syncedExamIds = Array.from(
    new Set([...topic.relatedExamIds, ...(topicExamMap.get(topic.id) ?? [])]),
  );
  return {
    ...topic,
    relatedExamIds: syncedExamIds,
  };
});

export const overview = overviewData;
export const lessons = hydratedLessons;
export const vietnameseTopics = hydratedVietnameseTopics;
export const exams = allAuthoredExams;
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
