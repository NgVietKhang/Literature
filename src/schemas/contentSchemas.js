/**
 * Hợp đồng dữ liệu (Data Contracts) và bộ kiểm định thuần túy cho toàn bộ ứng dụng
 * Đọc hiểu Ngữ văn 12 (TP.HCM).
 *
 * Mọi phase nội dung (Phase 2 → Phase 7) bắt buộc tuân thủ các định nghĩa bên dưới
 * để các phase giao diện (Phase 1, Phase 8 → Phase 10) hoạt động đồng bộ tuyệt đối.
 */

export const LESSON_LEVELS = Object.freeze(['nhan-biet', 'thong-hieu', 'van-dung']);
export const LESSON_GENRES = Object.freeze(['truyen', 'tho', 'nlxh', 'chung']);
export const EXAM_GROUPS = Object.freeze(['truyen', 'tho', 'nlxh']);
export const EXAM_FORMATS = Object.freeze(['prose', 'poem']);
export const VIETNAMESE_TOPIC_IDS = Object.freeze([
  'noi-mia',
  'nghich-ngu',
  'loi-logic',
  'cau-mo-ho',
]);
export const FLASHCARD_CATEGORIES = Object.freeze([
  'nhan-biet',
  'thong-hieu',
  'tieng-viet',
  'van-dung',
]);
export const QUIZ_CATEGORIES = Object.freeze(['nhan-biet', 'tieng-viet']);

export const MAX_EXAM_WORD_COUNT = 700;
export const EXPECTED_EXAM_TOTAL_POINTS = 5.0;
export const EXPECTED_EXAM_QUESTIONS = 5;
export const EXPECTED_ESSAY_POINTS = 2.0;
export const EXPECTED_TIME_BUDGET_MINUTES = 30;
export const WORD_COUNT_TOLERANCE = 5;

export const FULL_MODE_TARGETS = Object.freeze({
  lessons: 20,
  lessonsByLevel: Object.freeze({
    'nhan-biet': 10,
    'thong-hieu': 7,
    'van-dung': 3,
  }),
  vietnameseTopics: 4,
  checklist: 5,
  exams: 9,
  examsByGroup: Object.freeze({
    truyen: 3,
    tho: 3,
    nlxh: 3,
  }),
  quickQuizzesMin: 18,
  errorFixMin: 16,
  essayPromptsMin: 6,
});

/**
 * @typedef {Object} FormulaStep
 * @property {string} label
 * @property {string} [points]
 * @property {string} template
 * @property {string} [tips]
 * @property {Array<{token: string, hint: string, example: string}>} [placeholders]
 */

/**
 * @typedef {Object} LessonItem
 * @property {string} id                  // VD: "dang-01" .. "dang-20"
 * @property {number} number              // 1..20
 * @property {"nhan-biet"|"thong-hieu"|"van-dung"} level
 * @property {"truyen"|"tho"|"nlxh"|"chung"} genre
 * @property {string} title
 * @property {string} targetScore         // VD: "1,0 điểm"
 * @property {string} timeBudget          // VD: "5–6 phút"
 * @property {string[]} recognitionCues
 * @property {FormulaStep[]} formulaSteps
 * @property {Array<{name: string, effect: string, example?: string}>} [subCases]
 * @property {string[]} pitfalls
 * @property {{
 *   context: string,
 *   question: string,
 *   fullScoreAnswer: string[],
 *   weakAnswer: string,
 *   weakDiagnosis: string,
 *   weakHighlights?: string[]
 * }} workedExample
 * @property {string[]} relatedExamIds
 */

/**
 * @typedef {Object} VietnameseTopic
 * @property {"noi-mia"|"nghich-ngu"|"loi-logic"|"cau-mo-ho"} id
 * @property {string} title
 * @property {string} shortTitle
 * @property {string} subtitle
 * @property {string} appendixRef
 * @property {string} definition
 * @property {string[]} recognitionCues
 * @property {FormulaStep[]} formulaSteps
 * @property {Array<{
 *   id: string,
 *   name: string,
 *   description: string,
 *   wrongSentence: string,
 *   diagnosis: string,
 *   fixedSentence: string,
 *   explanation?: string
 * }>} [subTypes]
 * @property {Array<{
 *   id: string,
 *   source?: string,
 *   original: string,
 *   analysisSteps: string[],
 *   interpretations?: [string, string],
 *   modelAnswer: string
 * }>} examples
 * @property {string[]} pitfalls
 * @property {string[]} relatedExamIds
 */

/**
 * @typedef {Object} ExamPassageBlock
 * @property {string} id
 * @property {string} [label]
 * @property {string} text
 * @property {Array<{anchorId: string, phrase: string}>} [highlights]
 */

/**
 * @typedef {Object} RubricSegment
 * @property {string} id
 * @property {string} layerLabel
 * @property {number} points
 * @property {string} answerText
 * @property {string[]} keywords
 * @property {string[]} passageAnchorIds
 * @property {string} examinerNote
 */

/**
 * @typedef {Object} ExamQuestion
 * @property {1|2|3|4|5} number
 * @property {"nhan-biet"|"thong-hieu"|"van-dung"} level
 * @property {number} points
 * @property {"noi-mia"|"nghich-ngu"|"loi-logic"|"cau-mo-ho"} [hasVietnameseTopic]
 * @property {string[]} linkedLessonIds
 * @property {string} prompt
 * @property {string} formulaHint
 * @property {RubricSegment[]} rubricSegments
 * @property {string[]} commonMistakes
 */

/**
 * @typedef {Object} ExamPaper
 * @property {string} id
 * @property {"truyen"|"tho"|"nlxh"} group
 * @property {"prose"|"poem"} [format]
 * @property {string} subGenre
 * @property {string} title
 * @property {string} sourceNote
 * @property {number} wordCount
 * @property {ExamPassageBlock[]} passage
 * @property {ExamQuestion[]} questions
 */

/**
 * @typedef {Object} OverviewData
 * @property {string} title
 * @property {string} subtitle
 * @property {string} examContext
 * @property {string} excludedNote
 * @property {Array<{
 *   id: string,
 *   name: string,
 *   group: "truyen"|"tho"|"nlxh",
 *   description: string,
 *   keySignals: string[],
 *   linkedLessonIds: string[]
 * }>} matrixGenres
 * @property {Array<{
 *   level: "nhan-biet"|"thong-hieu"|"van-dung",
 *   label: string,
 *   questionsRange: string,
 *   points: number,
 *   ratio: string,
 *   timeBudget: string,
 *   goal: string
 * }>} scoreStructure
 * @property {Array<{
 *   id: string,
 *   stage: string,
 *   startMin: number,
 *   endMin: number,
 *   durationMin: number,
 *   target: string,
 *   tip: string
 * }>} timeAllocation
 * @property {Array<{
 *   id: string,
 *   number: number,
 *   title: string,
 *   summary: string,
 *   doExample: string,
 *   dontExample: string
 * }>} goldenRules
 */

