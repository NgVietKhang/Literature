/**
 * Dữ liệu Trang Tổng quan: Ma trận Sở GD&ĐT TP.HCM, cấu trúc 5 câu (5,0 điểm),
 * thanh phân bổ 30 phút vàng và 4 nguyên tắc vàng chấm điểm.
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md`
 * Hợp đồng dữ liệu: `OverviewData` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').OverviewData} */
export const overview = {
  title: 'Chinh phục trọn 5,0/5,0 điểm Đọc hiểu Ngữ văn 12',
  subtitle:
    'Hệ thống hóa trọn bộ ma trận đề, 20 dạng câu hỏi có công thức điền khuyết và chiến thuật soi ba-rem từng 0,25 điểm cho Kỳ thi chung HK1 — Sở GD&ĐT TP.HCM (năm học 2026–2027).',
  examContext:
    'Kỳ thi chung HK1 Ngữ văn 12 • Sở GD&ĐT TP.HCM (2026–2027) • Ngữ liệu ngoài SGK (≤ 700 chữ) • 5 câu • 5,0 điểm',
  excludedNote:
    'Phạm vi ngữ liệu ngoài SGK (tối đa 700 chữ) chỉ rơi vào 5 loại văn bản: Tiểu thuyết, Truyện ngắn, Truyện truyền kì, Thơ và Văn bản nghị luận xã hội — KHÔNG thi Hài kịch ở phần Đọc hiểu. Lưu ý: Đề có thể lồng ghép 01 câu Tiếng Việt (Phụ lục 6) vào mức Nhận biết hoặc Thông hiểu.',
  matrixGenres: [
    {
      id: 'tieu-thuyet',
      name: 'Tiểu thuyết (hiện đại / trào phúng / tâm lí)',
      group: 'truyen',
      description:
        'Đoạn trích tiểu thuyết ngoài SGK (≤ 700 chữ), tập trung vào ngôi kể, sự dịch chuyển điểm nhìn trần thuật, diễn biến tâm lí phức tạp hoặc giọng điệu trào phúng, châm biếm.',
      keySignals: [
        'Ngôi kể thứ nhất (hạn tri) hoặc thứ ba (toàn tri / bán toàn tri)',
        'Điểm nhìn bên ngoài – bên trong & sự dịch chuyển điểm nhìn',
        'Giọng điệu trào phúng, biện pháp nói mỉa hoặc nghịch ngữ',
      ],
      linkedLessonIds: [
        'dang-01',
        'dang-02',
        'dang-03',
        'dang-04',
        'dang-11',
        'dang-12',
        'dang-13',
        'dang-14',
        'dang-15',
        'dang-18',
        'dang-20',
      ],
    },
    {
      id: 'truyen-ngan',
      name: 'Truyện ngắn',
      group: 'truyen',
      description:
        'Dung lượng cô đọng, xoay quanh một tình huống truyện giàu sức gợi, chi tiết nghệ thuật đắt giá và chiều sâu tâm trạng, tính cách nhân vật giữa đời sống thường nhật.',
      keySignals: [
        'Bối cảnh không gian – thời gian, nhân vật chính, sự kiện chính',
        'Chi tiết tiêu biểu mang sức nặng khắc họa nhân vật',
        'Ngôi kể, điểm nhìn và biện pháp tu từ trong lời văn tự sự',
      ],
      linkedLessonIds: [
        'dang-01',
        'dang-02',
        'dang-03',
        'dang-04',
        'dang-11',
        'dang-12',
        'dang-13',
        'dang-14',
        'dang-15',
        'dang-19',
        'dang-20',
      ],
    },
    {
      id: 'truyen-truyen-ki',
      name: 'Truyện truyền kì',
      group: 'truyen',
      description:
        'Kết hợp đan xen giữa cốt lõi hiện thực và thế giới kì ảo (cõi âm – cõi dương, hóa thân, giấc mộng, phép thuật) nhằm gửi gắm bài học đạo lí, ước mơ công lí và tư tưởng nhân văn.',
      keySignals: [
        'Yếu tố kì ảo: thần tiên, ma quỷ, cõi âm – dương, hóa thân, giấc mộng báo trước',
        'Không gian – thời gian hư ảo đan cài đời thực',
        'Trích đầy đủ nguyên văn toàn bộ chi tiết kì ảo trong văn bản',
      ],
      linkedLessonIds: [
        'dang-01',
        'dang-03',
        'dang-04',
        'dang-12',
        'dang-14',
        'dang-15',
        'dang-19',
        'dang-20',
      ],
    },
    {
      id: 'tho',
      name: 'Thơ (hiện đại, tượng trưng / siêu thực)',
      group: 'tho',
      description:
        'Bao quát thơ tự do hiện đại, thơ có yếu tố tượng trưng (hình ảnh biểu tượng, tương giao cảm giác) và thơ có yếu tố siêu thực (liên tưởng độc đáo, tiềm thức).',
      keySignals: [
        '7 thể thơ phổ biến (đếm nhanh số tiếng ở 4–6 dòng đầu)',
        'Phân biệt rạch ròi Nhân vật trữ tình vs. Đối tượng trữ tình',
        'Từ ngữ, hình ảnh biểu tượng, cấu tứ và biện pháp tu từ',
      ],
      linkedLessonIds: [
        'dang-05',
        'dang-06',
        'dang-07',
        'dang-11',
        'dang-14',
        'dang-15',
        'dang-17',
        'dang-18',
        'dang-19',
        'dang-20',
      ],
    },
    {
      id: 'nghi-luan-xa-hoi',
      name: 'Văn bản nghị luận xã hội',
      group: 'nlxh',
      description:
        'Bàn luận các vấn đề tư tưởng, đạo lí và thời đại; trọng tâm kiểm tra luận đề, hệ thống luận điểm – lí lẽ – bằng chứng, thao tác lập luận, phương thức biểu đạt và lỗi logic / câu mơ hồ.',
      keySignals: [
        'Luận đề gọi tên bằng cụm danh từ khái quát (nhan đề, câu đầu, câu kết)',
        'Phân biệt chính xác Luận điểm – Lí lẽ – Bằng chứng (dẫn chứng)',
        '6 thao tác lập luận, 6 PTBĐ & chuyên đề Lỗi logic / Câu mơ hồ',
      ],
      linkedLessonIds: [
        'dang-08',
        'dang-09',
        'dang-10',
        'dang-11',
        'dang-14',
        'dang-15',
        'dang-16',
        'dang-18',
        'dang-19',
        'dang-20',
      ],
    },
  ],
  scoreStructure: [
    {
      level: 'nhan-biet',
      label: 'Nhận biết',
      questionsRange: 'Câu 1 (0,5đ) & Câu 2 (0,5đ)',
      points: 1.0,
      ratio: '20%',
      timeBudget: '5–7 phút',
      goal: 'Trả lời ngắn gọn, chính xác, trích dẫn đúng nguyên văn trong ngoặc kép "..." để ăn trọn 1,0/1,0 điểm ngay đầu giờ mà không giải thích lan man.',
    },
    {
      level: 'thong-hieu',
      label: 'Thông hiểu',
      questionsRange: 'Câu 3 (1,0đ) & Câu 4 (1,0đ)',
      points: 2.0,
      ratio: '40%',
      timeBudget: '10–12 phút',
      goal: 'Trình bày gạch đầu dòng theo cấu trúc nhiều lớp ý (0,25đ – 0,5đ/lớp) để không sót ba-rem; sẵn sàng xử lí 01 câu Tiếng Việt Phụ lục 6 nếu đề lồng ghép.',
    },
    {
      level: 'van-dung',
      label: 'Vận dụng',
      questionsRange: 'Câu 5 (2,0đ)',
      points: 2.0,
      ratio: '40%',
      timeBudget: '12–15 phút',
      goal: 'Trọng số rất lớn, quyết định điểm giỏi. Viết mạch lạc 8–12 dòng (hoặc 1 câu chốt + 3–4 gạch đầu dòng sâu), có lí giải 2 chiều, phản đề nhẹ và hành động cụ thể.',
    },
  ],
  timeAllocation: [
    {
      id: 'stage-nb',
      stage: 'Chặng 1 — Nhận biết (Câu 1–2)',
      startMin: 0,
      endMin: 5,
      durationMin: 5,
      target: 'Hoàn tất trọn vẹn 1,0/1,0 điểm (khung linh hoạt 5–7 phút)',
      tip: 'Đọc Câu 1–2 trước khi đọc ngữ liệu để gạch chân ngay dấu hiệu ngôi kể, thể thơ, luận đề hoặc chi tiết cần trích nguyên văn.',
    },
    {
      id: 'stage-th',
      stage: 'Chặng 2 — Thông hiểu (Câu 3–4)',
      startMin: 5,
      endMin: 15,
      durationMin: 10,
      target: 'Hoàn tất trọn vẹn 2,0/2,0 điểm (khung linh hoạt 10–12 phút)',
      tip: 'Chia gạch đầu dòng rõ ràng từng lớp ý (Chỉ ra → Nghệ thuật → Nội dung); luôn trích dẫn ngắn trong ngoặc kép trước khi phân tích.',
    },
    {
      id: 'stage-vd',
      stage: 'Chặng 3 — Vận dụng (Câu 5)',
      startMin: 15,
      endMin: 27,
      durationMin: 12,
      target: 'Hoàn tất trọn vẹn 2,0/2,0 điểm (khung linh hoạt 12–15 phút)',
      tip: 'Bám đúng khung 3–4 bước (lập trường/thông điệp → lí giải 2 chiều → phản đề nhẹ → liên hệ hành động cụ thể), đạt 8–12 dòng chặt chẽ.',
    },
    {
      id: 'stage-review',
      stage: 'Chặng 4 — Soát bài 3 phút vàng',
      startMin: 27,
      endMin: 30,
      durationMin: 3,
      target: 'Rà đủ 5 hạng mục Checklist trước khi chuyển sang phần Viết',
      tip: 'Kiểm tra đánh số Câu 1–5, ngoặc kép trích dẫn, đủ 3 lớp ý BPTT, câu sửa lỗi Tiếng Việt đã viết trọn vẹn và độ sâu Câu 5.',
    },
  ],
  goldenRules: [
    {
      id: 'rule-1',
      number: 1,
      title: 'Chấm theo ý và từ khóa — trình bày gạch đầu dòng rạch ròi',
      summary:
        'Giám khảo Sở GD&ĐT TP.HCM chấm điểm dựa trên từng lớp ý và từ khóa trong ba-rem (mỗi nấc 0,25đ – 0,5đ). Gạch đầu dòng rõ ràng giúp bài làm sáng ý, đi thẳng vào trọng tâm và không bao giờ bị bỏ sót điểm.',
      doExample:
        'Tách 3 gạch đầu dòng rõ ràng ở câu BPTT: (1) Chỉ ra tên BPTT + trích dẫn → (2) Tác dụng nghệ thuật → (3) Tác dụng nội dung & thái độ tác giả.',
      dontExample:
        'Viết liền một khối văn xuôi dài 10 dòng không tách ý, cảm tính lan man khiến giám khảo khó tìm từ khóa chấm điểm.',
    },
    {
      id: 'rule-2',
      number: 2,
      title: 'Luôn trích dẫn ngắn nguyên văn trong ngoặc kép "..." trước khi phân tích',
      summary:
        'Mọi câu hỏi chỉ ra chi tiết tiêu biểu, yếu tố kì ảo, hình ảnh thơ, bằng chứng NLXH hay phân tích BPTT đều đòi hỏi chứng cứ trực tiếp từ văn bản. Tuyệt đối không tự tóm tắt làm mất từ khóa gốc.',
      doExample:
        'Biện pháp tu từ ẩn dụ thể hiện qua hình ảnh "ngọn đèn nhỏ thao thức giữa đêm mưa" kết hợp trích đủ các chi tiết kì ảo trong ngoặc kép.',
      dontExample:
        'Tác giả có dùng hình ảnh ngọn đèn ở đoạn hai rất hay và có vài chi tiết kì ảo về hồn ma (không trích nguyên văn).',
    },
    {
      id: 'rule-3',
      number: 3,
      title: 'Ngắn gọn ở Nhận biết & chỉ ghi 1 đáp án với từ khóa "chính / chủ yếu"',
      summary:
        'Câu 1 và Câu 2 chỉ cần trả lời chính xác, không giải thích dài dòng. Đặc biệt, khi đề hỏi phương thức biểu đạt chính hoặc thao tác lập luận chủ yếu, liệt kê thêm nhiều đáp án thừa sẽ khiến bài bị mất điểm.',
      doExample:
        'Phương thức biểu đạt chính của văn bản là: Nghị luận. (Gọi đúng 1 đáp án duy nhất, đúng trọng tâm câu hỏi).',
      dontExample:
        'Phương thức biểu đạt chính là nghị luận, kết hợp biểu cảm, tự sự và miêu tả để bài viết sinh động hơn.',
    },
    {
      id: 'rule-4',
      number: 4,
      title: 'Viết lại trọn vẹn cả câu đã sửa ở câu Tiếng Việt (Lỗi logic / Câu mơ hồ)',
      summary:
        'Với các câu Tiếng Việt Phụ lục 6 về lỗi logic hoặc câu mơ hồ, thí sinh bắt buộc thực hiện đủ các bước gọi tên/phân tích lỗi và chép lại trọn vẹn câu văn mới hoàn chỉnh, hợp logic hoặc chỉ còn 1 nghĩa duy nhất.',
      doExample:
        'Cách sửa: "Thanh niên cần tích cực rèn luyện kỹ năng tự học trong thời đại số." (Viết lại nguyên câu mới rõ ràng, đúng ngữ pháp).',
      dontExample:
        'Chỉ ghi vắn tắt "Bỏ từ học sinh, sinh viên đi là được" mà không viết lại câu hoàn chỉnh.',
    },
  ],
};
