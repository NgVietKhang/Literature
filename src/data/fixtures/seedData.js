/**
 * Dữ liệu khung tối thiểu (Seed Data) phục vụ Phase 0 & Phase 1.
 * Đạt 100% chuẩn hợp đồng dữ liệu trong `src/schemas/contentSchemas.js`
 * để kiểm thử validator và phát triển Design System trước khi biên soạn nội dung thật (Phase 2 → 7).
 */

export const seedOverview = {
  title: 'Chinh phục 5,0/5,0 điểm Đọc hiểu Ngữ văn 12',
  subtitle: 'Lộ trình học theo ma trận Sở GD&ĐT TP.HCM (HK1 2026–2027) — soi ba-rem từng 0,25 điểm.',
  examContext: 'Kỳ thi chung HK1 Ngữ văn 12 • Sở GD&ĐT TP.HCM • 5 câu Đọc hiểu • 5,0 điểm • Chiến lược 30 phút',
  excludedNote: 'Lưu ý ma trận Sở TP.HCM: Phần Đọc hiểu thi 5 loại văn bản (Tiểu thuyết, Truyện ngắn, Truyện truyền kì, Thơ, Nghị luận xã hội) — KHÔNG thi Hài kịch.',
  matrixGenres: [
    {
      id: 'tieu-thuyet',
      name: 'Tiểu thuyết',
      group: 'truyen',
      description: 'Tập trung ngôi kể, điểm nhìn dịch chuyển, ngôn ngữ trào phúng hoặc nội tâm nhân vật.',
      keySignals: ['Ngôi kể thứ ba toàn tri / bán toàn tri', 'Dịch chuyển điểm nhìn', 'Giọng điệu châm biếm / nói mỉa'],
      linkedLessonIds: ['dang-01'],
    },
    {
      id: 'truyen-ngan',
      name: 'Truyện ngắn',
      group: 'truyen',
      description: 'Tình huống truyện cô đọng, chi tiết nghệ thuật đắt giá và diễn biến tâm lí nhân vật.',
      keySignals: ['Chi tiết tiêu biểu', 'Tình huống truyện', 'Tâm trạng nhân vật'],
      linkedLessonIds: ['dang-01', 'dang-11'],
    },
    {
      id: 'truyen-truyen-ki',
      name: 'Truyện truyền kì',
      group: 'truyen',
      description: 'Kết hợp yếu tố hiện thực và yếu tố kì ảo nhằm gửi gắm tư tưởng nhân văn.',
      keySignals: ['Yếu tố kì ảo', 'Không gian – thời gian hư ảo', 'Bài học đạo lí'],
      linkedLessonIds: ['dang-01'],
    },
    {
      id: 'tho',
      name: 'Thơ (Hiện đại / Tượng trưng / Siêu thực)',
      group: 'tho',
      description: 'Nhận diện thể thơ, nhân vật trữ tình, biểu tượng, cấu tứ và biện pháp tu từ.',
      keySignals: ['Thể thơ tự do / bảy chữ', 'Hình ảnh biểu tượng', 'Biện pháp tu từ'],
      linkedLessonIds: ['dang-11'],
    },
    {
      id: 'nghi-luan-xa-hoi',
      name: 'Nghị luận xã hội',
      group: 'nlxh',
      description: 'Xác định luận đề, luận điểm – lí lẽ – bằng chứng, lồng ghép Tiếng Việt (lỗi logic, câu mơ hồ).',
      keySignals: ['Luận đề & thao tác lập luận', 'Mối quan hệ lí lẽ – bằng chứng', 'Chuyên đề Tiếng Việt'],
      linkedLessonIds: ['dang-18'],
    },
  ],
  scoreStructure: [
    {
      level: 'nhan-biet',
      label: 'Nhận biết',
      questionsRange: 'Câu 1 – Câu 2',
      points: 1.0,
      ratio: '20%',
      timeBudget: '5–7 phút',
      goal: 'Lấy trọn 1,0/1,0 điểm nhanh, chính xác, không rơi điểm vặt.',
    },
    {
      level: 'thong-hieu',
      label: 'Thông hiểu',
      questionsRange: 'Câu 3 – Câu 4',
      points: 2.0,
      ratio: '40%',
      timeBudget: '10–12 phút',
      goal: 'Trả lời đủ lớp ý (Chỉ ra + Nghệ thuật + Nội dung) theo từng nấc 0,25đ.',
    },
    {
      level: 'van-dung',
      label: 'Vận dụng',
      questionsRange: 'Câu 5',
      points: 2.0,
      ratio: '40%',
      timeBudget: '12–15 phút',
      goal: 'Viết mạch lạc 8–12 dòng, đủ lập trường, lí giải 2 chiều và liên hệ thực tế.',
    },
  ],
  timeAllocation: [
    {
      id: 'stage-nb',
      stage: 'Nhận biết (Câu 1–2)',
      startMin: 0,
      endMin: 6,
      durationMin: 6,
      target: 'Hoàn tất Câu 1 & Câu 2 (1,0đ)',
      tip: 'Đọc câu hỏi trước khi đọc ngữ liệu để khoanh đúng chi tiết cần trích.',
    },
    {
      id: 'stage-th',
      stage: 'Thông hiểu (Câu 3–4)',
      startMin: 6,
      endMin: 16,
      durationMin: 10,
      target: 'Hoàn tất Câu 3 & Câu 4 (2,0đ)',
      tip: 'Chia gạch đầu dòng rõ từng lớp ý, luôn có trích dẫn ngắn trong ngoặc kép.',
    },
    {
      id: 'stage-vd',
      stage: 'Vận dụng (Câu 5)',
      startMin: 16,
      endMin: 27,
      durationMin: 11,
      target: 'Hoàn tất Câu 5 (2,0đ)',
      tip: 'Bám sát khung 4 bước, viết khoảng 10–12 dòng có phản đề nhẹ và hành động cụ thể.',
    },
    {
      id: 'stage-review',
      stage: 'Soát bài 3 phút',
      startMin: 27,
      endMin: 30,
      durationMin: 3,
      target: 'Rà đủ 5 mục Checklist trước khi chuyển sang phần Làm văn',
      tip: 'Kiểm tra trích dẫn nguyên văn, số lượng đáp án ở câu hỏi "chính/chủ yếu" và câu sửa lỗi trọn vẹn.',
    },
  ],
  goldenRules: [
    {
      id: 'rule-1',
      number: 1,
      title: 'Chấm theo ý & từ khóa, không chấm theo độ dài lan man',
      summary: 'Giám khảo quét tìm từng lớp ý 0,25đ – 0,5đ. Trình bày tách bạch giúp không bị sót ý.',
      doExample: 'Tách 3 gạch đầu dòng: Chỉ ra → Tác dụng nghệ thuật → Tác dụng nội dung.',
      dontExample: 'Viết một đoạn văn dài 12 dòng dính liền khiến giám khảo khó tìm từ khóa.',
    },
    {
      id: 'rule-2',
      number: 2,
      title: 'Gọi tên chính xác + trích dẫn ngắn trong ngoặc kép "..."',
      summary: 'Mọi câu hỏi về BPTT, chi tiết tiêu biểu hay nói mỉa đều yêu cầu bằng chứng cụ thể từ ngữ liệu.',
      doExample: 'Biện pháp tu từ so sánh qua hình ảnh "ký ức như ngọn đèn dầu leo lét".',
      dontExample: 'Tác giả sử dụng biện pháp so sánh rất hay ở đoạn hai.',
    },
    {
      id: 'rule-3',
      number: 3,
      title: 'Cảnh giác từ khóa "chính / chủ yếu" — chỉ ghi 1 đáp án',
      summary: 'Ở các câu nhận biết PTBĐ chính hoặc thao tác lập luận chính, liệt kê nhiều đáp án sẽ bị mất điểm.',
      doExample: 'Phương thức biểu đạt chính: Nghị luận.',
      dontExample: 'Phương thức biểu đạt chính: Nghị luận, biểu cảm, tự sự.',
    },
    {
      id: 'rule-4',
      number: 4,
      title: 'Câu sửa lỗi Tiếng Việt phải viết lại trọn vẹn câu đúng',
      summary: 'Không chỉ chỉ ra lỗi sai rồi bỏ lửng; bắt buộc viết lại hoàn chỉnh câu mới đúng logic / một nghĩa.',
      doExample: 'Viết đầy đủ câu đã sửa, đảm bảo đúng ngữ pháp và giữ nguyên ý định ban đầu.',
      dontExample: 'Chỉ ghi "bỏ chữ..." mà không chép lại thành câu hoàn chỉnh.',
    },
  ],
};