/**
 * @typedef {Object} PracticeBank
 * @property {Array<{
 *   id: string,
 *   category: "nhan-biet"|"tieng-viet",
 *   subCategory: string,
 *   linkedLessonId?: string,
 *   vietnameseTopicId?: "noi-mia"|"nghich-ngu"|"loi-logic"|"cau-mo-ho",
 *   context?: string,
 *   question: string,
 *   options: string[],
 *   correctIndex: number,
 *   explanation: string
 * }>} quickQuizzes
 * @property {Array<{
 *   id: string,
 *   topicId: "noi-mia"|"nghich-ngu"|"loi-logic"|"cau-mo-ho",
 *   subType: string,
 *   prompt: string,
 *   faultySentence: string,
 *   hints: string[],
 *   checklistCriteria: string[],
 *   modelAnswer: string,
 *   analysis: string
 * }>} errorFixExercises
 * @property {Array<{
 *   id: string,
 *   lessonId: string,
 *   title: string,
 *   excerpt: string,
 *   prompt: string,
 *   targetLines: [number, number],
 *   rubricSteps: Array<{
 *     id: string,
 *     label: string,
 *     points: number,
 *     guide: string,
 *     keywords: string[]
 *   }>,
 *   modelEssay: {
 *     text: string,
 *     lineCount: number,
 *     breakdown: Array<{stepId: string, quote: string, note: string}>
 *   }
 * }>} essayPrompts
 */

/**
 * @typedef {Object} FlashcardItem
 * @property {string} id
 * @property {"nhan-biet"|"thong-hieu"|"tieng-viet"|"van-dung"} category
 * @property {string} tag
 * @property {string} front
 * @property {string} back
 * @property {string} [tip]
 * @property {string} [linkedId]
 */

/**
 * @typedef {Object} ChecklistItem
 * @property {string} id
 * @property {number} order
 * @property {string} title
 * @property {string} riskIfSkipped
 * @property {string} quickCheck30s
 * @property {string[]} [relatedLessonIds]
 */

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositiveNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonEmptyStringArray(value) {
  return Array.isArray(value) && value.length > 0 && value.every(isNonEmptyString);
}

function toPointUnits(value) {
  return Math.round(value * 100);
}

/**
 * Đếm số từ (tiếng) tiếng Việt trong một chuỗi văn bản, bỏ qua dấu câu đứng độc lập.
 * @param {string} text
 * @returns {number}
 */
