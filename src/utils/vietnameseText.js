/**
 * Tiện ích chuẩn hóa tiếng Việt (hỗ trợ tìm kiếm không dấu / có dấu)
 * và bảng ánh xạ nhãn hiển thị học thuật dùng chung cho Phase 8–10.
 */

/**
 * Chuẩn hóa chuỗi tiếng Việt về dạng chữ thường, bỏ dấu thanh và chuyển đ -> d.
 * @param {string} [str='']
 * @returns {string}
 */
export function normalizeVietnamese(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Kiểm tra chuỗi đích có khớp toàn bộ từ khóa truy vấn (không phân biệt có dấu / không dấu).
 * @param {string} haystack
 * @param {string} query
 * @returns {boolean}
 */
export function matchesVietnameseQuery(haystack, query) {
  const normalizedQuery = normalizeVietnamese(query);
  if (!normalizedQuery) return true;
  const normalizedHaystack = normalizeVietnamese(haystack);
  const terms = normalizedQuery.split(' ').filter(Boolean);
  return terms.every((term) => normalizedHaystack.includes(term));
}

/**
 * Định dạng số thứ tự dạng bài hai chữ số (1 -> "01", 11 -> "11").
 * @param {number} num
 * @returns {string}
 */
export function formatLessonNumber(num) {
  return String(num).padStart(2, '0');
}

export const LEVEL_META = Object.freeze({
  'nhan-biet': {
    id: 'nhan-biet',
    label: 'Nhận biết',
    shortLabel: 'Nhận biết',
    scoreLabel: '1,0đ (Câu 1–2)',
    tone: 'nhan-biet',
    ringTone: 'jade',
    searchTerms: 'nhan biet cau 1 cau 2 0.5 1.0',
  },
  'thong-hieu': {
    id: 'thong-hieu',
    label: 'Thông hiểu',
    shortLabel: 'Thông hiểu',
    scoreLabel: '2,0đ (Câu 3–4)',
    tone: 'thong-hieu',
    ringTone: 'ochre',
    searchTerms: 'thong hieu cau 3 cau 4 1.0 2.0',
  },
  'van-dung': {
    id: 'van-dung',
    label: 'Vận dụng',
    shortLabel: 'Vận dụng',
    scoreLabel: '2,0đ (Câu 5)',
    tone: 'van-dung',
    ringTone: 'vermilion',
    searchTerms: 'van dung cau 5 2.0',
  },
});

export const GENRE_META = Object.freeze({
  truyen: {
    id: 'truyen',
    label: 'Truyện',
    fullLabel: 'Truyện (Tiểu thuyết / Truyện ngắn / Truyền kì)',
    tone: 'jade',
    searchTerms: 'truyen tieu thuyet truyen ngan truyen ki',
  },
  tho: {
    id: 'tho',
    label: 'Thơ',
    fullLabel: 'Thơ (Hiện đại / Tượng trưng / Siêu thực)',
    tone: 'ochre',
    searchTerms: 'tho tu do tuong trung sieu thuc',
  },
  nlxh: {
    id: 'nlxh',
    label: 'NLXH',
    fullLabel: 'Nghị luận xã hội',
    tone: 'vermilion',
    searchTerms: 'nlxh nghi luan xa hoi luan de luan diem',
  },
  chung: {
    id: 'chung',
    label: 'Chung',
    fullLabel: 'Áp dụng chung cả 3 nhóm',
    tone: 'neutral',
    searchTerms: 'chung moi the loai tong hop',
  },
});

export const EXAM_GROUP_META = Object.freeze({
  truyen: {
    id: 'truyen',
    label: 'Nhóm 1 • Truyện',
    shortLabel: 'Truyện',
    tone: 'jade',
  },
  tho: {
    id: 'tho',
    label: 'Nhóm 2 • Thơ',
    shortLabel: 'Thơ',
    tone: 'ochre',
  },
  nlxh: {
    id: 'nlxh',
    label: 'Nhóm 3 • Nghị luận xã hội',
    shortLabel: 'NLXH',
    tone: 'vermilion',
  },
});

export const VIETNAMESE_TOPIC_LABELS = Object.freeze({
  'noi-mia': 'Nói mỉa',
  'nghich-ngu': 'Nghịch ngữ',
  'loi-logic': 'Lỗi logic',
  'cau-mo-ho': 'Câu mơ hồ',
});

/**
 * Tìm danh sách đề mẫu tương ứng với từng ô trong Ma trận 5 thể loại Sở TP.HCM.
 * @param {{ id: string, group: string }} matrixGenre
 * @param {Array<{ id: string, group: string, subGenre: string }>} allExams
 */
export function findExamsForMatrixGenre(matrixGenre, allExams) {
  if (!matrixGenre || !Array.isArray(allExams)) return [];
  const groupExams = allExams.filter((exam) => exam.group === matrixGenre.group);
  if (matrixGenre.id === 'tieu-thuyet') {
    const matched = groupExams.filter((exam) =>
      normalizeVietnamese(exam.subGenre).includes('tieu thuyet'),
    );
    return matched.length > 0 ? matched : groupExams.slice(0, 1);
  }
  if (matrixGenre.id === 'truyen-ngan') {
    const matched = groupExams.filter((exam) =>
      normalizeVietnamese(exam.subGenre).includes('truyen ngan'),
    );
    return matched.length > 0 ? matched : groupExams.slice(1, 2);
  }
  if (matrixGenre.id === 'truyen-truyen-ki') {
    const matched = groupExams.filter((exam) =>
      normalizeVietnamese(exam.subGenre).includes('truyen ki'),
    );
    return matched.length > 0 ? matched : groupExams.slice(2, 3);
  }
  return groupExams;
}