export const seedLessons = [
  {
    id: 'dang-01',
    number: 1,
    level: 'nhan-biet',
    genre: 'truyen',
    title: 'Xác định ngôi kể và người kể chuyện',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định ngôi kể của đoạn trích trên."',
      'Đề hỏi: "Người kể chuyện trong văn bản thuộc kiểu nào (toàn tri / hạn tri)?"',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Gọi đúng ngôi kể',
        points: '0,25đ',
        template: 'Đoạn trích sử dụng ngôi kể [thứ nhất / thứ ba].',
        tips: 'Kiểm tra sự xuất hiện của đại từ xưng "tôi" trong lời người kể (không tính trong lời thoại).',
        placeholders: [
          {
            token: '[thứ nhất / thứ ba]',
            hint: 'Chọn duy nhất 1 ngôi kể chính của đoạn trích',
            example: 'thứ ba',
          },
        ],
      },
      {
        label: 'Bước 2 — Xác định kiểu người kể chuyện',
        points: '0,25đ',
        template: 'Người kể chuyện [giấu mình, toàn tri / xưng "tôi", hạn tri] vì [dấu hiệu trong ngữ liệu].',
        tips: 'Nếu người kể biết hết suy nghĩ thầm kín của nhiều nhân vật → toàn tri.',
      },
    ],
    subCases: [
      {
        name: 'Ngôi thứ nhất (người kể chuyện hạn tri)',
        effect: 'Người kể xưng "tôi", trực tiếp tham gia hoặc chứng kiến sự việc; tạo độ chân thực, gần gũi.',
      },
      {
        name: 'Ngôi thứ ba (người kể chuyện toàn tri / bán toàn tri)',
        effect: 'Người kể giấu mình, gọi nhân vật bằng tên riêng hoặc đại từ; bao quát linh hoạt không gian và nội tâm.',
      },
    ],
    pitfalls: [
      'Nhầm chữ "tôi" nằm trong lời thoại trực tiếp của nhân vật thành ngôi kể thứ nhất.',
      'Chỉ ghi "ngôi thứ ba" mà quên nêu kiểu người kể chuyện toàn tri/hạn tri khi đề yêu cầu cả hai.',
    ],
    workedExample: {
      context: 'Ông Hai lặng lẽ đứng bên hiên nhà, lòng thắt lại khi nghe tiếng gió rít qua mái tôn cũ. Trong đầu ông vẫn vang lên lời hẹn của đứa con trai từ mùa mưa năm ngoái.',
      question: 'Xác định ngôi kể và kiểu người kể chuyện trong đoạn văn trên.',
      fullScoreAnswer: [
        'Ngôi kể: ngôi thứ ba.',
        'Kiểu người kể chuyện: người kể chuyện toàn tri (giấu mình, gọi nhân vật là "ông Hai" và thấu suốt diễn biến nội tâm "lòng thắt lại", "trong đầu ông vẫn vang lên...").',
      ],
      weakAnswer: 'Đoạn văn kể theo ngôi thứ ba vì tác giả đứng ngoài kể lại câu chuyện của ông Hai.',
      weakDiagnosis: 'Thiếu vế xác định kiểu người kể chuyện (toàn tri) và nhầm khái niệm "tác giả" với "người kể chuyện" — dễ mất 0,25 điểm.',
      weakHighlights: ['tác giả đứng ngoài kể lại'],
    },
    relatedExamIds: ['de-seed-01'],
  },
  {
    id: 'dang-11',
    number: 11,
    level: 'thong-hieu',
    genre: 'chung',
    title: 'Phân tích tác dụng biện pháp tu từ (Công thức 3 lớp ý)',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Chỉ ra và nêu tác dụng của biện pháp tu từ được sử dụng trong câu/đoạn..."',
      'Đề hỏi: "Phân tích hiệu quả nghệ thuật của biện pháp tu từ..."',
    ],
    formulaSteps: [
      {
        label: 'Lớp 1 — Chỉ ra tên BPTT & dẫn chứng nguyên văn',
        points: '0,25đ',
        template: 'Biện pháp tu từ [tên BPTT] được thể hiện qua hình ảnh/từ ngữ "[trích dẫn ngắn nguyên văn]".',
        tips: 'Bắt buộc có cả tên biện pháp lẫn từ ngữ trích dẫn cụ thể.',
        placeholders: [
          { token: '[tên BPTT]', hint: 'So sánh, ẩn dụ, nhân hóa, điệp cấu trúc, liệt kê...', example: 'so sánh' },
          { token: '[trích dẫn ngắn nguyên văn]', hint: 'Trích đúng cụm từ chứa BPTT', example: 'ánh đèn như vệt nắng còn sót lại' },
        ],
      },
      {
        label: 'Lớp 2 — Tác dụng về mặt nghệ thuật (hình thức)',
        points: '0,25đ',
        template: 'Giúp câu văn/câu thơ thêm [giàu hình ảnh, gợi cảm / nhịp điệu nhịp nhàng, tăng sức nhấn mạnh].',
        tips: 'Gắn sát đặc trưng từng nhóm BPTT (nhóm gợi hình vs nhóm tạo nhịp điệu).',
      },
      {
        label: 'Lớp 3 — Tác dụng về mặt nội dung & thái độ tác giả',
        points: '0,50đ',
        template: 'Làm nổi bật [đặc điểm đối tượng / tâm trạng nhân vật]; qua đó thể hiện [tình cảm, thái độ của tác giả].',
        tips: 'Đây là lớp chiếm nửa số điểm (0,5đ), luôn gắn sát ngữ cảnh cụ thể của bài.',
      },
    ],
    subCases: [
      {
        name: 'Nhóm tạo hình ảnh (So sánh, Ẩn dụ, Nhân hóa, Hoán dụ)',
        effect: 'Tăng sức gợi hình, gợi cảm, giúp đối tượng hiện lên sinh động, có hồn và giàu chiều sâu liên tưởng.',
      },
      {
        name: 'Nhóm tạo nhịp điệu (Điệp ngữ, Điệp cấu trúc, Liệt kê)',
        effect: 'Tạo nhịp điệu cân đối, giọng điệu tha thiết/hùng hồn và nhấn mạnh mạnh mẽ nội dung biểu đạt.',
      },
    ],
    pitfalls: [
      'Gọi tên BPTT nhưng không trích dẫn cụm từ minh họa → mất ngay 0,25đ lớp 1.',
      'Nói chung chung "làm câu văn thêm hay, sinh động" mà không gắn với nội dung cụ thể của đoạn trích → mất 0,5đ lớp 3.',
    ],
    workedExample: {
      context: 'Ánh đèn dầu trên chiếc bàn gỗ cũ như một đốm lửa nhỏ giữ ấm cả góc phố chìm trong sương lạnh.',
      question: 'Chỉ ra và phân tích tác dụng của biện pháp tu từ trong câu văn trên.',
      fullScoreAnswer: [
        'Chỉ ra (0,25đ): Biện pháp tu từ so sánh qua cụm từ "Ánh đèn dầu... như một đốm lửa nhỏ".',
        'Tác dụng nghệ thuật (0,25đ): Tăng sức gợi hình, gợi cảm, giúp hình ảnh ánh đèn trở nên ấm áp, gần gũi và giàu sức gợi.',
        'Tác dụng nội dung (0,50đ): Nhấn mạnh vẻ đẹp bình dị mà bền bỉ của sự sẻ chia, niềm hy vọng giữa không gian lạnh lẽo; thể hiện cái nhìn trân trọng, ấm áp của người viết.',
      ],
      weakAnswer: 'Câu văn có dùng so sánh để làm cho ánh đèn thêm đẹp và sinh động hơn.',
      weakDiagnosis: 'Không trích dẫn chứng cụ thể, thiếu phân tích chiều sâu nội dung và thái độ tác giả → chỉ đạt tối đa 0,25/1,0 điểm.',
      weakHighlights: ['thêm đẹp và sinh động hơn'],
    },
    relatedExamIds: ['de-seed-01'],
  },
  {
    id: 'dang-18',
    number: 18,
    level: 'van-dung',
    genre: 'chung',
    title: 'Bày tỏ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần)',
    targetScore: '2,0 điểm',
    timeBudget: '12–14 phút',
    recognitionCues: [
      'Đề hỏi: "Anh/Chị có đồng tình với quan điểm... không? Vì sao? (Trình bày khoảng 8–10 dòng)."',
      'Đề nêu một nhận định tuyệt đối hóa (chứa "luôn luôn", "chỉ có", "hoàn toàn") → ưu tiên hướng Đồng tình một phần.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Khẳng định lập trường rõ ràng',
        points: '0,25đ',
        template: 'Em [đồng tình / không đồng tình / đồng tình một phần] với quan điểm "[nhắc lại gọn nhận định]".',
        tips: 'Chốt lập trường ngay câu mở đầu, không vòng vo.',
      },
      {
        label: 'Bước 2 — Lí giải thuyết phục (2–3 luận cứ rõ ràng)',
        points: '0,75đ',
        template: 'Trước hết, [lí lẽ 1 gắn bản chất vấn đề]. Hơn nữa, [lí lẽ 2 gắn đời sống/trải nghiệm].',
      },
      {
        label: 'Bước 3 — Lật ngược vấn đề / Phản đề nhẹ',
        points: '0,50đ',
        template: 'Tuy nhiên, nhìn ở góc độ rộng hơn, nếu [mặt trái/giới hạn] thì [hệ quả cần tránh].',
        tips: 'Bước phản đề nhẹ giúp bài viết sâu sắc, đạt trọn điểm tư duy phản biện.',
      },
      {
        label: 'Bước 4 — Liên hệ bản thân & hành động cụ thể',
        points: '0,50đ',
        template: 'Từ đó, bản thân em nhận thức rằng [bài học] và sẽ [hành động cụ thể trong học tập/cuộc sống].',
      },
    ],
    pitfalls: [
      'Viết quá ngắn (3–4 dòng), chỉ lặp lại câu chữ trong đề mà không lí giải.',
      'Quên bước phản đề hoặc quên liên hệ hành động cụ thể của bản thân.',
    ],
    workedExample: {
      context: 'Có ý kiến cho rằng: "Chỉ cần giữ lại những ký ức đẹp, con người mới đủ sức đi qua những ngày giông bão."',
      question: 'Anh/Chị có đồng tình với ý kiến trên không? Vì sao? (Trình bày khoảng 8–10 dòng).',
      fullScoreAnswer: [
        'Lập trường (0,25đ): Em đồng tình một phần với ý kiến trên.',
        'Lí giải mặt đúng (0,75đ): Ký ức đẹp đóng vai trò như điểm tựa tinh thần, tiếp thêm hơi ấm và niềm tin giúp mỗi người không gục ngã trước nghịch cảnh.',
        'Phản đề mở rộng (0,50đ): Tuy nhiên, chữ "chỉ cần" là chưa đủ; bên cạnh ký ức đẹp, con người còn trưởng thành từ chính những vấp ngã đã qua cùng bản lĩnh hành động ở hiện tại.',
        'Liên hệ bản thân (0,50đ): Là học sinh lớp 12 trước kỳ thi quan trọng, em học cách trân trọng những nâng đỡ của gia đình đồng thời rèn sự chủ động giải quyết áp lực thay vì chỉ hoài niệm quá khứ.',
      ],
      weakAnswer: 'Em hoàn toàn đồng tình vì ký ức đẹp rất quan trọng, nó giúp ta vui hơn và vượt qua khó khăn trong cuộc sống.',
      weakDiagnosis: 'Đoạn viết quá sơ sài (2 dòng), chưa phản biện được từ khóa tuyệt đối "chỉ cần" và thiếu liên hệ hành động cụ thể → chỉ đạt khoảng 0,5–0,75/2,0 điểm.',
      weakHighlights: ['rất quan trọng, nó giúp ta vui hơn'],
    },
    relatedExamIds: ['de-seed-01'],
  },
];

