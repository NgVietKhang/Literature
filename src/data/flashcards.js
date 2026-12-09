/**
 * Bộ thẻ lật (Flashcards) ôn cấp tốc trước giờ thi Đọc hiểu Ngữ văn 12 (TP.HCM).
 *
 * - Phase 2: Khởi tạo trọn bộ thẻ cho Ma trận Sở TP.HCM & 10 Dạng Nhận biết (`flashcardsNhanBiet`).
 * - Phase 3: Bổ sung trọn bộ thẻ cho 7 Dạng Thông hiểu (`flashcardsThongHieu`) &
 *   3 Dạng Vận dụng Câu 5 kèm mẫu câu mở đầu – chuyển ý (`flashcardsVanDung`).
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

/** @type {import('../schemas/contentSchemas.js').FlashcardItem[]} */
export const flashcardsThongHieu = [
  {
    id: 'fc-th-11a',
    category: 'thong-hieu',
    tag: 'Dạng 11 • BPTT 3 lớp ý',
    front: 'Công thức 3 lớp ý bất bại khi phân tích tác dụng Biện pháp tu từ (1,0 điểm) gồm những lớp nào?',
    back: '1) Chỉ ra (0,25đ): Gọi đúng tên BPTT + trích dẫn ngắn nguyên văn trong ngoặc kép "...".\n2) Tác dụng nghệ thuật (0,25đ): Nêu đúng hiệu quả hình thức ứng với nhóm BPTT.\n3) Tác dụng nội dung (0,50đ): Nhấn mạnh nội dung cụ thể của câu/đoạn + thái độ, tình cảm của tác giả đối với đối tượng.',
    tip: 'Thiếu trích dẫn ở lớp 1 mất ngay 0,25đ; nói chung chung không gắn ngữ liệu ở lớp 3 mất 0,50đ.',
    linkedId: 'dang-11',
  },
  {
    id: 'fc-th-11b',
    category: 'thong-hieu',
    tag: 'Dạng 11 • 5 nhóm BPTT',
    front: 'Từ khóa "Tác dụng nghệ thuật (0,25đ)" chuẩn xác cho 5 nhóm BPTT thường gặp là gì?',
    back: '1) Ẩn dụ / Hoán dụ / So sánh / Nhân hóa: Sinh động, gợi hình, gợi cảm, giàu sức biểu đạt, tạo liên tưởng sâu sắc.\n2) Điệp ngữ / Điệp cấu trúc: Tạo nhịp điệu, âm hưởng nhịp nhàng; tăng tính nhấn mạnh và sức thuyết phục.\n3) Liệt kê: Diễn tả đầy đủ, sâu sắc, toàn diện nhiều khía cạnh của đối tượng.\n4) Đối lập / Tương phản: Tạo sự cân đối, làm nổi bật sự khác biệt gay gắt hoặc mâu thuẫn sâu sắc.\n5) Câu hỏi tu từ: Tạo sắc thái băn khoăn, day dứt hoặc khẳng định ngầm, khơi gợi suy ngẫm.',
    tip: 'Tuyệt đối không viết câu sáo rỗng "làm câu văn hay hơn" cho mọi biện pháp.',
    linkedId: 'dang-11',
  },
  {
    id: 'fc-th-12',
    category: 'thong-hieu',
    tag: 'Dạng 12 • Chi tiết & Kì ảo',
    front: 'Công thức 3 lớp ý phân tích vai trò / ý nghĩa chi tiết tiêu biểu hoặc yếu tố kì ảo trong Truyện?',
    back: '1) Nghệ thuật tự sự (0,25đ): Giúp cốt truyện hấp dẫn, lôi cuốn, kịch tính, tạo bước ngoặt (với yếu tố kì ảo: tạo không khí huyền ảo, kì bí đặc trưng).\n2) Nhân vật & hiện thực (0,50đ): Khắc họa rõ nét tính cách, tâm trạng, số phận nhân vật X; phản ánh chân thực bức tranh xã hội / quy luật cuộc sống.\n3) Tư tưởng tác giả (0,25đ): Gửi gắm thái độ (ngợi ca / đồng cảm / phê phán) và ước mơ/thông điệp công lí, nhân văn.',
    tip: 'Với truyện truyền kì, luôn nối "cái ảo" trở về phản ánh "cái thực" và ước mơ công lí nhân văn.',
    linkedId: 'dang-12',
  },
  {
    id: 'fc-th-13',
    category: 'thong-hieu',
    tag: 'Dạng 13 • 3 trường hợp Điểm nhìn',
    front: 'Phân biệt tác dụng của 3 trường hợp Ngôi kể / Điểm nhìn / Sự dịch chuyển điểm nhìn?',
    back: '1) Ngôi thứ nhất / Điểm nhìn bên trong: Mang tính chân thực như lời chứng kiến trực tiếp; đi sâu thế giới nội tâm thầm kín; tạo sự đồng cảm gần gũi.\n2) Ngôi thứ ba / Điểm nhìn toàn tri: Linh hoạt bao quát không gian, thời gian, nhiều nhân vật và sự kiện phức tạp; giữ cái nhìn khách quan, sắc sảo.\n3) Sự dịch chuyển điểm nhìn: Soi chiếu sự việc, nhân vật từ nhiều góc độ đa chiều, tránh phiến diện; làm nổi bật diễn biến tâm lí tinh tế và sự thấu hiểu sâu sắc của nhà văn.',
    tip: 'Với câu hỏi "sự dịch chuyển điểm nhìn", luôn chỉ rõ dịch chuyển TỪ AI SANG AI trước khi nêu tác dụng.',
    linkedId: 'dang-13',
  },
  {
    id: 'fc-th-14',
    category: 'thong-hieu',
    tag: 'Dạng 14 • Giải thích ý nghĩa',
    front: 'Công thức 3 bước giải thích ý nghĩa câu văn / dòng thơ / hình ảnh biểu tượng / nhan đề?',
    back: '1) Nghĩa đen / bề mặt (0,25đ): Giải thích nghĩa gốc của các từ khóa/hình ảnh quan trọng.\n2) Nghĩa bóng / hàm ý / biểu tượng (0,50đ): Suy ra ý nghĩa ẩn dụ, trạng thái tâm hồn hoặc chân lí cuộc sống (thơ tượng trưng/siêu thực: chỉ rõ sự tương giao vật chất – tinh thần/tiềm thức).\n3) Khái quát giá trị (0,25đ): Gói gọn chủ đề chính của văn bản và khơi gợi suy ngẫm sâu sắc.',
    tip: 'Không nhảy cóc bỏ qua nghĩa đen và không diễn xuôi lặp lại nguyên chữ của câu hỏi.',
    linkedId: 'dang-14',
  },
  {
    id: 'fc-th-15',
    category: 'thong-hieu',
    tag: 'Dạng 15 • Nhận xét nhân vật & tác giả',
    front: 'Công thức 3 bước nhận xét tính cách, tâm trạng nhân vật hoặc thái độ, tình cảm của tác giả?',
    back: '1) Khái quát nhận xét (0,50đ): Dùng 2–3 tính từ chuẩn xác, sắc nét (VD: điềm đạm, bao dung, giàu tự trọng / trân trọng, xót thương, lên án gay gắt...).\n2) Chứng minh ngắn bắt buộc (0,25đ): Trích dẫn ngắn hành động, lời nói, hình ảnh trong ngoặc kép "...".\n3) Ý nghĩa (0,25đ): Góp phần làm sáng tỏ tư tưởng chủ đạo của văn bản.',
    tip: 'Nhận xét suông không có trích dẫn chứng nguyên văn trong ngoặc kép sẽ mất ngay 0,25đ.',
    linkedId: 'dang-15',
  },
  {
    id: 'fc-th-16',
    category: 'thong-hieu',
    tag: 'Dạng 16 • Quan hệ lập luận NLXH',
    front: 'Công thức 3 bước phân tích mối quan hệ giữa Luận điểm – Lí lẽ – Bằng chứng trong NLXH?',
    back: '1) Vai trò của lí lẽ (0,25đ): Cắt nghĩa, phân tích rõ bản chất và tầm quan trọng của vấn đề.\n2) Vai trò của bằng chứng (0,25đ): Trích ngắn bằng chứng xác thực → minh họa thực tế, tăng độ tin cậy.\n3) Mối quan hệ & tác dụng chung (0,50đ): Lí lẽ và bằng chứng gắn kết chặt chẽ, bổ trợ lẫn nhau nhằm làm sáng tỏ luận điểm [nêu rõ luận điểm], giúp bài viết sắc bén, logic, giàu sức thuyết phục.',
    tip: 'Bắt buộc gọi tên cụ thể luận điểm được làm sáng tỏ để ăn trọn 0,50đ lớp tổng hợp.',
    linkedId: 'dang-16',
  },
  {
    id: 'fc-th-17a',
    category: 'thong-hieu',
    tag: 'Dạng 17 • Chủ đề & Thông điệp',
    front: 'Phân biệt Chủ đề và Tư tưởng / Thông điệp chính để không mất nửa điểm ở Dạng 17?',
    back: '• Chủ đề (0,50đ): Vấn đề đời sống trung tâm mà văn bản tập trung phản ánh / ngợi ca / bàn luận.\n• Tư tưởng / Thông điệp (0,50đ): Thái độ, bài học sâu sắc tác giả gửi gắm ("con người cần [thông điệp 1], đồng thời biết [thông điệp 2]").',
    tip: 'Luôn tách riêng 2 gạch đầu dòng: Chủ đề (nói về cái gì?) và Thông điệp (nhắn nhủ bài học gì?).',
    linkedId: 'dang-17',
  },
  {
    id: 'fc-th-17b',
    category: 'thong-hieu',
    tag: 'Dạng 17 • Cấu tứ thơ',
    front: '4 mô hình Cấu tứ / Mạch cảm xúc thơ phổ biến và công thức nhận xét đạt trọn 1,0đ?',
    back: '• 4 mô hình cấu tứ thường gặp: (1) Từ ngoại cảnh đến nội tâm; (2) Từ quá khứ đến hiện tại/tương lai; (3) Đối lập giữa A và B; (4) Xoay quanh hình ảnh / biểu tượng trung tâm X.\n• Công thức 2 bước: (1) Chỉ rõ mạch tổ chức cảm xúc từ mở đầu đến kết bài (0,50đ) → (2) Tác dụng: Tạo sự liền mạch, độc đáo, làm nổi bật tư tưởng chủ đạo (0,50đ).',
    tip: 'Không nhầm "cấu tứ" với "thể thơ" hay phân tích lẻ tẻ từng biện pháp tu từ.',
    linkedId: 'dang-17',
  },
];

