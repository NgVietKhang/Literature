/**
 * Bộ thẻ lật (Flashcards) ôn cấp tốc trước giờ thi Đọc hiểu Ngữ văn 12 (TP.HCM).
 *
 * - Phase 2: Khởi tạo trọn bộ thẻ cho Ma trận Sở TP.HCM & 10 Dạng Nhận biết (`flashcardsNhanBiet`).
 * - Phase 3: Sẽ bổ sung thẻ cho 7 Dạng Thông hiểu & 3 Dạng Vận dụng Câu 5.
 * - Phase 4: Sẽ bổ sung thẻ cho 4 Chuyên đề Tiếng Việt (Phụ lục 6).
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md`
 * Hợp đồng dữ liệu: `FlashcardItem` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').FlashcardItem[]} */
export const flashcardsNhanBiet = [
  {
    id: 'fc-nb-00a',
    category: 'nhan-biet',
    tag: 'Ma trận Sở TP.HCM',
    front: 'Phạm vi ngữ liệu Đọc hiểu Ngữ văn 12 (Sở GD&ĐT TP.HCM) gồm 5 loại văn bản nào? Thể loại nào KHÔNG thi?',
    back: 'Ngữ liệu ngoài SGK (≤ 700 chữ) chỉ rơi vào 5 loại:\n1) Tiểu thuyết (hiện đại / trào phúng / tâm lí)\n2) Truyện ngắn\n3) Truyện truyền kì\n4) Thơ (hiện đại, tượng trưng / siêu thực)\n5) Văn bản nghị luận xã hội.\n• Lưu ý: KHÔNG thi Hài kịch ở phần Đọc hiểu.',
    tip: 'Đề gồm 5 câu (5,0đ): Nhận biết 1,0đ (C1–2) • Thông hiểu 2,0đ (C3–4) • Vận dụng 2,0đ (C5).',
  },
  {
    id: 'fc-nb-00b',
    category: 'nhan-biet',
    tag: 'Nguyên tắc vàng',
    front: '4 nguyên tắc vàng chấm điểm của Sở GD&ĐT TP.HCM để không mất điểm oan là gì?',
    back: '1) Chấm theo ý & từ khóa → tách gạch đầu dòng rạch ròi từng lớp ý.\n2) Luôn trích dẫn ngắn nguyên văn trong ngoặc kép "..." trước khi phân tích.\n3) Nhận biết ngắn gọn đúng trọng tâm; hễ thấy "chính / chủ yếu" chỉ ghi DUY NHẤT 1 đáp án.\n4) Câu sửa lỗi Tiếng Việt phải viết lại trọn vẹn cả câu mới hoàn chỉnh.',
    tip: 'Phân bổ 30 phút vàng: Nhận biết 5–7p • Thông hiểu 10–12p • Câu 5 12–15p • Soát bài 3p.',
  },
  {
    id: 'fc-nb-01',
    category: 'nhan-biet',
    tag: 'Dạng 1 • Ngôi kể',
    front: 'Phân biệt nhanh Ngôi thứ nhất và Ngôi thứ ba cùng kiểu người kể chuyện tương ứng?',
    back: '• Ngôi thứ nhất: Xưng "tôi, ta, mình, chúng tôi" ở lời kể → Người kể chuyện hạn tri (nhân vật chính hoặc nhân vật phụ chứng kiến).\n• Ngôi thứ ba: Người kể giấu mình, gọi nhân vật bằng tên riêng hoặc "hắn, anh, chị, ông, bà..." → Người kể chuyện toàn tri (biết suốt nội tâm nhiều nhân vật) hoặc bán toàn tri.',
    tip: 'Không nhầm chữ "tôi" trong lời thoại trực tiếp của nhân vật thành ngôi kể thứ nhất; không gọi người kể là "tác giả".',
    linkedId: 'dang-01',
  },
  {
    id: 'fc-nb-02',
    category: 'nhan-biet',
    tag: 'Dạng 2 • Điểm nhìn',
    front: 'Cần phân biệt những loại điểm nhìn trần thuật nào khi làm Câu 1–2 ngữ liệu Truyện?',
    back: '1) Điểm nhìn người kể chuyện (quan sát từ vị trí người kể) vs. Điểm nhìn nhân vật (qua ánh mắt, cảm nhận nhân vật X).\n2) Điểm nhìn bên ngoài (hành động, ngoại hình, lời nói thấy được) vs. Điểm nhìn bên trong (tâm trạng, suy nghĩ, cảm xúc ẩn kín).\n3) Sự dịch chuyển điểm nhìn: Từ người kể sang nhân vật hoặc từ nhân vật A sang nhân vật B.',
    tip: 'Truyện ngôi thứ ba hoàn toàn có thể dịch chuyển vào điểm nhìn bên trong của nhân vật.',
    linkedId: 'dang-02',
  },
  {
    id: 'fc-nb-03',
    category: 'nhan-biet',
    tag: 'Dạng 3 • Bối cảnh',
    front: 'Công thức trả lời nhanh câu hỏi xác định bối cảnh (không gian, thời gian), nhân vật chính, sự kiện chính?',
    back: '• Không gian: Chép rõ địa điểm/môi trường cụ thể xuất hiện trong văn bản.\n• Thời gian: Chép rõ mốc thời gian/mùa/buổi/giai đoạn lịch sử.\n• Nhân vật chính: Tên nhân vật giữ vai trò trung tâm của mạch sự kiện.\n• Sự kiện chính: Tóm gọn biến cố cốt lõi trong 1 câu súc tích.',
    tip: 'Tránh trả lời mơ hồ kiểu "làng quê", "buổi tối" khi văn bản có chi tiết địa điểm và mốc thời gian cụ thể.',
    linkedId: 'dang-03',
  },
  {
    id: 'fc-nb-04',
    category: 'nhan-biet',
    tag: 'Dạng 4 • Yếu tố kì ảo',
    front: 'Dấu hiệu nhận diện yếu tố kì ảo (Truyện truyền kì) và lưu ý tối quan trọng để đạt trọn 0,5đ?',
    back: '• Dấu hiệu: Ma quỷ, thần tiên, cõi âm – cõi dương giao hòa, người chết sống lại, hóa thân, phép thuật, giấc mộng báo trước...\n• Lưu ý sống còn: Trích ĐẦY ĐỦ tất cả các chi tiết xuất hiện trong văn bản, đặt nguyên văn trong ngoặc kép "...", tuyệt đối không tự ý tóm tắt làm mất từ khóa gốc.',
    tip: 'Rà từ câu đầu tới câu cuối đoạn trích để không bỏ sót chi tiết kì ảo nằm ở đoạn kết.',
    linkedId: 'dang-04',
  },
  {
    id: 'fc-nb-05a',
    category: 'nhan-biet',
    tag: 'Dạng 5 • 7 Thể thơ',
    front: 'Mẹo đếm nhanh 4–6 dòng thơ đầu để gọi đúng tên 7 thể thơ phổ biến?',
    back: '• 5 chữ đều nhau → Thơ năm chữ (ngũ ngôn).\n• 7 chữ đều nhau → Thơ bảy chữ.\n• 8 chữ đều nhau → Thơ tám chữ.\n• 6 chữ xen 8 chữ → Thơ lục bát.\n• 7–7–6–8 lặp lại → Song thất lục bát.\n• 4 dòng 7 chữ (Đường luật) → Thất ngôn tứ tuyệt; 8 dòng 7 chữ → Thất ngôn bát cú.\n• Số chữ không đều, vần nhịp linh hoạt → Thơ tự do.',
    tip: 'Phải đếm ít nhất 4–6 dòng (và rà nhanh cả đoạn) để tránh nhầm Thơ tự do thành thơ bảy chữ/tám chữ.',
    linkedId: 'dang-05',
  },
  {
    id: 'fc-nb-05b',
    category: 'nhan-biet',
    tag: 'Dạng 5 • Tránh nhầm thể thơ',
    front: 'Vì sao không được ghi "Thơ hiện đại" hay "Thơ mới" làm đáp án câu hỏi xác định thể thơ?',
    back: '"Thơ hiện đại", "Thơ mới" hay "Thơ trữ tình" là phong trào/loại hình, KHÔNG phải tên thể thơ.\n• Nếu các dòng dài ngắn không đều → ghi chính xác: Thơ tự do.\n• Nếu nhiều khổ đều 7 chữ không ràng buộc niêm đối Đường luật → ghi: Thơ bảy chữ.',
    tip: 'Luôn dùng đúng thuật ngữ thể thơ chuẩn: năm chữ, bảy chữ, tám chữ, lục bát, song thất lục bát, thất ngôn tứ tuyệt/bát cú, tự do.',
    linkedId: 'dang-05',
  },
  {
    id: 'fc-nb-06',
    category: 'nhan-biet',
    tag: 'Dạng 6 • Chủ thể trữ tình',
    front: 'Phân biệt rạch ròi Nhân vật trữ tình và Đối tượng trữ tình trong bài thơ?',
    back: '• Nhân vật trữ tình: Người TRỰC TIẾP bộc lộ cảm xúc trong bài thơ (thường xưng "tôi, anh, em, con, ta" hoặc ẩn mình — chính là tác giả).\n• Đối tượng trữ tình: Người, sự vật, hiện tượng KHƠI NGUỒN cảm xúc (mẹ, quê hương, người yêu, đất nước, mùa thu...).',
    tip: 'Bài thơ con viết về mẹ: Nhân vật trữ tình là người con; Đối tượng trữ tình là người mẹ — tuyệt đối không đảo ngược!',
    linkedId: 'dang-06',
  },
  {
    id: 'fc-nb-07',
    category: 'nhan-biet',
    tag: 'Dạng 7 • Hình ảnh & BPTT',
    front: 'Câu Nhận biết 0,5đ yêu cầu "Chỉ ra biện pháp tu từ / hình ảnh biểu tượng" cần viết đủ mấy vế?',
    back: '• Chỉ ra từ ngữ/hình ảnh/biểu tượng: Liệt kê đầy đủ, trích nguyên văn trong ngoặc kép "...", đúng phạm vi khổ/dòng đề hỏi.\n• Chỉ ra BPTT (0,5đ): BẮT BUỘC đủ 2 vế = Gọi đúng tên BPTT (0,25đ) + Trích dẫn cụm từ ngữ/hình ảnh chứa BPTT trong ngoặc kép (0,25đ).',
    tip: 'Chỉ gọi tên BPTT mà không trích dẫn chứng sẽ mất ngay một nửa số điểm (0,25đ).',
    linkedId: 'dang-07',
  },
  {
    id: 'fc-nb-08',
    category: 'nhan-biet',
    tag: 'Dạng 8 • Luận đề NLXH',
    front: '3 vị trí vàng tìm nhanh Luận đề (vấn đề nghị luận) và quy tắc gọi tên đạt trọn 0,5đ?',
    back: '• 3 vị trí vàng: (1) Nhan đề văn bản (nếu có), (2) Câu mở đầu đoạn 1, (3) Câu kết luận đoạn cuối.\n• Quy tắc gọi tên: Khái quát bằng MỘT cụm danh từ nêu đúng trọng tâm (VD: "Vai trò của sự tự học đối với người trẻ trong thời đại số").',
    tip: 'Tránh ghi quá cụt ngủn 1–2 chữ (như "tự học") hoặc chép nguyên cả đoạn mở đầu dài dòng.',
    linkedId: 'dang-08',
  },
  {
    id: 'fc-nb-09',
    category: 'nhan-biet',
    tag: 'Dạng 9 • Luận điểm – Lí lẽ – Bằng chứng',
    front: 'Phân biệt nhanh Luận điểm, Lí lẽ và Bằng chứng (dẫn chứng) trong văn bản NLXH?',
    back: '• Luận điểm: Câu nêu ý kiến/nhận định chính của một đoạn (thường ở đầu hoặc cuối đoạn).\n• Lí lẽ: Những câu giải thích, phân tích "tại sao", "như thế nào" để làm rõ luận điểm.\n• Bằng chứng: Số liệu, tên nhân vật có thật, sự kiện lịch sử/xã hội, kết quả nghiên cứu, câu danh ngôn trích dẫn.',
    tip: 'Khi trả lời phải trích nguyên văn câu/dữ kiện tương ứng trong ngoặc kép "...", không nhầm câu lí lẽ thành bằng chứng.',
    linkedId: 'dang-09',
  },
  {
    id: 'fc-nb-10a',
    category: 'nhan-biet',
    tag: 'Dạng 10 • 6 TTLL',
    front: 'Kể tên và dấu hiệu nhận diện nhanh 6 Thao tác lập luận (TTLL)?',
    back: '1) Giải thích: Cắt nghĩa khái niệm ("...là gì?").\n2) Phân tích: Chia nhỏ vấn đề ra từng khía cạnh để mổ xẻ.\n3) Chứng minh: Đưa dẫn chứng thực tế, số liệu để khẳng định.\n4) Bình luận: Đánh giá đúng – sai, tốt – xấu, nêu quan điểm.\n5) So sánh: Đặt hai đối tượng cạnh nhau thấy giống và khác.\n6) Bác bỏ: Chỉ ra sai lầm của quan điểm trái ngược và gạt bỏ.',
    tip: 'Không nhầm "Nghị luận" (là PTBĐ) vào danh sách 6 Thao tác lập luận.',
    linkedId: 'dang-10',
  },
  {
    id: 'fc-nb-10b',
    category: 'nhan-biet',
    tag: 'Dạng 10 • 6 PTBĐ',
    front: 'Kể tên 6 Phương thức biểu đạt (PTBĐ) và bẫy từ khóa cần tuyệt đối tránh?',
    back: '• 6 PTBĐ: Tự sự, Miêu tả, Biểu cảm, Nghị luận, Thuyết minh, Hành chính – công vụ.\n• Bẫy từ khóa: Hễ đề hỏi "chính" hoặc "chủ yếu" → BẮT BUỘC chỉ ghi DUY NHẤT 1 đáp án (Truyện → Tự sự; Thơ → Biểu cảm; NLXH → Nghị luận).',
    tip: 'Ghi thừa 2–3 đáp án khi đề hỏi "chính / chủ yếu" sẽ bị giám khảo trừ điểm do không xác định được yếu tố chủ đạo.',
    linkedId: 'dang-10',
  },
];

/**
 * Danh sách thẻ lật xuất mặc định của module `flashcards.js`.
 * Phase 3 & Phase 4 sẽ mở rộng mảng này bằng dữ liệu Thông hiểu, Vận dụng và Tiếng Việt.
 */
export const flashcards = [...flashcardsNhanBiet];