export const seedVietnameseTopics = [
  {
    id: 'noi-mia',
    title: 'Nói mỉa (Châm biếm, mỉa mai)',
    shortTitle: 'Nói mỉa',
    subtitle: 'Biện pháp tu từ tạo tiếng cười châm biếm bằng độ vênh giữa lời khen bề mặt và sự thật bên dưới.',
    appendixRef: 'Phụ lục 6 — Kiến thức Tiếng Việt Ngữ văn 12',
    definition: 'Nói mỉa là cách dùng từ ngữ mang sắc thái khen ngợi, trang trọng hoặc lịch sự bề ngoài nhưng đặt trong ngữ cảnh đối lập nhằm châm biếm, phê phán hoặc hạ bệ đối tượng.',
    recognitionCues: [
      'Từ ngữ khen ngợi đặt trong ngoặc kép (VD: "người có hiếu", "bậc trí thức").',
      'Giọng văn trang trọng quá mức dành cho một hành vi nhỏ nhen, lố bịch.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chỉ ra biểu hiện nói mỉa',
        points: '0,25đ',
        template: 'Biện pháp nói mỉa được thể hiện qua từ ngữ/cách nói "[trích dẫn nguyên văn]".',
      },
      {
        label: 'Bước 2 — Phân tích độ vênh nghĩa bề mặt vs bản chất',
        points: '0,25đ',
        template: 'Bề ngoài là lời [khen/tôn vinh], nhưng thực chất phơi bày [sự giả dối/lố bịch].',
      },
      {
        label: 'Bước 3 — Nêu tác dụng nghệ thuật & thái độ tác giả',
        points: '0,50đ',
        template: 'Tạo giọng điệu châm biếm sâu cay, sắc sảo; thể hiện thái độ phê phán mạnh mẽ của người viết.',
      },
    ],
    examples: [
      {
        id: 'nm-ex-01',
        source: 'Ví dụ minh họa đời sống',
        original: 'Anh ta thật "chu đáo": dự tiệc xong liền lặng lẽ ra về trước khi hóa đơn được mang ra.',
        analysisSteps: [
          'Chỉ ra: Từ "chu đáo" đặt trong ngoặc kép.',
          'Độ vênh ngữ nghĩa: Bề mặt khen lịch thiệp, nhưng hành động trốn trả tiền hoàn toàn trái ngược.',
          'Hiệu quả: Tạo tiếng cười mỉa mai kín đáo, phê phán thói ích kỷ, khôn lỏi.',
        ],
        modelAnswer: 'Cách gọi "chu đáo" trong ngoặc kép là biện pháp nói mỉa: mượn lời khen bề mặt để phơi bày sự tính toán, né tránh trách nhiệm của nhân vật, tạo giọng điệu châm biếm nhẹ nhàng mà sắc bén.',
      },
    ],
    pitfalls: [
      'Hiểu theo nghĩa đen của từ khen, không chỉ ra sự đối lập giữa lời nói và ngữ cảnh thực tế.',
      'Nhầm lẫn nói mỉa với nghịch ngữ (nghịch ngữ đặt hai từ trái nghĩa trực tiếp cạnh nhau trong cùng cụm từ).',
    ],
    relatedExamIds: ['de-seed-01'],
  },
];

