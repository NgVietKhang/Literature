import {
  exams as defaultExams,
  flashcards as defaultFlashcards,
  lessons as defaultLessons,
  practiceBank as defaultPracticeBank,
  vietnameseTopics as defaultVietnameseTopics,
} from '../data/index.js';
import { formatLessonNumber, LEVEL_META } from './vietnameseText.js';

/**
 * Tính toán gợi ý "Bước học tiếp theo" thông minh dựa trên tiến độ thực tế
 * của học sinh (hàm thuần, không phụ thuộc side-effect).
 *
 * Luôn trả về đối tượng:
 * {
 *   badge: string,
 *   tone: 'jade' | 'ochre' | 'vermilion',
 *   title: string,
 *   reason: string,
 *   primaryAction: { label: string, to: string },
 *   secondaryAction: { label: string, to: string },
 * }
 */
export function getNextStudyStep(progress, data = {}) {
  const lessons = data.lessons ?? defaultLessons;
  const exams = data.exams ?? defaultExams;
  const practiceBank = data.practiceBank ?? defaultPracticeBank;
  const flashcards = data.flashcards ?? defaultFlashcards;
  const vietnameseTopics = data.vietnameseTopics ?? defaultVietnameseTopics;

  const masteredSet = new Set(progress?.masteredLessons ?? []);
  const flashcardMap = progress?.flashcards ?? {};
  const examMap = progress?.exams ?? {};
  const essayMap = progress?.essays ?? {};
  const errorFixMap = progress?.errorFixes ?? {};
  const quizMistakes = progress?.quizMistakeCounts ?? {};
  const quizHistory = progress?.quizHistory ?? [];

  const firstLesson = lessons[0];
  const firstExam = exams[0];

  const viewedExamsCount = Object.values(examMap).filter((entry) => entry?.viewed).length;
  const gradedExamsCount = Object.values(examMap).filter(
    (entry) => entry?.selfGraded && (entry?.checkedSegmentIds?.length ?? 0) > 0,
  ).length;
  const knownFlashcardsCount = Object.values(flashcardMap).filter((s) => s === 'known').length;
  const reviewCardIds = Object.entries(flashcardMap)
    .filter(([, status]) => status === 'review')
    .map(([id]) => id);
  const completedErrorFixCount = Object.values(errorFixMap).filter(
    (entry) => entry?.completed,
  ).length;
  const gradedEssaysCount = Object.values(essayMap).filter(
    (entry) => (entry?.checkedStepIds?.length ?? 0) > 0,
  ).length;
  const draftedEssaysCount = Object.values(essayMap).filter(
    (entry) => entry?.draft && entry.draft.trim().length > 0,
  ).length;

  const hasAnyActivity =
    masteredSet.size > 0 ||
    viewedExamsCount > 0 ||
    knownFlashcardsCount > 0 ||
    reviewCardIds.length > 0 ||
    completedErrorFixCount > 0 ||
    draftedEssaysCount > 0 ||
    gradedEssaysCount > 0 ||
    quizHistory.length > 0;

  // 1. Người mới bắt đầu: đi thẳng vào Dạng 01 (Nhận biết 0,5đ dễ lấy điểm nhất)
  if (!hasAnyActivity && firstLesson) {
    return {
      badge: 'Khởi hành lộ trình',
      tone: 'jade',
      title: `Bắt đầu từ Dạng ${formatLessonNumber(firstLesson.number)}: ${firstLesson.title}`,
      reason:
        'Câu 1–2 Nhận biết là phần dễ ăn trọn 1,0/1,0 điểm nhất trong 5 phút đầu. Nắm chắc công thức Dạng 01 trước để tạo đà tự tin.',
      primaryAction: {
        label: `Học Dạng ${formatLessonNumber(firstLesson.number)} ngay`,
        to: `/dang-bai/${firstLesson.id}`,
      },
      secondaryAction: {
        label: 'Soi thử Đề mẫu 01',
        to: firstExam ? `/de-mau/${firstExam.id}` : '/de-mau',
      },
    };
  }

  // 2. Có câu hay sai ở Trắc nghiệm phản xạ: ưu tiên vá đúng lỗ hổng
  const mistakeEntries = Object.entries(quizMistakes)
    .filter(([, count]) => Number(count) > 0)
    .sort((a, b) => b[1] - a[1]);

  if (mistakeEntries.length > 0) {
    const [topQuizId, mistakeCount] = mistakeEntries[0];
    const matchedQuiz = practiceBank.quickQuizzes.find((q) => q.id === topQuizId);

    if (matchedQuiz?.vietnameseTopicId) {
      const topic = vietnameseTopics.find((t) => t.id === matchedQuiz.vietnameseTopicId);
      if (topic) {
        return {
          badge: 'Ôn đúng điểm yếu',
          tone: 'vermilion',
          title: `Củng cố chuyên đề ${topic.shortTitle}`,
          reason: `Bạn từng nhầm ${mistakeCount} lần ở câu “${matchedQuiz.subCategory}”. Xem lại sơ đồ 3 bước nhận diện để không mất điểm oan ở câu Tiếng Việt.`,
          primaryAction: {
            label: `Mở chuyên đề ${topic.shortTitle}`,
            to: `/tieng-viet/${topic.id}`,
          },
          secondaryAction: {
            label: 'Luyện sửa lỗi Tiếng Việt',
            to: '/luyen-tap?tab=error',
          },
        };
      }
    }

    if (matchedQuiz?.linkedLessonId) {
      const weakLesson = lessons.find((l) => l.id === matchedQuiz.linkedLessonId);
      if (weakLesson && !masteredSet.has(weakLesson.id)) {
        return {
          badge: 'Ôn đúng điểm yếu',
          tone: 'vermilion',
          title: `Rà lại Dạng ${formatLessonNumber(weakLesson.number)}: ${weakLesson.title}`,
          reason: `Bạn từng nhầm ${mistakeCount} lần ở câu “${matchedQuiz.subCategory}”. Xem lại công thức và bẫy giám khảo của dạng này rồi làm lại Trắc nghiệm.`,
          primaryAction: {
            label: `Ôn Dạng ${formatLessonNumber(weakLesson.number)}`,
            to: `/dang-bai/${weakLesson.id}`,
          },
          secondaryAction: {
            label: 'Làm lại Trắc nghiệm',
            to: '/luyen-tap?tab=quiz',
          },
        };
      }
    }
  }

  // 3. Có thẻ Flashcard đã đánh dấu "Cần ôn lại"
  if (reviewCardIds.length > 0) {
    const firstReviewCard = flashcards.find((card) => card.id === reviewCardIds[0]);
    if (firstReviewCard) {
      return {
        badge: 'Thẻ cần ôn lại',
        tone: 'ochre',
        title: `Ôn ngay ${reviewCardIds.length} thẻ Flashcard chưa thuộc`,
        reason: `Thẻ đang chờ bạn nhớ kỹ: “${firstReviewCard.tag}”. Chỉ mất 2 phút lật nhanh để biến công thức thành phản xạ phòng thi.`,
        primaryAction: {
          label: 'Mở thẻ cần ôn lại',
          to: `/on-cap-toc?tool=flashcards&card=${firstReviewCard.id}`,
        },
        secondaryAction: {
          label: 'Vào Thư viện 20 Dạng',
          to: '/dang-bai',
        },
      };
    }
  }

  // 4. Đã nắm nhiều dạng (>= 5 dạng) nhưng chưa soi đề mẫu nào -> gợi ý thực chiến ngay trên Đề mẫu
  const unviewedExam = exams.find((exam) => !examMap[exam.id]?.viewed);
  if (masteredSet.size >= 5 && viewedExamsCount === 0 && firstExam) {
    return {
      badge: 'Thực chiến đề mẫu',
      tone: 'jade',
      title: `Soi ba-rem thực tế trên Đề mẫu 01: ${firstExam.title}`,
      reason: `Bạn đã nắm vững ${masteredSet.size}/${lessons.length} dạng bài. Hãy mở Phòng Soi Đề để áp dụng công thức và soi dẫn chứng hai chiều trực tiếp trên ngữ liệu.`,
      primaryAction: {
        label: 'Mở Đề mẫu Truyện 01',
        to: `/de-mau/${firstExam.id}`,
      },
      secondaryAction: {
        label: 'Học tiếp các dạng còn lại',
        to: '/dang-bai',
      },
    };
  }

  // 5. Đang học dở các dạng Nhận biết -> Thông hiểu -> Vận dụng
  const levelsOrder = ['nhan-biet', 'thong-hieu', 'van-dung'];
  for (const levelId of levelsOrder) {
    const levelLessons = lessons.filter((item) => item.level === levelId);
    const nextLesson = levelLessons.find((item) => !masteredSet.has(item.id));
    if (nextLesson) {
      const levelMastered = levelLessons.filter((item) => masteredSet.has(item.id)).length;
      const meta = LEVEL_META[levelId];
      const tone =
        levelId === 'nhan-biet' ? 'jade' : levelId === 'thong-hieu' ? 'ochre' : 'vermilion';

      const secondaryAction =
        levelId === 'nhan-biet'
          ? { label: 'Thử Trắc nghiệm phản xạ', to: '/luyen-tap?tab=quiz' }
          : levelId === 'thong-hieu'
            ? {
                label: unviewedExam ? 'Soi 1 Đề mẫu ngay' : '4 Chuyên đề Tiếng Việt',
                to: unviewedExam ? `/de-mau/${unviewedExam.id}` : '/tieng-viet',
              }
            : { label: 'Mở Xưởng viết Câu 5', to: '/luyen-tap?tab=essay' };

      return {
        badge: `Đang học · ${meta.label}`,
        tone,
        title: `Tiếp tục Dạng ${formatLessonNumber(nextLesson.number)}: ${nextLesson.title}`,
        reason: `Bạn đã nắm ${levelMastered}/${levelLessons.length} dạng mức ${meta.label} (${meta.scoreLabel}). Hoàn tất dạng này để khóa chặt mạch điểm.`,
        primaryAction: {
          label: `Học Dạng ${formatLessonNumber(nextLesson.number)}`,
          to: `/dang-bai/${nextLesson.id}`,
        },
        secondaryAction,
      };
    }
  }

  // 6. Đã nắm trọn 20/20 dạng -> gợi ý soi & tự chấm Đề mẫu còn lại
  const nextUngradedExam = exams.find((exam) => {
    const entry = examMap[exam.id];
    return !(entry?.selfGraded && (entry?.checkedSegmentIds?.length ?? 0) > 0);
  });

  if (nextUngradedExam) {
    return {
      badge: 'Thực chiến 9 Đề mẫu',
      tone: 'jade',
      title: `Tự chấm ba-rem đề: ${nextUngradedExam.title}`,
      reason: `Bạn đã làm chủ đủ ${lessons.length}/${lessons.length} dạng câu hỏi và hoàn thành tự chấm ${gradedExamsCount}/${exams.length} đề mẫu. Thử sức ngay trên ngữ liệu mới.`,
      primaryAction: {
        label: 'Mở Phòng Soi đề mẫu',
        to: `/de-mau/${nextUngradedExam.id}`,
      },
      secondaryAction: {
        label: 'Luyện Xưởng viết Câu 5',
        to: '/luyen-tap?tab=essay',
      },
    };
  }

  // 7. Chưa hoàn thành Xưởng viết Câu 5 (2,0đ)
  if (gradedEssaysCount < practiceBank.essayPrompts.length) {
    return {
      badge: 'Khóa trọn 2,0đ Câu 5',
      tone: 'vermilion',
      title: `Thực hành Xưởng viết Câu 5 (${gradedEssaysCount}/${practiceBank.essayPrompts.length} đề)`,
      reason:
        'Câu 5 chiếm tới 40% tổng điểm Đọc hiểu. Luyện viết đoạn 8–12 dòng có phản đề nhẹ và tự chấm theo ba-rem chuẩn Sở.',
      primaryAction: {
        label: 'Mở Xưởng viết Câu 5',
        to: '/luyen-tap?tab=essay',
      },
      secondaryAction: {
        label: 'Ôn nhanh Flashcard 3D',
        to: '/on-cap-toc?tool=flashcards',
      },
    };
  }

  // 8. Chưa hoàn thành bài Sửa lỗi Tiếng Việt
  if (completedErrorFixCount < practiceBank.errorFixExercises.length) {
    return {
      badge: 'Phụ lục 6 Tiếng Việt',
      tone: 'ochre',
      title: `Hoàn tất bài sửa lỗi Tiếng Việt (${completedErrorFixCount}/${practiceBank.errorFixExercises.length})`,
      reason:
        'Rèn phản xạ viết lại trọn vẹn câu sửa Lỗi logic, Câu mơ hồ, Nói mỉa và Nghịch ngữ để ăn chắc điểm câu Tiếng Việt lồng ghép.',
      primaryAction: {
        label: 'Luyện sửa lỗi Tiếng Việt',
        to: '/luyen-tap?tab=error',
      },
      secondaryAction: {
        label: 'Xem 4 Chuyên đề Tiếng Việt',
        to: '/tieng-viet',
      },
    };
  }

  // 9. Chưa thuộc hết bộ Flashcard
  if (knownFlashcardsCount < flashcards.length) {
    return {
      badge: 'Ôn nhanh trước giờ thi',
      tone: 'jade',
      title: `Lật nốt ${flashcards.length - knownFlashcardsCount} thẻ Flashcard công thức`,
      reason: `Bạn đã thuộc ${knownFlashcardsCount}/${flashcards.length} thẻ. Quét nhanh những thẻ còn lại để ghi nhớ trọn bộ từ khóa ăn điểm.`,
      primaryAction: {
        label: 'Lật Flashcard 3D',
        to: '/on-cap-toc?tool=flashcards',
      },
      secondaryAction: {
        label: 'Rà Checklist 3 phút',
        to: '/on-cap-toc?tool=checklist',
      },
    };
  }

  // 10. Đã sẵn sàng 100%
  return {
    badge: 'Sẵn sàng chinh phục 5,0đ',
    tone: 'jade',
    title: 'Bạn đã hoàn tất toàn bộ lộ trình Đọc hiểu Ngữ văn 12',
    reason:
      'Trước khi vào phòng thi, hãy rà lại 5 bước Checklist 3 phút vàng và bấm giờ 30 phút làm lại một đề bất kỳ để giữ phong độ.',
    primaryAction: {
      label: 'Mở Checklist 3 phút',
      to: '/on-cap-toc?tool=checklist',
    },
    secondaryAction: {
      label: 'Chọn 1 Đề mẫu bấm giờ',
      to: '/de-mau',
    },
  };
}