/** @type {import('../schemas/contentSchemas.js').FlashcardItem[]} */
export const flashcardsVanDung = [
  {
    id: 'fc-vd-18a',
    category: 'van-dung',
    tag: 'Dạng 18 • Khung 4 bước (2,0đ)',
    front: 'Khung 4 bước ăn trọn 2,0/2,0 điểm cho Câu 5 dạng Bày tỏ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần)?',
    back: '1) Khẳng định rõ lập trường (0,25đ): Chốt ngay câu đầu (đồng tình / không đồng tình / đồng tình một phần).\n2) Lí giải chiều chính (0,75đ): Đưa ít nhất 2 lí lẽ độc lập ("Thứ nhất,... Thứ hai,...") về nhận thức & thực tiễn.\n3) Mở rộng / Phản đề nhẹ (0,50đ): "Tuy nhiên,..." chỉ rõ ngoại lệ hoặc cách áp dụng linh hoạt, tránh cực đoan.\n4) Liên hệ bản thân / thực tế (0,50đ): Chốt 1 hành động cụ thể của bản thân hoặc người trẻ (có thể lồng ví dụ ngắn).',
    tip: 'Viết đủ dung lượng chuẩn 10–12 dòng (dành 12–15 phút); bài sơ sài 3–4 dòng chỉ đạt 0,5–0,75đ.',
    linkedId: 'dang-18',
  },
  {
    id: 'fc-vd-18b',
    category: 'van-dung',
    tag: 'Dạng 18 • Mẹo Đồng tình một phần',
    front: 'Khi nào nên chọn "Đồng tình một phần" ở Câu 5 Dạng 18 và triển khai ra sao để ghi điểm tư duy phản biện?',
    back: '• Dấu hiệu nhận diện: Nhận định chứa từ khóa tuyệt đối ("chỉ cần", "luôn luôn", "hoàn toàn", "duy nhất", "mọi... đều...") hoặc vấn đề có hai mặt lợi – hại.\n• Cách triển khai: Bước 2 phân tích phần hợp lí, giá trị tích cực (0,75đ) → Bước 3 xoáy thẳng vào mặt hạn chế/ngoại lệ của từ khóa tuyệt đối (0,50đ).',
    tip: 'Chọn "đồng tình một phần" đúng chỗ giúp bài viết sắc sảo, cân bằng và vượt trội hơn hẳn cách viết xuôi chiều.',
    linkedId: 'dang-18',
  },
  {
    id: 'fc-vd-19',
    category: 'van-dung',
    tag: 'Dạng 19 • Thông điệp 4 bước (2,0đ)',
    front: 'Khung 4 bước ăn trọn 2,0/2,0 điểm cho Câu 5 dạng Rút ra thông điệp / bài học ý nghĩa nhất?',
    back: '1) Chọn DUY NHẤT 1 thông điệp sắc nét (0,25đ): Viết thành câu khẳng định/khuyên nhủ rõ ràng, tránh liệt kê 3–4 bài học.\n2) Lí giải 2 chiều thuận – nghịch (1,00đ): Chiều thuận (nếu thực hiện → được gì?) + Chiều nghịch (nếu thiếu → hậu quả gì?).\n3) Gắn bối cảnh hiện đại (0,25đ): Đặt vào đời sống người trẻ (áp lực đồng trang lứa, MXH, thời đại AI biến động).\n4) Nêu 2 hành động cụ thể (0,50đ): 1 việc trong học tập + 1 việc trong đời sống hằng ngày.',
    tip: 'Cặp lí giải Thuận – Nghịch chiếm trọn 1,00đ (nửa số điểm Câu 5) — tuyệt đối không bỏ sót chiều nghịch!',
    linkedId: 'dang-19',
  },
  {
    id: 'fc-vd-20',
    category: 'van-dung',
    tag: 'Dạng 20 • Tác động & So sánh (2,0đ)',
    front: 'Khung 3 bước ăn trọn 2,0/2,0 điểm cho Câu 5 dạng Tác động văn bản / So sánh trải nghiệm hoặc tác phẩm khác?',
    back: '1) Điểm kết nối / tương đồng (0,75đ): Nêu chi tiết/hình ảnh/tư tưởng trong văn bản gợi nhớ trải nghiệm thực tế hoặc tác phẩm khác (chỉ rõ điểm giống).\n2) Nét riêng / điểm khác biệt (0,50đ): Phân tích sắc thái độc đáo về bối cảnh, nghệ thuật hoặc tư tưởng của văn bản đọc hiểu.\n3) Đánh giá tác động 3 tầng (0,75đ): Thay đổi Nhận thức → Bồi đắp Cảm xúc → Điều chỉnh Hành động / thái độ sống.',
    tip: 'Không kể lể quá dài về trải nghiệm mà quên Bước 2 (nét riêng của văn bản đọc hiểu — 0,50đ).',
    linkedId: 'dang-20',
  },
  {
    id: 'fc-vd-cau-noi-1',
    category: 'van-dung',
    tag: 'Câu 5 • Mẫu câu mở đầu',
    front: 'Bộ mẫu câu mở đầu sắc gọn cho 3 dạng Câu 5 (Dạng 18, Dạng 19, Dạng 20) để chốt ngay 0,25đ dòng đầu tiên?',
    back: '• Dạng 18: "Em đồng tình một phần (hoặc hoàn toàn đồng tình) với quan điểm [nhắc lại nhận định]."\n• Dạng 19: "Từ những suy ngẫm trong văn bản, thông điệp có ý nghĩa nhất đối với em là: [1 câu thông điệp sắc nét]."\n• Dạng 20: "Chi tiết/tư tưởng [trích ngắn] trong văn bản gợi cho em sự đồng điệu sâu sắc với [trải nghiệm / tác phẩm X]."',
    tip: 'Đi thẳng vào yêu cầu đề ngay câu 1, tuyệt đối không mở bài rườm rà kiểu "Từ xưa đến nay trong cuộc sống...".',
    linkedId: 'dang-18',
  },
  {
    id: 'fc-vd-cau-noi-2',
    category: 'van-dung',
    tag: 'Câu 5 • Mẫu câu chuyển ý ăn điểm',
    front: 'Kho cụm từ chuyển ý học thuật giúp bài viết Câu 5 mạch lạc, đủ phản đề, chiều nghịch và liên hệ hành động?',
    back: '• Triển khai 2 lí lẽ: "Thứ nhất, không thể phủ nhận rằng... Thứ hai, trên phương diện thực tiễn..."\n• Lật chiều nghịch (D19): "Ngược lại, nếu đánh mất điểm tựa ấy, con người rất dễ..."\n• Phản đề nhẹ (D18): "Tuy nhiên, nhìn ở góc độ đa chiều hơn, cần vận dụng linh hoạt để tránh cực đoan như..."\n• Gắn thời đại & hành động: "Trong bối cảnh người trẻ hôm nay giữa vòng xoáy mạng xã hội và kỷ nguyên AI... Bản thân em sẽ bắt đầu từ hai hành động thiết thực:..."',
    tip: 'Dùng từ nối mạch lạc giúp giám khảo định vị chính xác từng bước ba-rem (0,25đ – 0,50đ – 0,75đ) chỉ trong 10 giây quét bài.',
    linkedId: 'dang-19',
  },
];

/**
 * Danh sách thẻ lật xuất mặc định của module `flashcards.js`.
 * Phase 4 sẽ bổ sung thêm `flashcardsTiengViet` cho 4 Chuyên đề Tiếng Việt (Phụ lục 6).
 */
export const flashcards = [
  ...flashcardsNhanBiet,
  ...flashcardsThongHieu,
  ...flashcardsVanDung,
];