export const seedExams = [
  {
    id: 'de-seed-01',
    group: 'truyen',
    format: 'prose',
    subGenre: 'Truyện ngắn (Mẫu kiểm chứng Phase 0–1)',
    title: 'Ngọn đèn cuối con hẻm nhỏ',
    sourceNote: 'Ngữ liệu mẫu nội bộ dùng kiểm định schema Phase 0 và thiết kế giao diện Phase 1.',
    wordCount: 155,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Mỗi tối khi con hẻm nhỏ chìm vào màn mưa mỏng, ông Tư vẫn lặng lẽ treo chiếc đèn bão trước hiên nhà. Ông biết người trong xóm nhiều kẻ đi làm ca đêm về muộn, mặt đường lại trơn trượt sau những cơn dông cuối mùa.',
        highlights: [
          {
            anchorId: 'a-ngoi-ke',
            phrase: 'ông Tư vẫn lặng lẽ treo chiếc đèn bão trước hiên nhà',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'Có lần, một anh thanh niên mới dọn tới bật cười bảo ông thật "rảnh rỗi" khi đêm nào cũng tốn dầu thắp sáng cho thiên hạ. Ông Tư không giận, chỉ mỉm cười khẽ chỉnh lại bấc đèn. Ánh đèn vàng ấm ấy như một bàn tay nhỏ kiên nhẫn giữ lại chút hơi ấm giữa đêm dài ẩm lạnh.',
        highlights: [
          {
            anchorId: 'a-noi-mia',
            phrase: 'bảo ông thật "rảnh rỗi" khi đêm nào cũng tốn dầu thắp sáng cho thiên hạ',
          },
          {
            anchorId: 'a-bptt-so-sanh',
            phrase: 'Ánh đèn vàng ấm ấy như một bàn tay nhỏ kiên nhẫn giữ lại chút hơi ấm giữa đêm dài ẩm lạnh',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Mãi đến một đêm mất điện toàn khu, khi chính anh thanh niên ấy trượt chân trước khúc ngoặt tối om và nhìn thấy quầng sáng quen thuộc từ hiên nhà ông Tư, anh mới hiểu có những tử tế lặng thầm không cần ai nhắc tên.',
        highlights: [
          {
            anchorId: 'a-thong-diep',
            phrase: 'có những tử tế lặng thầm không cần ai nhắc tên',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-01'],
        prompt: 'Xác định ngôi kể và kiểu người kể chuyện của đoạn trích trên.',
        formulaHint: 'Áp dụng Dạng 1: Xác định ngôi kể (thứ nhất / thứ ba) + kiểu người kể chuyện (toàn tri / hạn tri).',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Xác định ngôi kể',
            points: 0.25,
            answerText: 'Đoạn trích sử dụng ngôi kể thứ ba.',
            keywords: ['ngôi kể thứ ba'],
            passageAnchorIds: ['a-ngoi-ke'],
            examinerNote: 'Người kể giấu mình, gọi nhân vật bằng tên riêng ("ông Tư", "anh thanh niên").',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Xác định kiểu người kể chuyện',
            points: 0.25,
            answerText: 'Người kể chuyện toàn tri (thấu suốt suy nghĩ của cả ông Tư lẫn sự tỉnh ngộ bên trong anh thanh niên).',
            keywords: ['người kể chuyện toàn tri'],
            passageAnchorIds: ['p1', 'p3'],
            examinerNote: 'Chỉ rõ năng lực biết được suy nghĩ "Ông biết..." và "anh mới hiểu..." để ăn chắc điểm.',
          },
        ],
        commonMistakes: ['Chỉ nêu ngôi thứ ba mà bỏ sót kiểu người kể chuyện toàn tri.'],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-01'],
        prompt: 'Chi tiết nào ở Đoạn 1 cho thấy sự quan tâm thầm lặng của ông Tư dành cho xóm nhỏ?',
        formulaHint: 'Trích nguyên văn hành động và lí do trong Đoạn 1, không diễn giải dài dòng.',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Chỉ ra chi tiết nguyên văn',
            points: 0.5,
            answerText: 'Ông Tư "vẫn lặng lẽ treo chiếc đèn bão trước hiên nhà" mỗi tối vì biết người trong xóm đi làm ca đêm về muộn, mặt đường trơn trượt.',
            keywords: ['lặng lẽ treo chiếc đèn bão', 'đi làm ca đêm về muộn'],
            passageAnchorIds: ['a-ngoi-ke', 'p1'],
            examinerNote: 'Trích đúng hành động treo đèn bão kèm nguyên nhân rõ ràng đạt trọn 0,5đ.',
          },
        ],
        commonMistakes: ['Diễn xuôi mơ hồ mà không trích đúng chi tiết "treo chiếc đèn bão trước hiên nhà".'],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-11'],
        prompt: 'Chỉ ra và phân tích tác dụng của biện pháp tu từ trong câu: "Ánh đèn vàng ấm ấy như một bàn tay nhỏ kiên nhẫn giữ lại chút hơi ấm giữa đêm dài ẩm lạnh."',
        formulaHint: 'Dùng công thức 3 lớp ý Dạng 11: Chỉ ra (0,25đ) + Nghệ thuật (0,25đ) + Nội dung & thái độ (0,5đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra BPTT & dẫn chứng',
            points: 0.25,
            answerText: 'Biện pháp tu từ so sánh (kết hợp nhân hóa) qua hình ảnh "Ánh đèn vàng ấm ấy như một bàn tay nhỏ kiên nhẫn giữ lại chút hơi ấm".',
            keywords: ['so sánh', 'như một bàn tay nhỏ'],
            passageAnchorIds: ['a-bptt-so-sanh'],
            examinerNote: 'Nêu trúng "so sánh" kèm cụm từ trích dẫn là đạt ngay 0,25đ.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Tác dụng nghệ thuật',
            points: 0.25,
            answerText: 'Giúp câu văn giàu hình ảnh, giàu sức gợi cảm, biến ánh sáng vô tri trở nên có hồn và gần gũi như hơi ấm con người.',
            keywords: ['gợi hình', 'gợi cảm', 'gần gũi'],
            passageAnchorIds: ['a-bptt-so-sanh'],
            examinerNote: 'Đúng đặc trưng tác dụng nghệ thuật của nhóm BPTT tạo hình.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Tác dụng nội dung & thái độ',
            points: 0.5,
            answerText: 'Làm nổi bật tấm lòng nhân hậu, kiên trì sẻ chia của ông Tư giữa cuộc sống mưu sinh vất vả; thể hiện sự trân trọng, ấm áp của người kể chuyện.',
            keywords: ['tấm lòng nhân hậu', 'sẻ chia', 'trân trọng'],
            passageAnchorIds: ['a-bptt-so-sanh', 'a-thong-diep'],
            examinerNote: 'Phải gắn sát nhân vật ông Tư và thái độ trân trọng của tác giả để đạt trọn 0,5đ.',
          },
        ],
        commonMistakes: ['Thiếu lớp phân tích nội dung gắn với tấm lòng ông Tư nên bị mất 0,5đ.'],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        hasVietnameseTopic: 'noi-mia',
        linkedLessonIds: ['dang-11'],
        prompt: 'Phân tích hiệu quả của cách nói mỉa qua từ "rảnh rỗi" trong lời nhận xét của anh thanh niên ở Đoạn 2.',
        formulaHint: 'Áp dụng chuyên đề Nói mỉa: Chỉ ra dấu hiệu + Độ vênh nghĩa bề mặt vs ý châm biếm + Vai trò khắc họa nhân vật.',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Lớp 1 — Chỉ ra biểu hiện nói mỉa',
            points: 0.25,
            answerText: 'Cách nói mỉa thể hiện ở từ "rảnh rỗi" đặt trong ngoặc kép cùng cụm "tốn dầu thắp sáng cho thiên hạ".',
            keywords: ['"rảnh rỗi"', 'ngoặc kép'],
            passageAnchorIds: ['a-noi-mia'],
            examinerNote: 'Gọi đúng dấu hiệu ngoặc kép và ngữ cảnh mỉa mai.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Lớp 2 — Giải mã sắc thái mỉa mai',
            points: 0.25,
            answerText: 'Bề ngoài như nhận xét ông Tư nhàn nhã, nhưng thực chất là thái độ chê bai việc làm của ông là bao đồng, vô ích.',
            keywords: ['chê bai', 'bao đồng', 'vô ích'],
            passageAnchorIds: ['a-noi-mia'],
            examinerNote: 'Chỉ rõ độ vênh giữa nghĩa bề mặt và hàm ý mỉa mai.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Lớp 3 — Hiệu quả khắc họa nhân vật & tư tưởng',
            points: 0.5,
            answerText: 'Tạo đối lập rõ nét giữa cái nhìn thực dụng, vội vã ban đầu của anh thanh niên với sự điềm đạm, bao dung của ông Tư, làm sâu sắc bước chuyển nhận thức ở cuối truyện.',
            keywords: ['đối lập', 'thực dụng', 'bao dung', 'chuyển nhận thức'],
            passageAnchorIds: ['a-noi-mia', 'a-thong-diep'],
            examinerNote: 'Kết nối được với sự thay đổi nhận thức ở Đoạn 3 giúp ăn trọn 0,5đ.',
          },
        ],
        commonMistakes: ['Hiểu "rảnh rỗi" theo nghĩa đen là ông Tư có nhiều thời gian rảnh.'],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-18'],
        prompt: 'Anh/Chị có đồng tình với suy nghĩ "có những tử tế lặng thầm không cần ai nhắc tên" trong đoạn trích không? Vì sao? (Trình bày khoảng 8–10 dòng).',
        formulaHint: 'Khung 4 bước Dạng 18: Chốt lập trường (0,25đ) → Lí giải 2 ý (0,75đ) → Phản đề nhẹ (0,5đ) → Liên hệ hành động (0,5đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Khẳng định lập trường',
            points: 0.25,
            answerText: 'Em đồng tình một phần (hoặc hoàn toàn đồng tình có mở rộng) với suy nghĩ: "có những tử tế lặng thầm không cần ai nhắc tên".',
            keywords: ['đồng tình', 'tử tế lặng thầm'],
            passageAnchorIds: ['a-thong-diep'],
            examinerNote: 'Nêu rõ lập trường ngay câu đầu tiên.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải thuyết phục',
            points: 0.75,
            answerText: 'Bởi giá trị cốt lõi của lòng tốt nằm ở sự chân thành và tác động thiết thực nó mang lại cho người khác, như ngọn đèn của ông Tư âm thầm soi sáng lối đi mà không mưu cầu lời khen hay sự ghi công.',
            keywords: ['chân thành', 'thiết thực', 'không mưu cầu'],
            passageAnchorIds: ['a-thong-diep', 'a-bptt-so-sanh'],
            examinerNote: 'Có ít nhất 2 lí lẽ hợp lí, gắn được hình ảnh ngọn đèn trong văn bản.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Phản đề mở rộng',
            points: 0.5,
            answerText: 'Tuy nhiên, trong xã hội hiện đại, việc lan tỏa những hành động đẹp một cách chừng mực, không phô trương cũng rất cần thiết để truyền cảm hứng sống tích cực cho cộng đồng.',
            keywords: ['tuy nhiên', 'lan tỏa', 'không phô trương'],
            passageAnchorIds: [],
            examinerNote: 'Góc nhìn đa chiều giúp bài viết nổi bật và đạt trọn điểm phản biện.',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Liên hệ bản thân & hành động',
            points: 0.5,
            answerText: 'Là học sinh lớp 12, em chọn thực hành sự tử tế từ những việc nhỏ hằng ngày như sẵn lòng chia sẻ tài liệu học tập, giữ trật tự chung và lắng nghe bạn bè bằng sự chân thành thay vì làm chỉ để ghi hình đăng mạng.',
            keywords: ['bản thân', 'việc nhỏ hằng ngày', 'chân thành'],
            passageAnchorIds: [],
            examinerNote: 'Hành động cụ thể, gắn thực tế học sinh THPT.',
          },
        ],
        commonMistakes: ['Viết dưới 5 dòng, thiếu phản đề và liên hệ hành động cụ thể.'],
      },
    ],
  },
];

