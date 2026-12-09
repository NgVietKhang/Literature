/**
 * Checklist 3 phút soát bài Đọc hiểu Ngữ văn 12 (Sở GD&ĐT TP.HCM)
 * trước khi chuyển sang phần Làm văn (phút 27 → phút 30).
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md` (Checklist 3 phút soát bài)
 * Hợp đồng dữ liệu: `ChecklistItem` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').ChecklistItem[]} */
export const checklist = [
  {
    id: 'chk-01',
    order: 1,
    title: 'Đã đánh số rõ "Câu 1.", "Câu 2.", "Câu 3.", "Câu 4.", "Câu 5." và tách gạch đầu dòng rạch ròi chưa?',
    riskIfSkipped:
      'Viết liền mạch không đánh số hoặc gộp dính các câu khiến giám khảo khó quét từ khóa theo từng mục ba-rem 0,25đ, dễ bỏ sót ý đúng của bạn.',
    quickCheck30s:
      'Rà nhanh lề trái toàn bộ phần Đọc hiểu: xác nhận đủ 5 đầu mục Câu 1 → Câu 5 rõ ràng; ở Câu 3–4 đã xuống dòng tách gạch đầu dòng từng lớp ý chưa.',
    relatedLessonIds: ['dang-01', 'dang-08', 'dang-11', 'dang-18'],
  },
  {
    id: 'chk-02',
    order: 2,
    title: 'Các câu Nhận biết đã trích chính xác từ ngữ/chi tiết trong ngoặc kép "..." và tuân thủ 1 đáp án cho "chính/chủ yếu" chưa?',
    riskIfSkipped:
      'Không trích dẫn nguyên văn trong ngoặc kép hoặc tự ý tóm tắt làm mất từ khóa gốc (Dạng 4, 7, 9); ghi thừa 2–3 PTBĐ/TTLL khi đề hỏi "chính/chủ yếu" (Dạng 10) sẽ mất ngay 0,25đ–0,5đ dễ ăn nhất.',
    quickCheck30s:
      'Quét Câu 1–2: hễ có yêu cầu chỉ ra chi tiết/hình ảnh/BPTT thì kiểm tra cặp ngoặc kép "..."; hễ đề có chữ "chính" hoặc "chủ yếu" thì chắc chắn chỉ giữ lại DUY NHẤT 1 đáp án.',
    relatedLessonIds: ['dang-04', 'dang-07', 'dang-09', 'dang-10'],
  },
  {
    id: 'chk-03',
    order: 3,
    title: 'Câu Biện pháp tu từ / Thông hiểu đã đủ 3 lớp ý (Chỉ ra – Tác dụng nghệ thuật – Tác dụng nội dung & thái độ) chưa?',
    riskIfSkipped:
      'Bỏ quên trích dẫn ở lớp 1 mất 0,25đ; viết sáo rỗng "làm câu văn hay hơn" mất 0,25đ nghệ thuật; quên gắn nội dung cụ thể của văn bản và thái độ tác giả mất trọn 0,50đ.',
    quickCheck30s:
      'Đếm nhanh 3 gạch đầu dòng ở câu BPTT/Thông hiểu: (1) Tên BPTT + "..."? (2) Từ khóa nghệ thuật đúng nhóm? (3) Nội dung cụ thể của đoạn trích + thái độ tác giả?',
    relatedLessonIds: ['dang-11', 'dang-12', 'dang-14', 'dang-15'],
  },
  {
    id: 'chk-04',
    order: 4,
    title: 'Nếu có câu Tiếng Việt (Lỗi logic / Câu mơ hồ / Nói mỉa / Nghịch ngữ): Đã viết lại TRỌN VẸN câu đã sửa chưa?',
    riskIfSkipped:
      'Với Lỗi logic hoặc Câu mơ hồ, nếu chỉ ghi mẹo tắt kiểu "bỏ từ X" hoặc không tách rõ 2 cách hiểu (Câu mơ hồ) mà không chép lại trọn câu mới hoàn chỉnh sẽ mất ngay 0,50đ.',
    quickCheck30s:
      'Kiểm tra câu Tiếng Việt: đã gọi tên đúng lỗi/biện pháp chưa; với Câu mơ hồ đã có đủ "Cách hiểu 1" và "Cách hiểu 2" chưa; và dòng chốt đã là một câu mới đầy đủ chủ – vị – dấu chấm chưa.',
    relatedLessonIds: ['dang-11', 'dang-16'],
  },
  {
    id: 'chk-05',
    order: 5,
    title: 'Câu 5 (2,0 điểm) đã đủ dung lượng chuẩn 8–12 dòng, có phản đề/chiều nghịch và liên hệ hành động cụ thể chưa?',
    riskIfSkipped:
      'Câu 5 chiếm tới 40% tổng điểm Đọc hiểu; bài viết sơ sài 3–5 dòng hoặc chỉ nói xuôi chiều thiếu phản đề/chiều nghịch và thiếu hành động bản thân sẽ bị kẹt ở mức 0,75–1,25/2,0 điểm.',
    quickCheck30s:
      'Ước lượng nhanh độ dài (đạt 10–12 dòng chữ viết tay) và tìm 3 dấu mốc: câu chốt lập trường/thông điệp ở dòng 1, từ nối lật ngược ("Tuy nhiên..." / "Ngược lại...") ở giữa đoạn, và hành động thiết thực ở 2 câu cuối.',
    relatedLessonIds: ['dang-18', 'dang-19', 'dang-20'],
  },
];