export function countVietnameseWords(text) {
  if (!isNonEmptyString(text)) return 0;
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/**
 * Đếm tổng số từ của toàn bộ ngữ liệu đề thi.
 * @param {ExamPassageBlock[]} passage
 * @returns {number}
 */
export function countPassageWords(passage) {
  if (!Array.isArray(passage)) return 0;
  return passage.reduce((sum, block) => sum + countVietnameseWords(block?.text), 0);
}

function validateFormulaSteps(steps, path, errors) {
  if (!Array.isArray(steps) || steps.length === 0) {
    errors.push(`${path}: phải có ít nhất 1 bước công thức (formulaSteps).`);
    return;
  }
  steps.forEach((step, idx) => {
    const stepPath = `${path}[${idx}]`;
    if (!step || typeof step !== 'object') {
      errors.push(`${stepPath}: phải là một object.`);
      return;
    }
    if (!isNonEmptyString(step.label)) errors.push(`${stepPath}.label: không được rỗng.`);
    if (!isNonEmptyString(step.template)) errors.push(`${stepPath}.template: không được rỗng.`);
    if (step.points !== undefined && !isNonEmptyString(step.points)) {
      errors.push(`${stepPath}.points: nếu có phải là chuỗi không rỗng.`);
    }
    if (step.tips !== undefined && !isNonEmptyString(step.tips)) {
      errors.push(`${stepPath}.tips: nếu có phải là chuỗi không rỗng.`);
    }
    if (step.placeholders !== undefined) {
      if (!Array.isArray(step.placeholders)) {
        errors.push(`${stepPath}.placeholders: phải là mảng.`);
      } else {
        step.placeholders.forEach((ph, pIdx) => {
          const phPath = `${stepPath}.placeholders[${pIdx}]`;
          if (!isNonEmptyString(ph?.token)) errors.push(`${phPath}.token: không được rỗng.`);
          if (!isNonEmptyString(ph?.hint)) errors.push(`${phPath}.hint: không được rỗng.`);
          if (!isNonEmptyString(ph?.example)) errors.push(`${phPath}.example: không được rỗng.`);
        });
      }
    }
  });
}

/**
 * Kiểm định dữ liệu trang Tổng quan (Ma trận & Chiến thuật 5,0đ).
 * @param {OverviewData} overview
 * @returns {string[]}
 */
export function validateOverview(overview) {
  const errors = [];
  if (!overview || typeof overview !== 'object') {
    return ['overview: dữ liệu tổng quan phải là một object.'];
  }

  for (const field of ['title', 'subtitle', 'examContext', 'excludedNote']) {
    if (!isNonEmptyString(overview[field])) {
      errors.push(`overview.${field}: không được rỗng.`);
    }
  }

  if (!Array.isArray(overview.matrixGenres) || overview.matrixGenres.length !== 5) {
    errors.push('overview.matrixGenres: phải có đúng 5 thể loại theo ma trận Sở GD&ĐT TP.HCM.');
  } else {
    overview.matrixGenres.forEach((g, idx) => {
      const p = `overview.matrixGenres[${idx}]`;
      if (!isNonEmptyString(g?.id)) errors.push(`${p}.id: không được rỗng.`);
      if (!isNonEmptyString(g?.name)) errors.push(`${p}.name: không được rỗng.`);
      if (!EXAM_GROUPS.includes(g?.group)) {
        errors.push(`${p}.group: phải thuộc [${EXAM_GROUPS.join(', ')}].`);
      }
      if (!isNonEmptyString(g?.description)) errors.push(`${p}.description: không được rỗng.`);
      if (!isNonEmptyStringArray(g?.keySignals)) {
        errors.push(`${p}.keySignals: phải là mảng chuỗi không rỗng.`);
      }
      if (!Array.isArray(g?.linkedLessonIds)) {
        errors.push(`${p}.linkedLessonIds: phải là mảng.`);
      }
    });
  }

  if (!Array.isArray(overview.scoreStructure) || overview.scoreStructure.length !== 3) {
    errors.push('overview.scoreStructure: phải gồm đúng 3 mức độ (Nhận biết, Thông hiểu, Vận dụng).');
  } else {
    let totalUnits = 0;
    overview.scoreStructure.forEach((s, idx) => {
      const p = `overview.scoreStructure[${idx}]`;
      if (!LESSON_LEVELS.includes(s?.level)) {
        errors.push(`${p}.level: phải thuộc [${LESSON_LEVELS.join(', ')}].`);
      }
      if (!isNonEmptyString(s?.label)) errors.push(`${p}.label: không được rỗng.`);
      if (!isNonEmptyString(s?.questionsRange)) errors.push(`${p}.questionsRange: không được rỗng.`);
      if (!isPositiveNumber(s?.points)) {
        errors.push(`${p}.points: phải là số dương.`);
      } else {
        totalUnits += toPointUnits(s.points);
      }
      if (!isNonEmptyString(s?.ratio)) errors.push(`${p}.ratio: không được rỗng.`);
      if (!isNonEmptyString(s?.timeBudget)) errors.push(`${p}.timeBudget: không được rỗng.`);
      if (!isNonEmptyString(s?.goal)) errors.push(`${p}.goal: không được rỗng.`);
    });
    if (totalUnits !== toPointUnits(EXPECTED_EXAM_TOTAL_POINTS)) {
      errors.push(
        `overview.scoreStructure: tổng điểm phải bằng ${EXPECTED_EXAM_TOTAL_POINTS.toFixed(1)} (hiện tại: ${(totalUnits / 100).toFixed(2)}).`,
      );
    }
  }

  if (!Array.isArray(overview.timeAllocation) || overview.timeAllocation.length !== 4) {
    errors.push('overview.timeAllocation: phải gồm đúng 4 chặng phân bổ 30 phút.');
  } else {
    let totalMin = 0;
    overview.timeAllocation.forEach((t, idx) => {
      const p = `overview.timeAllocation[${idx}]`;
      if (!isNonEmptyString(t?.id)) errors.push(`${p}.id: không được rỗng.`);
      if (!isNonEmptyString(t?.stage)) errors.push(`${p}.stage: không được rỗng.`);
      if (typeof t?.startMin !== 'number' || typeof t?.endMin !== 'number' || t.endMin <= t.startMin) {
        errors.push(`${p}: startMin và endMin không hợp lệ.`);
      }
      if (!isPositiveNumber(t?.durationMin)) {
        errors.push(`${p}.durationMin: phải là số dương.`);
      } else {
        totalMin += t.durationMin;
      }
      if (!isNonEmptyString(t?.target)) errors.push(`${p}.target: không được rỗng.`);
      if (!isNonEmptyString(t?.tip)) errors.push(`${p}.tip: không được rỗng.`);
    });
    if (totalMin !== EXPECTED_TIME_BUDGET_MINUTES) {
      errors.push(
        `overview.timeAllocation: tổng thời gian phải bằng ${EXPECTED_TIME_BUDGET_MINUTES} phút (hiện tại: ${totalMin} phút).`,
      );
    }
  }

  if (!Array.isArray(overview.goldenRules) || overview.goldenRules.length !== 4) {
    errors.push('overview.goldenRules: phải gồm đúng 4 nguyên tắc vàng chấm điểm.');
  } else {
    overview.goldenRules.forEach((r, idx) => {
      const p = `overview.goldenRules[${idx}]`;
      if (!isNonEmptyString(r?.id)) errors.push(`${p}.id: không được rỗng.`);
      if (typeof r?.number !== 'number' || r.number < 1) errors.push(`${p}.number: phải >= 1.`);
      if (!isNonEmptyString(r?.title)) errors.push(`${p}.title: không được rỗng.`);
      if (!isNonEmptyString(r?.summary)) errors.push(`${p}.summary: không được rỗng.`);
      if (!isNonEmptyString(r?.doExample)) errors.push(`${p}.doExample: không được rỗng.`);
      if (!isNonEmptyString(r?.dontExample)) errors.push(`${p}.dontExample: không được rỗng.`);
    });
  }

  return errors;
}

/**
 * Kiểm định một dạng câu hỏi (Dạng 1 → Dạng 20).
 * @param {LessonItem} lesson
 * @param {number} index
 * @returns {string[]}
 */
export function validateLesson(lesson, index) {
  const errors = [];
  const p = `lessons[${index}] (${lesson?.id ?? 'unknown'})`;
  if (!lesson || typeof lesson !== 'object') {
    return [`${p}: phải là một object.`];
  }

  if (!isNonEmptyString(lesson.id) || !/^dang-(0[1-9]|1[0-9]|20)$/.test(lesson.id)) {
    errors.push(`${p}.id: phải có định dạng "dang-01" đến "dang-20".`);
  }
  if (!Number.isInteger(lesson.number) || lesson.number < 1 || lesson.number > 20) {
    errors.push(`${p}.number: phải là số nguyên từ 1 đến 20.`);
  } else {
    const expectedId = `dang-${String(lesson.number).padStart(2, '0')}`;
    if (lesson.id !== expectedId) {
      errors.push(`${p}.id: không khớp number (${lesson.number}), kỳ vọng "${expectedId}".`);
    }
  }
  if (!LESSON_LEVELS.includes(lesson.level)) {
    errors.push(`${p}.level: phải thuộc [${LESSON_LEVELS.join(', ')}].`);
  }
  if (!LESSON_GENRES.includes(lesson.genre)) {
    errors.push(`${p}.genre: phải thuộc [${LESSON_GENRES.join(', ')}].`);
  }
  if (!isNonEmptyString(lesson.title)) errors.push(`${p}.title: không được rỗng.`);
  if (!isNonEmptyString(lesson.targetScore)) errors.push(`${p}.targetScore: không được rỗng.`);
  if (!isNonEmptyString(lesson.timeBudget)) errors.push(`${p}.timeBudget: không được rỗng.`);
  if (!isNonEmptyStringArray(lesson.recognitionCues)) {
    errors.push(`${p}.recognitionCues: phải có ít nhất 1 dấu hiệu nhận diện.`);
  }

  validateFormulaSteps(lesson.formulaSteps, `${p}.formulaSteps`, errors);

  if (lesson.subCases !== undefined) {
    if (!Array.isArray(lesson.subCases) || lesson.subCases.length === 0) {
      errors.push(`${p}.subCases: nếu có phải là mảng không rỗng.`);
    } else {
      lesson.subCases.forEach((sc, scIdx) => {
        if (!isNonEmptyString(sc?.name)) errors.push(`${p}.subCases[${scIdx}].name: không được rỗng.`);
        if (!isNonEmptyString(sc?.effect)) errors.push(`${p}.subCases[${scIdx}].effect: không được rỗng.`);
      });
    }
  }

  if (!isNonEmptyStringArray(lesson.pitfalls)) {
    errors.push(`${p}.pitfalls: phải có ít nhất 1 lỗi thường gặp.`);
  }

  const ex = lesson.workedExample;
  if (!ex || typeof ex !== 'object') {
    errors.push(`${p}.workedExample: bắt buộc có ví dụ minh họa.`);
  } else {
    if (!isNonEmptyString(ex.context)) errors.push(`${p}.workedExample.context: không được rỗng.`);
    if (!isNonEmptyString(ex.question)) errors.push(`${p}.workedExample.question: không được rỗng.`);
    if (!isNonEmptyStringArray(ex.fullScoreAnswer)) {
      errors.push(`${p}.workedExample.fullScoreAnswer: phải có ít nhất 1 ý đạt trọn điểm.`);
    }
    if (!isNonEmptyString(ex.weakAnswer)) errors.push(`${p}.workedExample.weakAnswer: không được rỗng.`);
    if (!isNonEmptyString(ex.weakDiagnosis)) {
      errors.push(`${p}.workedExample.weakDiagnosis: không được rỗng.`);
    }
    if (ex.weakHighlights !== undefined) {
      if (!isNonEmptyStringArray(ex.weakHighlights)) {
        errors.push(`${p}.workedExample.weakHighlights: nếu có phải là mảng chuỗi không rỗng.`);
      } else if (isNonEmptyString(ex.weakAnswer)) {
        ex.weakHighlights.forEach((phrase, hIdx) => {
          if (!ex.weakAnswer.includes(phrase)) {
            errors.push(
              `${p}.workedExample.weakHighlights[${hIdx}]: cụm "${phrase}" không xuất hiện trong weakAnswer.`,
            );
          }
        });
      }
    }
  }

  if (!Array.isArray(lesson.relatedExamIds) || !lesson.relatedExamIds.every(isNonEmptyString)) {
    errors.push(`${p}.relatedExamIds: phải là mảng mã đề hợp lệ (có thể rỗng).`);
  }

  return errors;
}

/**
 * Kiểm định một chuyên đề Tiếng Việt (Phụ lục 6).
 * @param {VietnameseTopic} topic
 * @param {number} index
 * @returns {string[]}
 */
export function validateVietnameseTopic(topic, index) {
  const errors = [];
  const p = `vietnameseTopics[${index}] (${topic?.id ?? 'unknown'})`;
  if (!topic || typeof topic !== 'object') {
    return [`${p}: phải là một object.`];
  }

  if (!VIETNAMESE_TOPIC_IDS.includes(topic.id)) {
    errors.push(`${p}.id: phải thuộc [${VIETNAMESE_TOPIC_IDS.join(', ')}].`);
  }
  for (const field of ['title', 'shortTitle', 'subtitle', 'appendixRef', 'definition']) {
    if (!isNonEmptyString(topic[field])) errors.push(`${p}.${field}: không được rỗng.`);
  }
  if (!isNonEmptyStringArray(topic.recognitionCues)) {
    errors.push(`${p}.recognitionCues: phải có ít nhất 1 dấu hiệu nhận biết.`);
  }

  validateFormulaSteps(topic.formulaSteps, `${p}.formulaSteps`, errors);

  if (topic.subTypes !== undefined) {
    if (!Array.isArray(topic.subTypes) || topic.subTypes.length === 0) {
      errors.push(`${p}.subTypes: nếu có phải là mảng không rỗng.`);
    } else {
      topic.subTypes.forEach((st, stIdx) => {
        const sp = `${p}.subTypes[${stIdx}]`;
        for (const f of ['id', 'name', 'description', 'wrongSentence', 'diagnosis', 'fixedSentence']) {
          if (!isNonEmptyString(st?.[f])) errors.push(`${sp}.${f}: không được rỗng.`);
        }
      });
    }
  }

  if (!Array.isArray(topic.examples) || topic.examples.length === 0) {
    errors.push(`${p}.examples: phải có ít nhất 1 ví dụ phân tích.`);
  } else {
    topic.examples.forEach((ex, exIdx) => {
      const ep = `${p}.examples[${exIdx}]`;
      if (!isNonEmptyString(ex?.id)) errors.push(`${ep}.id: không được rỗng.`);
      if (!isNonEmptyString(ex?.original)) errors.push(`${ep}.original: không được rỗng.`);
      if (!isNonEmptyStringArray(ex?.analysisSteps)) {
        errors.push(`${ep}.analysisSteps: phải có ít nhất 1 bước phân tích.`);
      }
      if (ex?.interpretations !== undefined) {
        if (!Array.isArray(ex.interpretations) || ex.interpretations.length !== 2 || !ex.interpretations.every(isNonEmptyString)) {
          errors.push(`${ep}.interpretations: nếu có phải gồm đúng 2 cách hiểu.`);
        }
      }
      if (!isNonEmptyString(ex?.modelAnswer)) errors.push(`${ep}.modelAnswer: không được rỗng.`);
    });
  }

  if (!isNonEmptyStringArray(topic.pitfalls)) {
    errors.push(`${p}.pitfalls: phải có ít nhất 1 lưu ý tránh mất điểm.`);
  }
  if (!Array.isArray(topic.relatedExamIds) || !topic.relatedExamIds.every(isNonEmptyString)) {
    errors.push(`${p}.relatedExamIds: phải là mảng chuỗi hợp lệ.`);
  }

  return errors;
}

/**
 * Kiểm định một đề thi Đọc hiểu hoàn chỉnh (5 câu – 5,0 điểm – ngữ liệu <= 700 chữ).
 * @param {ExamPaper} exam
 * @param {number} index
 * @returns {string[]}
 */
export function validateExamPaper(exam, index) {
  const errors = [];
  const p = `exams[${index}] (${exam?.id ?? 'unknown'})`;
  if (!exam || typeof exam !== 'object') {
    return [`${p}: phải là một object.`];
  }

  if (!isNonEmptyString(exam.id)) errors.push(`${p}.id: không được rỗng.`);
  if (!EXAM_GROUPS.includes(exam.group)) {
    errors.push(`${p}.group: phải thuộc [${EXAM_GROUPS.join(', ')}].`);
  }
  if (exam.format !== undefined && !EXAM_FORMATS.includes(exam.format)) {
    errors.push(`${p}.format: phải thuộc [${EXAM_FORMATS.join(', ')}].`);
  }
  for (const field of ['subGenre', 'title', 'sourceNote']) {
    if (!isNonEmptyString(exam[field])) errors.push(`${p}.${field}: không được rỗng.`);
  }

  if (!Number.isInteger(exam.wordCount) || exam.wordCount <= 0) {
    errors.push(`${p}.wordCount: phải là số nguyên dương.`);
  } else if (exam.wordCount > MAX_EXAM_WORD_COUNT) {
    errors.push(`${p}.wordCount: vượt quá giới hạn ${MAX_EXAM_WORD_COUNT} chữ (${exam.wordCount} chữ).`);
  }

  const validAnchorIds = new Set();
  const blockIds = new Set();

  if (!Array.isArray(exam.passage) || exam.passage.length === 0) {
    errors.push(`${p}.passage: ngữ liệu phải có ít nhất 1 đoạn/khổ thơ.`);
  } else {
    exam.passage.forEach((block, bIdx) => {
      const bp = `${p}.passage[${bIdx}]`;
      if (!isNonEmptyString(block?.id)) {
        errors.push(`${bp}.id: không được rỗng.`);
      } else {
        if (blockIds.has(block.id)) {
          errors.push(`${bp}.id: trùng mã đoạn "${block.id}".`);
        }
        blockIds.add(block.id);
        validAnchorIds.add(block.id);
      }

      if (!isNonEmptyString(block?.text)) {
        errors.push(`${bp}.text: nội dung đoạn không được rỗng.`);
      }

      if (block?.highlights !== undefined) {
        if (!Array.isArray(block.highlights)) {
          errors.push(`${bp}.highlights: phải là mảng.`);
        } else {
          block.highlights.forEach((hl, hIdx) => {
            const hp = `${bp}.highlights[${hIdx}]`;
            if (!isNonEmptyString(hl?.anchorId)) {
              errors.push(`${hp}.anchorId: không được rỗng.`);
            } else {
              if (validAnchorIds.has(hl.anchorId)) {
                errors.push(`${hp}.anchorId: trùng mã neo "${hl.anchorId}".`);
              }
              validAnchorIds.add(hl.anchorId);
            }
            if (!isNonEmptyString(hl?.phrase)) {
              errors.push(`${hp}.phrase: không được rỗng.`);
            } else if (isNonEmptyString(block.text) && !block.text.includes(hl.phrase)) {
              errors.push(
                `${hp}.phrase: chuỗi dẫn chứng "${hl.phrase}" không tồn tại nguyên văn trong ${bp}.text.`,
              );
            }
          });
        }
      }
    });

    const computedWords = countPassageWords(exam.passage);
    if (computedWords > MAX_EXAM_WORD_COUNT) {
      errors.push(
        `${p}.passage: số từ thực tế (${computedWords} chữ) vượt giới hạn ${MAX_EXAM_WORD_COUNT} chữ.`,
      );
    }
    if (Number.isInteger(exam.wordCount) && Math.abs(exam.wordCount - computedWords) > WORD_COUNT_TOLERANCE) {
      errors.push(
        `${p}.wordCount: khai báo ${exam.wordCount} chữ nhưng số từ thực đếm trong passage là ${computedWords} chữ (sai lệch > ${WORD_COUNT_TOLERANCE}).`,
      );
    }
  }

  if (!Array.isArray(exam.questions) || exam.questions.length !== EXPECTED_EXAM_QUESTIONS) {
    errors.push(`${p}.questions: mỗi đề bắt buộc có đúng ${EXPECTED_EXAM_QUESTIONS} câu hỏi.`);
  } else {
    let examPointUnits = 0;
    const seenNumbers = new Set();

    exam.questions.forEach((q, qIdx) => {
      const qp = `${p}.questions[${qIdx}] (Câu ${q?.number ?? '?'})`;
      if (!Number.isInteger(q?.number) || q.number < 1 || q.number > 5) {
        errors.push(`${qp}.number: phải là số nguyên từ 1 đến 5.`);
      } else if (seenNumbers.has(q.number)) {
        errors.push(`${qp}.number: trùng số câu ${q.number}.`);
      } else {
        seenNumbers.add(q.number);
      }

      if (!LESSON_LEVELS.includes(q?.level)) {
        errors.push(`${qp}.level: phải thuộc [${LESSON_LEVELS.join(', ')}].`);
      }

      if (!isPositiveNumber(q?.points)) {
        errors.push(`${qp}.points: phải là số dương.`);
      } else {
        examPointUnits += toPointUnits(q.points);
      }

      if (q?.hasVietnameseTopic !== undefined && !VIETNAMESE_TOPIC_IDS.includes(q.hasVietnameseTopic)) {
        errors.push(`${qp}.hasVietnameseTopic: phải thuộc [${VIETNAMESE_TOPIC_IDS.join(', ')}].`);
      }

      if (!isNonEmptyStringArray(q?.linkedLessonIds)) {
        errors.push(`${qp}.linkedLessonIds: phải liên kết ít nhất 1 dạng câu hỏi.`);
      }
      if (!isNonEmptyString(q?.prompt)) errors.push(`${qp}.prompt: không được rỗng.`);
      if (!isNonEmptyString(q?.formulaHint)) errors.push(`${qp}.formulaHint: không được rỗng.`);
      if (!isNonEmptyStringArray(q?.commonMistakes)) {
        errors.push(`${qp}.commonMistakes: phải có ít nhất 1 lỗi thường gặp.`);
      }

      if (!Array.isArray(q?.rubricSegments) || q.rubricSegments.length === 0) {
        errors.push(`${qp}.rubricSegments: phải có ít nhất 1 lớp ý chấm điểm.`);
      } else {
        let segmentPointUnits = 0;
        const seenSegIds = new Set();

        q.rubricSegments.forEach((seg, sIdx) => {
          const sp = `${qp}.rubricSegments[${sIdx}]`;
          if (!isNonEmptyString(seg?.id)) {
            errors.push(`${sp}.id: không được rỗng.`);
          } else if (seenSegIds.has(seg.id)) {
            errors.push(`${sp}.id: trùng mã lớp ý "${seg.id}".`);
          } else {
            seenSegIds.add(seg.id);
          }

          if (!isNonEmptyString(seg?.layerLabel)) errors.push(`${sp}.layerLabel: không được rỗng.`);
          if (!isPositiveNumber(seg?.points)) {
            errors.push(`${sp}.points: phải là số dương.`);
          } else {
            segmentPointUnits += toPointUnits(seg.points);
          }
          if (!isNonEmptyString(seg?.answerText)) errors.push(`${sp}.answerText: không được rỗng.`);
          if (!isNonEmptyStringArray(seg?.keywords)) {
            errors.push(`${sp}.keywords: phải có ít nhất 1 từ khóa ăn điểm.`);
          }
          if (!isNonEmptyString(seg?.examinerNote)) {
            errors.push(`${sp}.examinerNote: không được rỗng.`);
          }

          if (!Array.isArray(seg?.passageAnchorIds)) {
            errors.push(`${sp}.passageAnchorIds: phải là mảng (có thể rỗng với lớp ý mở rộng ngoài ngữ liệu).`);
          } else {
            seg.passageAnchorIds.forEach((anchorId) => {
              if (!validAnchorIds.has(anchorId)) {
                errors.push(
                  `${sp}.passageAnchorIds: mã neo "${anchorId}" không tồn tại trong passage của đề "${exam.id}".`,
                );
              }
            });
          }
        });

        if (isPositiveNumber(q.points) && segmentPointUnits !== toPointUnits(q.points)) {
          errors.push(
            `${qp}.rubricSegments: tổng điểm các lớp ý (${(segmentPointUnits / 100).toFixed(2)}) phải bằng điểm câu hỏi (${q.points.toFixed(2)}).`,
          );
        }
      }
    });

    if (examPointUnits !== toPointUnits(EXPECTED_EXAM_TOTAL_POINTS)) {
      errors.push(
        `${p}.questions: tổng điểm toàn đề phải bằng ${EXPECTED_EXAM_TOTAL_POINTS.toFixed(1)} (hiện tại: ${(examPointUnits / 100).toFixed(2)}).`,
      );
    }
  }

  return errors;
}

/**
 * Kiểm định ngân hàng luyện tập nhanh, sửa lỗi Tiếng Việt và xưởng viết Câu 5.
 * @param {PracticeBank} practiceBank
 * @returns {string[]}
 */
export function validatePracticeBank(practiceBank) {
  const errors = [];
  if (!practiceBank || typeof practiceBank !== 'object') {
    return ['practiceBank: phải là một object.'];
  }

  if (!Array.isArray(practiceBank.quickQuizzes) || practiceBank.quickQuizzes.length === 0) {
    errors.push('practiceBank.quickQuizzes: phải có ít nhất 1 câu trắc nghiệm.');
  } else {
    practiceBank.quickQuizzes.forEach((qz, idx) => {
      const p = `practiceBank.quickQuizzes[${idx}] (${qz?.id ?? 'unknown'})`;
      if (!isNonEmptyString(qz?.id)) errors.push(`${p}.id: không được rỗng.`);
      if (!QUIZ_CATEGORIES.includes(qz?.category)) {
        errors.push(`${p}.category: phải thuộc [${QUIZ_CATEGORIES.join(', ')}].`);
      }
      if (!isNonEmptyString(qz?.subCategory)) errors.push(`${p}.subCategory: không được rỗng.`);
      if (!isNonEmptyString(qz?.question)) errors.push(`${p}.question: không được rỗng.`);
      if (!Array.isArray(qz?.options) || qz.options.length < 2 || !qz.options.every(isNonEmptyString)) {
        errors.push(`${p}.options: phải có ít nhất 2 lựa chọn không rỗng.`);
      } else if (
        !Number.isInteger(qz?.correctIndex) ||
        qz.correctIndex < 0 ||
        qz.correctIndex >= qz.options.length
      ) {
        errors.push(`${p}.correctIndex: chỉ số đáp án đúng nằm ngoài biên mảng options.`);
      }
      if (!isNonEmptyString(qz?.explanation)) errors.push(`${p}.explanation: không được rỗng.`);
    });
  }

  if (!Array.isArray(practiceBank.errorFixExercises) || practiceBank.errorFixExercises.length === 0) {
    errors.push('practiceBank.errorFixExercises: phải có ít nhất 1 bài tập sửa lỗi Tiếng Việt.');
  } else {
    practiceBank.errorFixExercises.forEach((ex, idx) => {
      const p = `practiceBank.errorFixExercises[${idx}] (${ex?.id ?? 'unknown'})`;
      if (!isNonEmptyString(ex?.id)) errors.push(`${p}.id: không được rỗng.`);
      if (!VIETNAMESE_TOPIC_IDS.includes(ex?.topicId)) {
        errors.push(`${p}.topicId: phải thuộc [${VIETNAMESE_TOPIC_IDS.join(', ')}].`);
      }
      for (const f of ['subType', 'prompt', 'faultySentence', 'modelAnswer', 'analysis']) {
        if (!isNonEmptyString(ex?.[f])) errors.push(`${p}.${f}: không được rỗng.`);
      }
      if (!isNonEmptyStringArray(ex?.hints)) errors.push(`${p}.hints: phải có ít nhất 1 gợi ý.`);
      if (!isNonEmptyStringArray(ex?.checklistCriteria)) {
        errors.push(`${p}.checklistCriteria: phải có ít nhất 1 tiêu chí tự kiểm tra.`);
      }
    });
  }

  if (!Array.isArray(practiceBank.essayPrompts) || practiceBank.essayPrompts.length === 0) {
    errors.push('practiceBank.essayPrompts: phải có ít nhất 1 đề luyện viết Câu 5.');
  } else {
    practiceBank.essayPrompts.forEach((ep, idx) => {
      const p = `practiceBank.essayPrompts[${idx}] (${ep?.id ?? 'unknown'})`;
      for (const f of ['id', 'lessonId', 'title', 'excerpt', 'prompt']) {
        if (!isNonEmptyString(ep?.[f])) errors.push(`${p}.${f}: không được rỗng.`);
      }
      if (
        !Array.isArray(ep?.targetLines) ||
        ep.targetLines.length !== 2 ||
        !Number.isInteger(ep.targetLines[0]) ||
        !Number.isInteger(ep.targetLines[1]) ||
        ep.targetLines[0] >= ep.targetLines[1]
      ) {
        errors.push(`${p}.targetLines: phải là cặp [minLines, maxLines] hợp lệ.`);
      }

      if (!Array.isArray(ep?.rubricSteps) || ep.rubricSteps.length === 0) {
        errors.push(`${p}.rubricSteps: phải có ít nhất 1 bước ba-rem.`);
      } else {
        let stepUnits = 0;
        const stepIds = new Set();
        ep.rubricSteps.forEach((step, sIdx) => {
          const sp = `${p}.rubricSteps[${sIdx}]`;
          if (!isNonEmptyString(step?.id)) errors.push(`${sp}.id: không được rỗng.`);
          else stepIds.add(step.id);
          if (!isNonEmptyString(step?.label)) errors.push(`${sp}.label: không được rỗng.`);
          if (!isPositiveNumber(step?.points)) errors.push(`${sp}.points: phải là số dương.`);
          else stepUnits += toPointUnits(step.points);
          if (!isNonEmptyString(step?.guide)) errors.push(`${sp}.guide: không được rỗng.`);
          if (!isNonEmptyStringArray(step?.keywords)) {
            errors.push(`${sp}.keywords: phải có ít nhất 1 từ khóa.`);
          }
        });
        if (stepUnits !== toPointUnits(EXPECTED_ESSAY_POINTS)) {
          errors.push(
            `${p}.rubricSteps: tổng điểm ba-rem Câu 5 phải bằng ${EXPECTED_ESSAY_POINTS.toFixed(1)} (hiện tại: ${(stepUnits / 100).toFixed(2)}).`,
          );
        }

        const model = ep.modelEssay;
        if (!model || typeof model !== 'object') {
          errors.push(`${p}.modelEssay: bắt buộc có bài viết mẫu 2,0/2,0đ.`);
        } else {
          if (!isNonEmptyString(model.text)) errors.push(`${p}.modelEssay.text: không được rỗng.`);
          if (!Number.isInteger(model.lineCount) || model.lineCount <= 0) {
            errors.push(`${p}.modelEssay.lineCount: phải là số nguyên dương.`);
          }
          if (!Array.isArray(model.breakdown) || model.breakdown.length === 0) {
            errors.push(`${p}.modelEssay.breakdown: phải có phân tích đối chiếu từng bước.`);
          } else {
            model.breakdown.forEach((b, bIdx) => {
              const bp = `${p}.modelEssay.breakdown[${bIdx}]`;
              if (!stepIds.has(b?.stepId)) {
                errors.push(`${bp}.stepId: "${b?.stepId}" không tồn tại trong rubricSteps.`);
              }
              if (!isNonEmptyString(b?.quote)) errors.push(`${bp}.quote: không được rỗng.`);
              if (!isNonEmptyString(b?.note)) errors.push(`${bp}.note: không được rỗng.`);
            });
          }
        }
      }
    });
  }

  return errors;
}

/**
 * Kiểm định một thẻ Flashcard.
 * @param {FlashcardItem} card
 * @param {number} index
 * @returns {string[]}
 */
export function validateFlashcard(card, index) {
  const errors = [];
  const p = `flashcards[${index}] (${card?.id ?? 'unknown'})`;
  if (!card || typeof card !== 'object') return [`${p}: phải là một object.`];
  if (!isNonEmptyString(card.id)) errors.push(`${p}.id: không được rỗng.`);
  if (!FLASHCARD_CATEGORIES.includes(card.category)) {
    errors.push(`${p}.category: phải thuộc [${FLASHCARD_CATEGORIES.join(', ')}].`);
  }
  for (const field of ['tag', 'front', 'back']) {
    if (!isNonEmptyString(card[field])) errors.push(`${p}.${field}: không được rỗng.`);
  }
  return errors;
}

/**
 * Kiểm định một hạng mục Checklist 3 phút soát bài.
 * @param {ChecklistItem} item
 * @param {number} index
 * @returns {string[]}
 */
export function validateChecklistItem(item, index) {
  const errors = [];
  const p = `checklist[${index}] (${item?.id ?? 'unknown'})`;
  if (!item || typeof item !== 'object') return [`${p}: phải là một object.`];
  if (!isNonEmptyString(item.id)) errors.push(`${p}.id: không được rỗng.`);
  if (!Number.isInteger(item.order) || item.order < 1) {
    errors.push(`${p}.order: phải là số nguyên >= 1.`);
  }
  for (const field of ['title', 'riskIfSkipped', 'quickCheck30s']) {
    if (!isNonEmptyString(item[field])) errors.push(`${p}.${field}: không được rỗng.`);
  }
  if (item.relatedLessonIds !== undefined && !Array.isArray(item.relatedLessonIds)) {
    errors.push(`${p}.relatedLessonIds: nếu có phải là mảng.`);
  }
  return errors;
}

function assertUniqueIds(items, collectionName, errors) {
  const seen = new Set();
  items.forEach((item, idx) => {
    const id = item?.id;
    if (!isNonEmptyString(id)) return;
    if (seen.has(id)) {
      errors.push(`${collectionName}[${idx}]: trùng mã id "${id}".`);
    } else {
      seen.add(id);
    }
  });
  return seen;
}

/**
 * Kiểm định toàn bộ kho dữ liệu (schema + toàn vẹn liên kết hai chiều + tùy chọn `--full`).
 * @param {{
 *   overview: OverviewData,
 *   lessons: LessonItem[],
 *   vietnameseTopics: VietnameseTopic[],
 *   exams: ExamPaper[],
 *   practiceBank: PracticeBank,
 *   flashcards: FlashcardItem[],
 *   checklist: ChecklistItem[]
 * }} dataset
 * @param {{ full?: boolean }} [options]
 * @returns {{ valid: boolean, errors: string[], summary: Object }}
 */
export function validateDataset(dataset, options = {}) {
  const { full = false } = options;
  const errors = [];

  const {
    overview,
    lessons = [],
    vietnameseTopics = [],
    exams = [],
    practiceBank,
    flashcards = [],
    checklist = [],
  } = dataset || {};

  // 1. Kiểm định từng thực thể
  errors.push(...validateOverview(overview));

  if (!Array.isArray(lessons) || lessons.length === 0) {
    errors.push('lessons: phải có ít nhất 1 dạng câu hỏi.');
  } else {
    lessons.forEach((lesson, idx) => errors.push(...validateLesson(lesson, idx)));
  }

  if (!Array.isArray(vietnameseTopics) || vietnameseTopics.length === 0) {
    errors.push('vietnameseTopics: phải có ít nhất 1 chuyên đề Tiếng Việt.');
  } else {
    vietnameseTopics.forEach((topic, idx) => errors.push(...validateVietnameseTopic(topic, idx)));
  }

  if (!Array.isArray(exams) || exams.length === 0) {
    errors.push('exams: phải có ít nhất 1 đề thi mẫu.');
  } else {
    exams.forEach((exam, idx) => errors.push(...validateExamPaper(exam, idx)));
  }

  errors.push(...validatePracticeBank(practiceBank));

  if (!Array.isArray(flashcards) || flashcards.length === 0) {
    errors.push('flashcards: phải có ít nhất 1 thẻ flashcard.');
  } else {
    flashcards.forEach((card, idx) => errors.push(...validateFlashcard(card, idx)));
  }

  if (!Array.isArray(checklist) || checklist.length === 0) {
    errors.push('checklist: phải có ít nhất 1 hạng mục checklist.');
  } else {
    checklist.forEach((item, idx) => errors.push(...validateChecklistItem(item, idx)));
  }

  // 2. Kiểm tra trùng ID trong mỗi bộ sưu tập
  const lessonIds = assertUniqueIds(lessons, 'lessons', errors);
  const topicIds = assertUniqueIds(vietnameseTopics, 'vietnameseTopics', errors);
  const examIds = assertUniqueIds(exams, 'exams', errors);
  assertUniqueIds(flashcards, 'flashcards', errors);
  assertUniqueIds(checklist, 'checklist', errors);
  if (practiceBank) {
    assertUniqueIds(practiceBank.quickQuizzes || [], 'practiceBank.quickQuizzes', errors);
    assertUniqueIds(practiceBank.errorFixExercises || [], 'practiceBank.errorFixExercises', errors);
    assertUniqueIds(practiceBank.essayPrompts || [], 'practiceBank.essayPrompts', errors);
  }

  // 3. Kiểm định toàn vẹn liên kết chéo & đối xứng hai chiều
  const examToLessons = new Map();
  const examToTopics = new Map();

  exams.forEach((exam) => {
    const linkedLessonSet = new Set();
    const linkedTopicSet = new Set();
    (exam.questions || []).forEach((q) => {
      (q.linkedLessonIds || []).forEach((lid) => {
        if (!lessonIds.has(lid)) {
          errors.push(`exams("${exam.id}") Câu ${q.number}: linkedLessonIds chứa mã "${lid}" không tồn tại.`);
        } else {
          linkedLessonSet.add(lid);
        }
      });
      if (q.hasVietnameseTopic) {
        if (!topicIds.has(q.hasVietnameseTopic)) {
          errors.push(
            `exams("${exam.id}") Câu ${q.number}: hasVietnameseTopic "${q.hasVietnameseTopic}" không tồn tại trong vietnameseTopics.`,
          );
        } else {
          linkedTopicSet.add(q.hasVietnameseTopic);
        }
      }
    });
    examToLessons.set(exam.id, linkedLessonSet);
    examToTopics.set(exam.id, linkedTopicSet);
  });

  lessons.forEach((lesson) => {
    const declaredExams = new Set(lesson.relatedExamIds || []);
    declaredExams.forEach((eid) => {
      if (!examIds.has(eid)) {
        errors.push(`lessons("${lesson.id}").relatedExamIds: mã đề "${eid}" không tồn tại.`);
      } else if (!examToLessons.get(eid)?.has(lesson.id)) {
        errors.push(
          `Đối xứng liên kết: lessons("${lesson.id}") khai báo relatedExamIds chứa "${eid}", nhưng đề "${eid}" không liên kết tới "${lesson.id}".`,
        );
      }
    });

    examToLessons.forEach((lidSet, eid) => {
      if (lidSet.has(lesson.id) && !declaredExams.has(eid)) {
        errors.push(
          `Đối xứng liên kết: đề "${eid}" có câu hỏi trỏ tới "${lesson.id}", nhưng lessons("${lesson.id}").relatedExamIds chưa liệt kê "${eid}".`,
        );
      }
    });
  });

  vietnameseTopics.forEach((topic) => {
    const declaredExams = new Set(topic.relatedExamIds || []);
    declaredExams.forEach((eid) => {
      if (!examIds.has(eid)) {
        errors.push(`vietnameseTopics("${topic.id}").relatedExamIds: mã đề "${eid}" không tồn tại.`);
      } else if (!examToTopics.get(eid)?.has(topic.id)) {
        errors.push(
          `Đối xứng liên kết: vietnameseTopics("${topic.id}") khai báo relatedExamIds chứa "${eid}", nhưng đề "${eid}" không có câu nào gắn hasVietnameseTopic="${topic.id}".`,
        );
      }
    });

    examToTopics.forEach((tidSet, eid) => {
      if (tidSet.has(topic.id) && !declaredExams.has(eid)) {
        errors.push(
          `Đối xứng liên kết: đề "${eid}" gắn chuyên đề "${topic.id}", nhưng vietnameseTopics("${topic.id}").relatedExamIds chưa liệt kê "${eid}".`,
        );
      }
    });
  });

  if (overview?.matrixGenres) {
    overview.matrixGenres.forEach((g) => {
      (g.linkedLessonIds || []).forEach((lid) => {
        if (!lessonIds.has(lid)) {
          errors.push(`overview.matrixGenres("${g.id}").linkedLessonIds: mã "${lid}" không tồn tại trong lessons.`);
        }
      });
    });
  }

  if (practiceBank) {
    (practiceBank.quickQuizzes || []).forEach((qz) => {
      if (qz.linkedLessonId && !lessonIds.has(qz.linkedLessonId)) {
        errors.push(`practiceBank.quickQuizzes("${qz.id}").linkedLessonId: mã "${qz.linkedLessonId}" không tồn tại.`);
      }
      if (qz.vietnameseTopicId && !topicIds.has(qz.vietnameseTopicId)) {
        errors.push(
          `practiceBank.quickQuizzes("${qz.id}").vietnameseTopicId: mã "${qz.vietnameseTopicId}" không tồn tại.`,
        );
      }
    });

    (practiceBank.errorFixExercises || []).forEach((ex) => {
      if (ex.topicId && !topicIds.has(ex.topicId)) {
        errors.push(`practiceBank.errorFixExercises("${ex.id}").topicId: mã "${ex.topicId}" không tồn tại.`);
      }
    });

    (practiceBank.essayPrompts || []).forEach((ep) => {
      if (ep.lessonId && !lessonIds.has(ep.lessonId)) {
        errors.push(`practiceBank.essayPrompts("${ep.id}").lessonId: mã "${ep.lessonId}" không tồn tại.`);
      }
    });
  }

  flashcards.forEach((card) => {
    if (card.linkedId && !lessonIds.has(card.linkedId) && !topicIds.has(card.linkedId)) {
      errors.push(`flashcards("${card.id}").linkedId: mã "${card.linkedId}" không khớp lesson hay vietnameseTopic nào.`);
    }
  });

  checklist.forEach((item) => {
    (item.relatedLessonIds || []).forEach((lid) => {
      if (!lessonIds.has(lid)) {
        errors.push(`checklist("${item.id}").relatedLessonIds: mã "${lid}" không tồn tại.`);
      }
    });
  });

  // 4. Kiểm tra đủ số lượng thành phẩm khi chạy ở chế độ --full (Phase 7 & Phase 11)
  const lessonsByLevel = { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 };
  lessons.forEach((l) => {
    if (lessonsByLevel[l.level] !== undefined) lessonsByLevel[l.level] += 1;
  });

  const examsByGroup = { truyen: 0, tho: 0, nlxh: 0 };
  exams.forEach((e) => {
    if (examsByGroup[e.group] !== undefined) examsByGroup[e.group] += 1;
  });

  if (full) {
    if (lessons.length !== FULL_MODE_TARGETS.lessons) {
      errors.push(`[FULL] lessons: yêu cầu đủ ${FULL_MODE_TARGETS.lessons} dạng (hiện có ${lessons.length}).`);
    }
    for (const lvl of LESSON_LEVELS) {
      const expected = FULL_MODE_TARGETS.lessonsByLevel[lvl];
      if (lessonsByLevel[lvl] !== expected) {
        errors.push(`[FULL] lessons mức "${lvl}": yêu cầu đủ ${expected} dạng (hiện có ${lessonsByLevel[lvl]}).`);
      }
    }
    if (vietnameseTopics.length !== FULL_MODE_TARGETS.vietnameseTopics) {
      errors.push(
        `[FULL] vietnameseTopics: yêu cầu đủ ${FULL_MODE_TARGETS.vietnameseTopics} chuyên đề (hiện có ${vietnameseTopics.length}).`,
      );
    }
    if (checklist.length !== FULL_MODE_TARGETS.checklist) {
      errors.push(
        `[FULL] checklist: yêu cầu đủ ${FULL_MODE_TARGETS.checklist} hạng mục (hiện có ${checklist.length}).`,
      );
    }
    if (exams.length !== FULL_MODE_TARGETS.exams) {
      errors.push(`[FULL] exams: yêu cầu đủ ${FULL_MODE_TARGETS.exams} đề mẫu (hiện có ${exams.length}).`);
    }
    for (const grp of EXAM_GROUPS) {
      const expected = FULL_MODE_TARGETS.examsByGroup[grp];
      if (examsByGroup[grp] !== expected) {
        errors.push(`[FULL] exams nhóm "${grp}": yêu cầu đủ ${expected} đề (hiện có ${examsByGroup[grp]}).`);
      }
    }
    const quizCount = practiceBank?.quickQuizzes?.length ?? 0;
    if (quizCount < FULL_MODE_TARGETS.quickQuizzesMin) {
      errors.push(
        `[FULL] practiceBank.quickQuizzes: yêu cầu tối thiểu ${FULL_MODE_TARGETS.quickQuizzesMin} câu (hiện có ${quizCount}).`,
      );
    }
    const errFixCount = practiceBank?.errorFixExercises?.length ?? 0;
    if (errFixCount < FULL_MODE_TARGETS.errorFixMin) {
      errors.push(
        `[FULL] practiceBank.errorFixExercises: yêu cầu tối thiểu ${FULL_MODE_TARGETS.errorFixMin} bài (hiện có ${errFixCount}).`,
      );
    }
    const essayCount = practiceBank?.essayPrompts?.length ?? 0;
    if (essayCount < FULL_MODE_TARGETS.essayPromptsMin) {
      errors.push(
        `[FULL] practiceBank.essayPrompts: yêu cầu tối thiểu ${FULL_MODE_TARGETS.essayPromptsMin} đề Câu 5 (hiện có ${essayCount}).`,
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      lessonsCount: lessons.length,
      lessonsByLevel,
      vietnameseTopicsCount: vietnameseTopics.length,
      examsCount: exams.length,
      examsByGroup,
      examQuestionsCount: exams.reduce((acc, e) => acc + (e.questions?.length ?? 0), 0),
      examWordCounts: exams.map((e) => ({
        id: e.id,
        declared: e.wordCount,
        computed: countPassageWords(e.passage),
      })),
      quickQuizzesCount: practiceBank?.quickQuizzes?.length ?? 0,
      errorFixCount: practiceBank?.errorFixExercises?.length ?? 0,
      essayPromptsCount: practiceBank?.essayPrompts?.length ?? 0,
      flashcardsCount: flashcards.length,
      checklistCount: checklist.length,
    },
  };
}