export const seedPracticeBank = {
  quickQuizzes: [
    {
      id: 'qz-seed-01',
      category: 'nhan-biet',
      subCategory: 'Ngôi kể & người kể chuyện',
      linkedLessonId: 'dang-01',
      context: 'Mỗi tối khi con hẻm nhỏ chìm vào màn mưa mỏng, ông Tư vẫn lặng lẽ treo chiếc đèn bão trước hiên nhà.',
      question: 'Đoạn văn trên sử dụng ngôi kể nào?',
      options: [
        'Ngôi thứ nhất',
        'Ngôi thứ hai',
        'Ngôi thứ ba',
        'Kết hợp ngôi thứ nhất và ngôi thứ ba',
      ],
      correctIndex: 2,
      explanation: 'Người kể chuyện giấu mình và gọi nhân vật bằng tên riêng ("ông Tư") nên đây là ngôi kể thứ ba.',
    },
  ],
  errorFixExercises: [
    {
      id: 'ef-seed-01',
      topicId: 'noi-mia',
      subType: 'Phân tích biểu hiện nói mỉa',
      prompt: 'Chỉ ra từ ngữ nói mỉa trong câu sau và viết lại thành một câu phân tích ngắn gọn hàm ý châm biếm của tác giả.',
      faultySentence: 'Cậu ấy thật "chăm chỉ": cả học kỳ chỉ mở sách đúng một đêm trước giờ thi.',
      hints: [
        'Chú ý từ khen đặt trong dấu ngoặc kép.',
        'So sánh nghĩa bề mặt của từ "chăm chỉ" với hành động thực tế ở vế sau.',
      ],
      checklistCriteria: [
        'Chỉ đúng từ ngữ nói mỉa ("chăm chỉ").',
        'Nêu được độ vênh giữa lời khen và hành vi thực tế.',
        'Nêu rõ sắc thái châm biếm thói học đối phó.',
      ],
      modelAnswer: 'Từ "chăm chỉ" đặt trong ngoặc kép là cách nói mỉa, mượn lời khen bề ngoài để châm biếm thói học tập lười biếng, đối phó vào phút chót.',
      analysis: 'Giám khảo chấm điểm cao khi thí sinh gọi đúng tín hiệu hình thức (ngoặc kép) và chỉ rõ đối tượng bị châm biếm.',
    },
  ],
  essayPrompts: [
    {
      id: 'es-seed-01',
      lessonId: 'dang-18',
      title: 'Giá trị của sự tử tế lặng thầm',
      excerpt: 'Có những tử tế lặng thầm không cần ai nhắc tên, giống như ngọn đèn nhỏ kiên nhẫn soi sáng khúc ngoặt tối giữa đêm mưa.',
      prompt: 'Anh/Chị có đồng tình với quan điểm "sự tử tế chân chính luôn cần sự lặng thầm" không? Trình bày trong khoảng 8–12 dòng.',
      targetLines: [8, 12],
      rubricSteps: [
        {
          id: 'step-1',
          label: 'Bước 1 — Chốt lập trường',
          points: 0.25,
          guide: 'Nêu rõ đồng tình / không đồng tình / đồng tình một phần ngay câu mở đầu.',
          keywords: ['đồng tình một phần'],
        },
        {
          id: 'step-2',
          label: 'Bước 2 — Lí giải chiều sâu',
          points: 0.75,
          guide: 'Phân tích vì sao lòng tốt thầm lặng đáng quý (xuất phát từ tâm, không vụ lợi).',
          keywords: ['chân thành', 'không vụ lợi'],
        },
        {
          id: 'step-3',
          label: 'Bước 3 — Phản đề nhẹ',
          points: 0.5,
          guide: 'Mở rộng rằng chia sẻ việc tốt đúng cách vẫn có giá trị lan tỏa tích cực.',
          keywords: ['tuy nhiên', 'lan tỏa'],
        },
        {
          id: 'step-4',
          label: 'Bước 4 — Liên hệ & hành động cụ thể',
          points: 0.5,
          guide: 'Nêu ít nhất 1–2 hành động cụ thể của bản thân trong học tập và đời sống.',
          keywords: ['bản thân', 'hành động'],
        },
      ],
      modelEssay: {
        text: 'Em đồng tình một phần với quan điểm "sự tử tế chân chính luôn cần sự lặng thầm". Trước hết, vẻ đẹp bền vững nhất của lòng tốt nằm ở động cơ trong sáng: giúp người vì thấu cảm chứ không vì tiếng vỗ tay hay sự tung hô. Khi làm việc tốt một cách lặng lẽ, người trao đi giữ được sự khiêm nhường, còn người nhận cũng không cảm thấy tổn thương lòng tự trọng. Tuy nhiên, chữ "luôn cần" chưa hẳn tuyệt đối; trong nhiều hoàn cảnh, việc kể lại hoặc lan tỏa những hành động đẹp một cách chừng mực lại giúp khơi dậy niềm tin và kết nối thêm nhiều nguồn lực thiện nguyện cho cộng đồng. Ranh giới quan trọng nằm ở mục đích chân thành chứ không chỉ ở việc kín tiếng hay công khai. Là học sinh lớp 12, em chọn nuôi dưỡng sự tử tế từ những điều giản dị quanh mình: chủ động hỗ trợ bạn ôn bài, ứng xử văn minh trên mạng xã hội và giúp đỡ người khác mà không đặt nặng sự ghi nhận.',
        lineCount: 10,
        breakdown: [
          {
            stepId: 'step-1',
            quote: 'Em đồng tình một phần với quan điểm "sự tử tế chân chính luôn cần sự lặng thầm".',
            note: 'Chốt lập trường ngay câu đầu, xử lý thông minh từ khóa tuyệt đối "luôn cần".',
          },
          {
            stepId: 'step-2',
            quote: 'vẻ đẹp bền vững nhất của lòng tốt nằm ở động cơ trong sáng... người nhận cũng không cảm thấy tổn thương lòng tự trọng.',
            note: 'Lí giải sâu sắc cả phía người trao và người nhận.',
          },
          {
            stepId: 'step-3',
            quote: 'Tuy nhiên, chữ "luôn cần" chưa hẳn tuyệt đối... giúp khơi dậy niềm tin và kết nối thêm nhiều nguồn lực thiện nguyện.',
            note: 'Phản đề cân bằng, tránh cái nhìn phiến diện.',
          },
          {
            stepId: 'step-4',
            quote: 'chủ động hỗ trợ bạn ôn bài, ứng xử văn minh trên mạng xã hội...',
            note: 'Liên hệ hành động cụ thể, sát lứa tuổi học sinh lớp 12.',
          },
        ],
      },
    },
  ],
};

