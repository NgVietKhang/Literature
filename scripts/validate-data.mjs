#!/usr/bin/env node

import { DATA_MODE, dataset } from '../src/data/index.js';
import { validateDataset } from '../src/schemas/contentSchemas.js';

const args = new Set(process.argv.slice(2));
const fullMode = args.has('--full') || args.has('--strict');

const result = validateDataset(dataset, { full: fullMode });
const { summary, errors, valid } = result;

console.log('============================================================');
console.log(`KIỂM ĐỊNH DỮ LIỆU NGỮ VĂN 12 TP.HCM (mode=${DATA_MODE}${fullMode ? ', --full' : ''})`);
console.log('============================================================');
console.log(
  `• Dạng câu hỏi   : ${summary.lessonsCount} (NB: ${summary.lessonsByLevel['nhan-biet']}, TH: ${summary.lessonsByLevel['thong-hieu']}, VD: ${summary.lessonsByLevel['van-dung']})`,
);
console.log(`• Chuyên đề TV   : ${summary.vietnameseTopicsCount}`);
console.log(
  `• Đề thi mẫu     : ${summary.examsCount} (Truyện: ${summary.examsByGroup.truyen}, Thơ: ${summary.examsByGroup.tho}, NLXH: ${summary.examsByGroup.nlxh}) — ${summary.examQuestionsCount} câu hỏi`,
);
summary.examWordCounts.forEach((item) => {
  console.log(`    - ${item.id}: khai báo ${item.declared} chữ / thực đếm ${item.computed} chữ (<= 700)`);
});
console.log(
  `• Luyện tập      : ${summary.quickQuizzesCount} trắc nghiệm | ${summary.errorFixCount} sửa lỗi | ${summary.essayPromptsCount} xưởng Câu 5`,
);
console.log(`• Ôn cấp tốc     : ${summary.flashcardsCount} flashcard | ${summary.checklistCount} mục checklist`);
console.log('------------------------------------------------------------');

if (!valid) {
  console.error(`❌ PHÁT HIỆN ${errors.length} LỖI DỮ LIỆU:`);
  errors.forEach((err, idx) => {
    console.error(`  ${idx + 1}. ${err}`);
  });
  process.exit(1);
}

console.log('✅ TOÀN BỘ DỮ LIỆU HỢP LỆ 100%!');
process.exit(0);