export const seedFlashcards = [
  {
    id: 'fc-seed-01',
    category: 'thong-hieu',
    tag: 'Dạng 11 • BPTT',
    front: 'Công thức 3 lớp ý bất bại khi phân tích tác dụng Biện pháp tu từ (1,0 điểm) gồm những gì?',
    back: '1) Chỉ ra tên BPTT + trích dẫn ngắn nguyên văn (0,25đ)\n2) Tác dụng nghệ thuật / hình thức (0,25đ)\n3) Tác dụng nội dung + thái độ, tình cảm tác giả (0,50đ).',
    tip: 'Tuyệt đối không bỏ quên trích dẫn trong ngoặc kép ở lớp 1.',
    linkedId: 'dang-11',
  },
  {
    id: 'fc-seed-02',
    category: 'tieng-viet',
    tag: 'Phụ lục 6 • Nói mỉa',
    front: 'Dấu hiệu nhận diện nhanh biện pháp Nói mỉa trong văn bản?',
    back: 'Từ ngữ khen ngợi hoặc trang trọng (thường đặt trong ngoặc kép) được đặt trong ngữ cảnh đối lập nhằm châm biếm, phê phán.',
    tip: 'Luôn chỉ rõ độ vênh giữa nghĩa bề mặt và bản chất thực tế.',
    linkedId: 'noi-mia',
  },
];

export const seedChecklist = [
  {
    id: 'chk-seed-01',
    order: 1,
    title: 'Kiểm tra dấu ngoặc kép "..." ở mọi câu có trích dẫn & BPTT',
    riskIfSkipped: 'Mất oan 0,25đ ở lớp "Chỉ ra" dù phân tích tác dụng phía sau rất hay.',
    quickCheck30s: 'Quét mắt qua Câu 1–4: hễ có tên BPTT, chi tiết tiêu biểu hoặc nói mỉa thì bắt buộc đi kèm cụm trích dẫn ngắn nguyên văn.',
    relatedLessonIds: ['dang-11'],
  },
];
