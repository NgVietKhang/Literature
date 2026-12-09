/**
 * Toàn bộ 7 dạng câu hỏi Mức Thông hiểu (2,0 điểm = Câu 3 1,0đ + Câu 4 1,0đ).
 * Phủ trọn Phần 2 trong tài liệu gốc cho 3 nhóm ngữ liệu (Truyện, Thơ, Nghị luận xã hội):
 * - Dạng 11 (Siêu trọng tâm): Phân tích tác dụng biện pháp tu từ (công thức 3 lớp ý bất bại)
 * - Dạng 12: Phân tích vai trò / ý nghĩa của chi tiết tiêu biểu hoặc yếu tố kì ảo (Truyện)
 * - Dạng 13: Phân tích tác dụng của ngôi kể / điểm nhìn / sự dịch chuyển điểm nhìn (Truyện, Tiểu thuyết)
 * - Dạng 14: Giải thích ý nghĩa câu văn / dòng thơ / hình ảnh biểu tượng / nhan đề
 * - Dạng 15: Nhận xét tính cách, tâm trạng nhân vật / thái độ, tình cảm của tác giả
 * - Dạng 16: Phân tích mối quan hệ giữa luận điểm – lí lẽ – bằng chứng (Nghị luận xã hội)
 * - Dạng 17: Nêu chủ đề, tư tưởng, thông điệp chính & Nhận xét cấu tứ thơ
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md` (Phần 2)
 * Hợp đồng dữ liệu: `LessonItem` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').LessonItem[]} */
export const lessonsThongHieu = [
  /* ==========================================================================
     DẠNG 11 (SIÊU TRỌNG TÂM): PHÂN TÍCH TÁC DỤNG BIỆN PHÁP TU TỪ
     ========================================================================== */
  {
    id: 'dang-11',
    number: 11,
    level: 'thong-hieu',
    genre: 'chung',
    title: 'Phân tích tác dụng của biện pháp tu từ (Siêu trọng tâm — Công thức 3 lớp ý)',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Chỉ ra và phân tích tác dụng của biện pháp tu từ được sử dụng trong câu/đoạn..."',
      'Đề hỏi: "Nêu hiệu quả nghệ thuật của biện pháp tu từ trong hai dòng thơ sau..."',
      'Đề đã nêu sẵn tên biện pháp và hỏi: "Phân tích tác dụng của phép điệp / ẩn dụ / liệt kê trong đoạn trích..."',
      'Xuất hiện ở cả 3 nhóm ngữ liệu (Truyện, Thơ, Nghị luận xã hội) — đây là dạng Thông hiểu 1,0 điểm có tần suất ra thi cao nhất.',
    ],
    formulaSteps: [
      {
        label: 'Lớp 1 — Chỉ ra tên BPTT và trích dẫn ngắn nguyên văn',
        points: '0,25đ',
        template:
          'Biện pháp tu từ [tên biện pháp tu từ] thể hiện qua hình ảnh/từ ngữ "[trích dẫn ngắn nguyên văn]".',
        tips: 'Bắt buộc có ĐỦ 2 vế (gọi chính xác tên BPTT + trích dẫn nguyên văn cụm từ chứa BPTT trong ngoặc kép). Thiếu trích dẫn mất ngay 0,25đ dù phần sau viết rất hay.',
        placeholders: [
          {
            token: '[tên biện pháp tu từ]',
            hint: 'Gọi chuẩn xác tên biện pháp (ẩn dụ, hoán dụ, so sánh, nhân hóa, điệp ngữ, điệp cấu trúc, liệt kê, đối lập, câu hỏi tu từ...).',
            example: 'điệp cấu trúc kết hợp ẩn dụ',
          },
          {
            token: '[trích dẫn ngắn nguyên văn]',
            hint: 'Trích chính xác từ ngữ, vế câu hoặc hình ảnh mang biện pháp tu từ trong ngữ liệu gốc.',
            example: 'Đi qua những mùa nắng cháy... / Đi qua những đêm gió ngược...',
          },
        ],
      },
      {
        label: 'Lớp 2 — Tác dụng về nghệ thuật (chọn đúng nhóm BPTT)',
        points: '0,25đ',
        template:
          'Về nghệ thuật: [cụm tác dụng hình thức đặc trưng của đúng nhóm BPTT vừa chỉ ra].',
        tips: 'Không dùng một câu chung chung cho mọi biện pháp: nhóm gợi hình (so sánh, ẩn dụ, nhân hóa, hoán dụ) nhấn mạnh "sinh động, gợi hình, gợi cảm"; nhóm điệp nhấn mạnh "nhịp điệu, âm hưởng, tính nhấn mạnh"; nhóm liệt kê nhấn mạnh "đầy đủ, toàn diện".',
        placeholders: [
          {
            token: '[cụm tác dụng hình thức đặc trưng của đúng nhóm BPTT vừa chỉ ra]',
            hint: 'Chọn chính xác khung tác dụng tương ứng 1 trong 5 nhóm BPTT ở bảng phân nhánh bên dưới.',
            example:
              'tạo nhịp điệu, âm hưởng nhịp nhàng, tha thiết; tăng tính nhấn mạnh và sức gợi hình, gợi cảm sâu sắc cho dòng thơ',
          },
        ],
      },
      {
        label: 'Lớp 3 — Tác dụng về nội dung & thái độ, tình cảm tác giả',
        points: '0,50đ',
        template:
          'Về nội dung: Nhấn mạnh, làm nổi bật [nội dung cụ thể của câu/đoạn]. Qua đó thể hiện thái độ, tình cảm [tình cảm, thái độ của tác giả] của tác giả đối với [đối tượng được nói tới].',
        tips: 'Đây là lớp chiếm trọn nửa số điểm câu hỏi (0,50đ). Bắt buộc gắn chặt vào nội dung cụ thể của ngữ liệu và chốt thêm 1 câu về thái độ, tình cảm tác giả (trân trọng, yêu thương, xót xa, tự hào, phê phán...).',
        placeholders: [
          {
            token: '[nội dung cụ thể của câu/đoạn]',
            hint: 'Bám sát ý nghĩa thực tế của hình ảnh/câu văn trong đoạn trích (nhấn mạnh phẩm chất gì, tâm trạng nào, hiện thực ra sao).',
            example:
              'hành trình gian nan nhưng bền bỉ, kiên cường của người lao động trước thử thách khắc nghiệt của cuộc sống',
          },
          {
            token: '[tình cảm, thái độ của tác giả]',
            hint: 'Dùng 2–3 từ chỉ sắc thái cảm xúc chuẩn xác: yêu thương, trân trọng, tự hào, ngợi ca, xót xa, đồng cảm, phê phán...',
            example: 'trân trọng, ngợi ca và biết ơn sâu sắc',
          },
          {
            token: '[đối tượng được nói tới]',
            hint: 'Nêu rõ con người, sự vật hoặc hiện tượng mà câu văn/dòng thơ hướng đến.',
            example: 'những con người bình dị mà giàu nghị lực sống',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Nhóm 1 — Ẩn dụ / Hoán dụ / So sánh / Nhân hóa',
        effect:
          'Giúp câu văn/thơ thêm sinh động, gợi hình, gợi cảm, giàu sức biểu đạt và tạo liên tưởng sâu sắc.',
        example:
          'So sánh "ký ức như ngọn đèn nhỏ giữ ấm những đêm đông" → gợi hình ảnh ấm áp, hữu hình hóa giá trị tinh thần của kỉ niệm.',
      },
      {
        name: 'Nhóm 2 — Điệp ngữ / Điệp cấu trúc',
        effect:
          'Tạo nhịp điệu, âm hưởng nhịp nhàng; tăng tính nhấn mạnh và sức thuyết phục cho lời văn/dòng thơ.',
        example:
          'Điệp cấu trúc "Có những lúc... / Có những lúc..." → tạo âm hưởng ngân vang, nhấn mạnh những khoảnh khắc lắng sâu của tâm hồn.',
      },
      {
        name: 'Nhóm 3 — Liệt kê',
        effect:
          'Diễn tả đầy đủ, sâu sắc, toàn diện nhiều khía cạnh, biểu hiện phong phú của đối tượng hoặc hiện tượng.',
        example:
          'Liệt kê "những trang sách ố vàng, chiếc đèn bàn cũ, cuốn sổ ghi chép dày đặc chữ" → tái hiện trọn vẹn không gian tự học bền bỉ.',
      },
      {
        name: 'Nhóm 4 — Đối lập / Tương phản',
        effect:
          'Tạo sự cân đối, làm nổi bật sự khác biệt gay gắt hoặc mâu thuẫn sâu sắc giữa hai trạng thái, hình ảnh hay hiện thực.',
        example:
          'Tương phản giữa "căn gác nhỏ chật hẹp" và "những giấc mơ rộng lớn hơn cả bầu trời" → tô đậm khát vọng vượt lên hoàn cảnh.',
      },
      {
        name: 'Nhóm 5 — Câu hỏi tu từ',
        effect:
          'Tạo sắc thái băn khoăn, day dứt hoặc khẳng định ngầm, khơi gợi suy ngẫm và đối thoại nội tâm nơi người đọc.',
        example:
          '"Nếu ai cũng chọn đứng ngoài quan sát, liệu ngọn lửa tử tế còn cháy được bao lâu?" → đánh thức trách nhiệm xã hội của mỗi cá nhân.',
      },
    ],
    pitfalls: [
      'Gọi đúng tên biện pháp tu từ nhưng quên trích dẫn cụm từ ngữ/hình ảnh trong ngoặc kép → mất trắng 0,25đ lớp Chỉ ra.',
      'Chép thuộc lòng câu sáo rỗng "làm cho câu văn hay hơn, sinh động hơn, hấp dẫn người đọc" mà bỏ trống lớp phân tích nội dung cụ thể → mất 0,50đ lớp 3.',
      'Trộn lẫn tác dụng nghệ thuật của nhóm khác (ví dụ phân tích Điệp ngữ nhưng lại chỉ viết "gợi hình", quên "tạo nhịp điệu, tăng tính nhấn mạnh").',
      'Quên chốt vế thái độ, tình cảm của tác giả (yêu thương, trân trọng, xót xa, phê phán...) ở cuối lớp 3 nên bị trừ 0,25đ.',
    ],
    workedExample: {
      context:
        'Người đi qua những mùa gió bấc rát mặt, đi qua những đêm trắng chong đèn bên khung cửi cũ, đi qua cả những năm tháng thắt lưng buộc bụng để giữ cho mái nhà còn nguyên hơi ấm.',
      question:
        'Chỉ ra và phân tích tác dụng của biện pháp tu từ nổi bật nhất được sử dụng trong câu văn trên. (1,0 điểm)',
      fullScoreAnswer: [
        'Chỉ ra (0,25đ): Biện pháp tu từ điệp cấu trúc "đi qua những..." kết hợp liệt kê ("những mùa gió bấc rát mặt", "những đêm trắng chong đèn bên khung cửi cũ", "những năm tháng thắt lưng buộc bụng").',
        'Tác dụng nghệ thuật (0,25đ): Tạo nhịp điệu, âm hưởng nhịp nhàng, da diết; tăng tính nhấn mạnh đồng thời diễn tả đầy đủ, toàn diện chuỗi thử thách nối tiếp nhau mà nhân vật phải gánh chịu.',
        'Tác dụng nội dung (0,50đ): Nhấn mạnh sự tần tảo, đức hi sinh bền bỉ và nghị lực vượt gian khó của người thân để gìn giữ hạnh phúc gia đình; qua đó thể hiện tấm lòng trân trọng, biết ơn và xót thương sâu sắc của tác giả.',
      ],
      weakAnswer:
        'Câu văn có sử dụng biện pháp điệp ngữ và liệt kê giúp câu văn hay hơn, sinh động hơn và cho thấy người trong câu văn rất vất vả.',
      weakDiagnosis:
        'Không trích dẫn nguyên văn từ ngữ chứa BPTT (mất 0,25đ lớp 1), nêu tác dụng nghệ thuật sáo rỗng không đúng đặc trưng nhịp điệu/toàn diện của điệp và liệt kê, đồng thời thiếu chiều sâu nội dung và thái độ tình cảm của tác giả → chỉ đạt khoảng 0,25/1,0 điểm.',
      weakHighlights: ['biện pháp điệp ngữ và liệt kê', 'hay hơn, sinh động hơn', 'rất vất vả'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 12: VAI TRÒ / Ý NGHĨA CHI TIẾT TIÊU BIỂU HOẶC YẾU TỐ KÌ ẢO (TRUYỆN)
     ========================================================================== */
  {
    id: 'dang-12',
    number: 12,
    level: 'thong-hieu',
    genre: 'truyen',
    title: 'Phân tích vai trò / ý nghĩa của chi tiết tiêu biểu hoặc yếu tố kì ảo (Truyện)',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Phân tích ý nghĩa / vai trò của chi tiết [...] trong đoạn trích."',
      'Đề hỏi: "Nêu tác dụng của yếu tố kì ảo được sử dụng trong đoạn trích truyện truyền kì trên."',
      'Đề hỏi: "Chi tiết [...] góp phần thể hiện điều gì về nhân vật và tư tưởng của tác phẩm?"',
      'Thường xuất hiện ở Câu 3 hoặc Câu 4 của ngữ liệu Truyện ngắn, Tiểu thuyết và đặc biệt là Truyện truyền kì.',
    ],
    formulaSteps: [
      {
        label: 'Lớp 1 — Vai trò về nghệ thuật tự sự',
        points: '0,25đ',
        template:
          'Về nghệ thuật tự sự: Chi tiết "[trích gọn chi tiết]" giúp cốt truyện thêm [hấp dẫn, lôi cuốn, kịch tính / tạo bước ngoặt bất ngờ cho diễn biến truyện] ([bổ sung đặc trưng kì ảo nếu là truyện truyền kì]).',
        tips: 'Với truyện truyền kì hoặc truyện có yếu tố kì ảo, luôn thêm cụm từ khóa ăn điểm: "tạo không khí huyền ảo, kì bí đặc trưng, làm nổi bật sự giao hòa giữa cõi thực và cõi mộng".',
        placeholders: [
          {
            token: '[trích gọn chi tiết]',
            hint: 'Gọi tên ngắn gọn hoặc trích cụm từ nhận diện chi tiết tiêu biểu / yếu tố kì ảo đề hỏi.',
            example: 'bóng người đàn bà hiện lên trên mặt sông lúc nửa đêm',
          },
          {
            token: '[hấp dẫn, lôi cuốn, kịch tính / tạo bước ngoặt bất ngờ cho diễn biến truyện]',
            hint: 'Chọn tác dụng tổ chức cốt truyện phù hợp với vị trí của chi tiết trong đoạn trích.',
            example: 'hấp dẫn, lôi cuốn và mở ra bước ngoặt giải tỏa nút thắt câu chuyện',
          },
          {
            token: '[bổ sung đặc trưng kì ảo nếu là truyện truyền kì]',
            hint: 'Với chi tiết hiện thực có thể bỏ vế này hoặc ghi "tạo điểm nhấn nghệ thuật giàu sức ám ảnh".',
            example: 'tạo không khí huyền ảo, kì bí đặc trưng của thể loại truyện truyền kì',
          },
        ],
      },
      {
        label: 'Lớp 2 — Vai trò khắc họa nhân vật và phản ánh hiện thực',
        points: '0,50đ',
        template:
          'Về nhân vật và hiện thực: Khắc họa rõ nét [tính cách, tâm trạng hoặc số phận] của nhân vật [tên nhân vật]; đồng thời phản ánh chân thực [bức tranh xã hội / quy luật cuộc sống].',
        tips: 'Chi tiết kì ảo trong truyện truyền kì không bao giờ tách rời đời thực — nó luôn là tấm gương phản chiếu nỗi oan khuất, khát vọng hay bản chất xã hội hiện thực.',
        placeholders: [
          {
            token: '[tính cách, tâm trạng hoặc số phận]',
            hint: 'Nêu cụ thể phẩm chất, bi kịch hay diễn biến nội tâm được soi tỏ qua chi tiết ấy.',
            example: 'nỗi oan khuất cùng phẩm hạnh trong sạch, thủy chung',
          },
          {
            token: '[tên nhân vật]',
            hint: 'Ghi đúng tên nhân vật trung tâm gắn với chi tiết.',
            example: 'nàng Thảo',
          },
          {
            token: '[bức tranh xã hội / quy luật cuộc sống]',
            hint: 'Liên kết từ số phận cá nhân sang hiện thực xã hội hoặc quy luật nhân sinh trong văn bản.',
            example: 'thân phận mong manh của người phụ nữ dưới lễ giáo phong kiến hà khắc',
          },
        ],
      },
      {
        label: 'Lớp 3 — Vai trò thể hiện tư tưởng, thái độ của tác giả',
        points: '0,25đ',
        template:
          'Về tư tưởng tác giả: Gửi gắm thái độ [ngợi ca / đồng cảm / phê phán] và ước mơ/thông điệp [công lí, hạnh phúc, nhân văn] của tác giả.',
        tips: 'Chốt gọn gàng chiều sâu nhân đạo hoặc tinh thần phê phán của nhà văn để hoàn tất trọn vẹn 3 lớp ý ba-rem.',
        placeholders: [
          {
            token: '[ngợi ca / đồng cảm / phê phán]',
            hint: 'Chọn thái độ chủ đạo của nhà văn trước nhân vật và hiện thực.',
            example: 'đồng cảm, xót thương sâu sắc đồng thời phê phán sự hồ đồ, bất công',
          },
          {
            token: '[công lí, hạnh phúc, nhân văn]',
            hint: 'Nêu ước mơ hoặc thông điệp cốt lõi gửi gắm qua chi tiết.',
            example: 'ước mơ về sự minh oan, lẽ công bằng và niềm tin vào điều thiện luôn được bảo vệ',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Chi tiết tiêu biểu (Truyện ngắn / Tiểu thuyết hiện đại)',
        effect:
          'Là "điểm sáng" cô đúc toàn bộ tính cách, tâm trạng nhân vật và tình huống truyện; giúp cốt truyện có điểm nhấn, tạo dư âm ám ảnh cho người đọc.',
        example:
          'Chi tiết người cha lặng lẽ khâu lại quai cặp sờn rách bằng sợi dây dù lúc nửa đêm → khắc họa tình phụ tử thầm lặng, giàu hi sinh.',
      },
      {
        name: 'Yếu tố kì ảo (Truyện truyền kì / Truyện hiện đại có màu sắc huyền ảo)',
        effect:
          'Tạo không khí huyền ảo, kì bí hấp dẫn; mở rộng không gian nghệ thuật (cõi âm – cõi dương, giấc mộng); dùng cái "ảo" để giải oan, thực thi công lí và phản ánh sâu sắc hơn cái "thực".',
        example:
          'Chi tiết viên ngọc phát sáng giữa đêm khi người ngay gặp nạn → thể hiện ước mơ công lí "ở hiền gặp lành" của nhân dân và tác giả.',
      },
    ],
    pitfalls: [
      'Chỉ kể lại sự việc xung quanh chi tiết mà không phân tích ý nghĩa theo 3 bình diện (Nghệ thuật tự sự – Nhân vật & hiện thực – Tư tưởng tác giả).',
      'Với yếu tố kì ảo, chỉ ghi mỗi ý "làm truyện thêm hấp dẫn, kì bí" (mới đạt 0,25đ) mà quên phân tích ý nghĩa hiện thực và tư tưởng nhân văn ẩn sau lớp vỏ kì ảo (mất 0,75đ).',
      'Phân tích chung chung, không gắn với tên nhân vật và hoàn cảnh cụ thể trong đoạn trích.',
    ],
    workedExample: {
      context:
        'Đêm rằm tháng Bảy, mặt hồ bỗng dâng lên làn sương bạc. Từ giữa làn nước lạnh, bóng nàng Nguyệt hiện ra trên chiếc thuyền hoa rực sáng, tay nâng chiếc trâm ngọc từng bị vu oan là mất cắp, cất giọng trong trẻo rồi tan dần theo gió khi gà gáy sang canh.',
      question:
        'Phân tích vai trò của yếu tố kì ảo (bóng nàng Nguyệt hiện lên trên mặt hồ nâng chiếc trâm ngọc) trong đoạn trích trên. (1,0 điểm)',
      fullScoreAnswer: [
        'Về nghệ thuật tự sự (0,25đ): Yếu tố kì ảo tạo nên không khí huyền ảo, kì bí đặc trưng của truyện truyền kì; giúp cốt truyện trở nên lôi cuốn, giàu kịch tính và mở ra bước ngoặt hóa giải nỗi oan khuất.',
        'Về nhân vật và hiện thực (0,50đ): Khắc họa rõ nét vẻ đẹp thanh cao, đức hạnh trong sạch của nàng Nguyệt cùng bi kịch bị vu oan nghiệt ngã; qua cái ảo phản ánh chân thực thân phận bé nhỏ, dễ bị chà đạp của con người lương thiện trong xã hội cũ.',
        'Về tư tưởng tác giả (0,25đ): Gửi gắm tấm lòng thương cảm, trân trọng cái đẹp cùng ước mơ nhân văn về lẽ công bằng, sự minh oan cho người vô tội của tác giả.',
      ],
      weakAnswer:
        'Yếu tố kì ảo nàng Nguyệt hiện lên giúp câu chuyện thêm hấp dẫn, li kì, thú vị và làm người đọc tò mò muốn đọc tiếp.',
      weakDiagnosis:
        'Mới chạm được lớp 1 (nghệ thuật tạo hấp dẫn, kì bí — 0,25đ), bỏ trống hoàn toàn lớp phân tích nhân vật/hiện thực (0,50đ) và lớp tư tưởng nhân văn của tác giả (0,25đ) → chỉ đạt 0,25/1,0 điểm.',
      weakHighlights: ['thêm hấp dẫn, li kì, thú vị', 'tò mò muốn đọc tiếp'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 13: TÁC DỤNG NGÔI KỂ / ĐIỂM NHÌN / SỰ DỊCH CHUYỂN ĐIỂM NHÌN
     ========================================================================== */
  {
    id: 'dang-13',
    number: 13,
    level: 'thong-hieu',
    genre: 'truyen',
    title: 'Phân tích tác dụng của ngôi kể / điểm nhìn / sự dịch chuyển điểm nhìn (Truyện, Tiểu thuyết)',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Phân tích tác dụng của việc lựa chọn ngôi kể thứ nhất / ngôi kể thứ ba trong đoạn trích."',
      'Đề hỏi: "Việc trần thuật từ điểm nhìn của nhân vật [...] mang lại hiệu quả nghệ thuật gì?"',
      'Đề hỏi: "Nhận xét tác dụng của sự dịch chuyển điểm nhìn trong đoạn trích trên."',
      'Đặc sản của ngữ liệu Tiểu thuyết hiện đại và Truyện ngắn tâm lí trong ma trận Sở GD&ĐT TP.HCM.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chốt chính xác ngôi kể / điểm nhìn / chiều dịch chuyển',
        points: '0,25đ',
        template:
          'Đoạn trích sử dụng [ngôi kể / điểm nhìn / sự dịch chuyển điểm nhìn cụ thể] (thể hiện qua [dấu hiệu ngắn trong văn bản]).',
        tips: 'Dù đề đã nêu tên ngôi kể/điểm nhìn hay chưa, vẫn nên mở đầu bằng 1 câu chốt ngắn gọn gắn với đối tượng cụ thể trong đoạn trích để định vị đúng trường hợp phân tích.',
        placeholders: [
          {
            token: '[ngôi kể / điểm nhìn / sự dịch chuyển điểm nhìn cụ thể]',
            hint: 'Nêu rõ 1 trong 3 trường hợp: ngôi thứ nhất & điểm nhìn bên trong; ngôi thứ ba toàn tri; hay sự dịch chuyển từ người kể sang nhân vật / từ nhân vật A sang B.',
            example: 'sự dịch chuyển điểm nhìn từ người kể chuyện bên ngoài sang điểm nhìn bên trong của nhân vật Lâm',
          },
          {
            token: '[dấu hiệu ngắn trong văn bản]',
            hint: 'Dẫn ngắn chi tiết chuyển từ miêu tả ngoại hình/hành động sang dòng suy nghĩ, cảm nhận chủ quan.',
            example: 'chuyển từ tả dáng đứng giữa sân ga sang câu "Trong mắt Lâm, dãy đèn vàng chợt nhòa đi..."',
          },
        ],
      },
      {
        label: 'Bước 2 — Tác dụng về nghệ thuật trần thuật & góc soi chiếu',
        points: '0,25đ',
        template:
          'Về nghệ thuật trần thuật: Giúp câu chuyện [hiệu quả đặc trưng tương ứng 1 trong 3 trường hợp ngôi kể/điểm nhìn].',
        tips: 'Bám sát đúng 3 trường hợp ở mục phân nhánh bên dưới: Ngôi 1 (chân thực, gần gũi) ≠ Ngôi 3 toàn tri (linh hoạt, bao quát, khách quan) ≠ Dịch chuyển điểm nhìn (đa chiều, tránh phiến diện).',
        placeholders: [
          {
            token: '[hiệu quả đặc trưng tương ứng 1 trong 3 trường hợp ngôi kể/điểm nhìn]',
            hint: 'Dùng đúng từ khóa chuyên môn tương ứng từng trường hợp ở phần phân nhánh subCases.',
            example:
              'được soi chiếu từ nhiều góc độ đa chiều, tránh cái nhìn phiến diện và tạo độ linh hoạt, sinh động cho mạch kể',
          },
        ],
      },
      {
        label: 'Bước 3 — Tác dụng khắc họa nội tâm nhân vật & tư tưởng nhà văn',
        points: '0,50đ',
        template:
          'Về nội dung & tư tưởng: Làm nổi bật [diễn biến tâm lí / nỗi niềm / xung đột của nhân vật cụ thể]; qua đó thể hiện [sự thấu hiểu sâu sắc / thái độ đồng cảm, phê phán] của nhà văn và khơi gợi sự đồng cảm nơi người đọc.',
        tips: 'Luôn trả lời câu hỏi: Nhờ ngôi kể/điểm nhìn này, ta thấy được điều gì tinh tế nhất trong tâm hồn nhân vật cụ thể của đoạn trích?',
        placeholders: [
          {
            token: '[diễn biến tâm lí / nỗi niềm / xung đột của nhân vật cụ thể]',
            hint: 'Chỉ ra sắc thái nội tâm hoặc bức tranh hiện thực được bộc lộ rõ nhờ điểm nhìn ấy.',
            example: 'nỗi chênh vênh, lưu luyến đan xen khát vọng trưởng thành đầy tinh tế của Lâm trong buổi rời quê',
          },
          {
            token: '[sự thấu hiểu sâu sắc / thái độ đồng cảm, phê phán]',
            hint: 'Khẳng định tài năng miêu tả tâm lí và tấm lòng nhân văn của nhà văn.',
            example: 'sự thấu hiểu sâu sắc, tinh tế của nhà văn đối với những rung động mong manh của tuổi trẻ',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Trường hợp 1 — Ngôi thứ nhất / Điểm nhìn bên trong',
        effect:
          'Giúp câu chuyện mang tính chân thực, đáng tin cậy như lời chứng kiến trực tiếp; dễ dàng đi sâu bộc lộ thế giới nội tâm, cảm xúc thầm kín của nhân vật và tạo sự đồng cảm gần gũi với người đọc.',
        example:
          'Người kể xưng "tôi" nhớ lại lỗi lầm thời thơ ấu → giúp nỗi ân hận trở nên chân thật, day dứt và dễ chạm tới trái tim độc giả.',
      },
      {
        name: 'Trường hợp 2 — Ngôi thứ ba / Điểm nhìn toàn tri',
        effect:
          'Giúp người kể linh hoạt bao quát toàn bộ không gian, thời gian, nhiều nhân vật và các sự kiện phức tạp; giữ được cái nhìn khách quan, sắc sảo (đặc biệt hiệu quả trong tiểu thuyết trào phúng hoặc bức tranh đời sống rộng lớn).',
        example:
          'Người kể toàn tri cùng lúc phơi bày lời nói ngọt nhạt và toan tính vụ lợi bên trong nhiều nhân vật → tạo giọng điệu châm biếm sắc bén.',
      },
      {
        name: 'Trường hợp 3 — Sự dịch chuyển điểm nhìn (từ người kể sang nhân vật hoặc giữa các nhân vật)',
        effect:
          'Giúp sự việc và nhân vật được soi chiếu từ nhiều góc độ đa chiều, tránh cái nhìn phiến diện; làm nổi bật diễn biến tâm lí tinh tế, xung đột nhận thức giữa các nhân vật và thể hiện sự thấu hiểu sâu sắc của nhà văn.',
        example:
          'Dịch chuyển từ cái nhìn bề ngoài nghiêm khắc của người cha sang nỗi sợ hãi, tủi thân bên trong đứa con → phơi bày khoảng cách thế hệ đầy ám ảnh.',
      },
    ],
    pitfalls: [
      'Lắp nhầm tác dụng giữa các trường hợp (ví dụ đề hỏi "ngôi thứ ba toàn tri" nhưng lại viết "giúp câu chuyện như lời chứng kiến trực tiếp gần gũi của nhân vật tôi").',
      'Chỉ chép lý thuyết chung về ngôi kể/điểm nhìn mà không gắn vào nhân vật và diễn biến tâm lí cụ thể trong đoạn trích → mất 0,50đ lớp nội dung.',
      'Khi đề hỏi "sự dịch chuyển điểm nhìn", quên chỉ rõ dịch chuyển TỪ AI SANG AI trước khi phân tích tác dụng đa chiều.',
    ],
    workedExample: {
      context:
        'Ngồi bên mâm cơm nguội, ông Tám chỉ gắp miếng rau rồi đặt đũa xuống, khuôn mặt khô cứng không một lời trách móc. Trong mắt đứa con trai mới trượt đại học, sự im lặng ấy nặng như tảng đá đè ngang ngực, khiến từng hạt cơm trở nên nghẹn đắng. Nhưng cậu không biết rằng phía sau cánh cửa buồng khép hờ, bàn tay gầy guộc của ông Tám cũng đang run lên vì thương con mà chẳng biết mở lời thế nào.',
      question:
        'Phân tích tác dụng của sự dịch chuyển điểm nhìn trong đoạn trích trên. (1,0 điểm)',
      fullScoreAnswer: [
        'Chỉ ra chiều dịch chuyển (0,25đ): Đoạn trích có sự dịch chuyển điểm nhìn linh hoạt từ điểm nhìn bên ngoài của người kể chuyện (tả cử chỉ ông Tám đặt đũa, khuôn mặt khô cứng) sang điểm nhìn bên trong của người con ("Trong mắt đứa con trai...") rồi chuyển sang điểm nhìn toàn tri thấu tỏ nội tâm người cha ("phía sau cánh cửa... thương con mà chẳng biết mở lời").',
        'Tác dụng nghệ thuật (0,25đ): Giúp cùng một khoảnh khắc im lặng được soi chiếu từ nhiều góc độ đa chiều, tránh cái nhìn phiến diện, làm mạch kể thêm tinh tế và giàu sức gợi.',
        'Tác dụng nội dung & tư tưởng (0,50đ): Làm nổi bật khoảng cách trong cách biểu đạt cảm xúc giữa hai thế hệ đồng thời chạm sâu vào tình phụ tử thầm lặng, vụng về mà ấm áp của người cha; thể hiện sự thấu hiểu tâm lí tinh tế, nhân hậu của nhà văn và khơi gợi niềm xúc động nơi người đọc.',
      ],
      weakAnswer:
        'Sự dịch chuyển điểm nhìn giúp câu chuyện trở nên sinh động, hấp dẫn hơn và cho thấy ông Tám rất thương con trai của mình.',
      weakDiagnosis:
        'Không chỉ rõ dịch chuyển từ điểm nhìn nào sang điểm nhìn nào, thiếu từ khóa chuyên môn ("soi chiếu đa chiều, tránh phiến diện") và chưa làm nổi bật độ vênh tâm lí giữa hai cha con → chỉ đạt 0,25–0,50/1,0 điểm.',
      weakHighlights: ['sinh động, hấp dẫn hơn', 'rất thương con trai'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 14: GIẢI THÍCH Ý NGHĨA CÂU VĂN / DÒNG THƠ / HÌNH ẢNH / NHAN ĐỀ
     ========================================================================== */
  {
    id: 'dang-14',
    number: 14,
    level: 'thong-hieu',
    genre: 'chung',
    title: 'Giải thích ý nghĩa câu văn / dòng thơ / hình ảnh biểu tượng / nhan đề',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Anh/Chị hiểu như thế nào về câu văn / hai dòng thơ: [...]?"',
      'Đề hỏi: "Giải thích ý nghĩa hình ảnh biểu tượng [...] trong văn bản."',
      'Đề hỏi: "Phân tích ý nghĩa nhan đề của văn bản trên."',
      'Gặp phổ biến ở Thơ (đặc biệt thơ tượng trưng, siêu thực), Truyện (chi tiết/nhan đề giàu ẩn ý) và Nghị luận xã hội (câu văn hàm súc).',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Giải thích nghĩa đen (bề mặt từ ngữ / hình ảnh)',
        points: '0,25đ',
        template:
          'Nghĩa đen (bề mặt): Từ ngữ / hình ảnh "[trích từ khóa trọng tâm]" trước hết gợi tả [nghĩa gốc cụ thể, hiện tượng tự nhiên hoặc sự việc đời thực].',
        tips: 'Không nhảy cóc ngay sang nghĩa bóng! Cắt nghĩa đen ngắn gọn 1–2 câu để giám khảo thấy bạn nắm vững nền tảng ngôn từ gốc.',
        placeholders: [
          {
            token: '[trích từ khóa trọng tâm]',
            hint: 'Chọn 1–2 cụm từ khóa mang sức nặng ý nghĩa nhất trong câu văn, dòng thơ hoặc nhan đề.',
            example: 'ngọn đèn dầu trước gió',
          },
          {
            token: '[nghĩa gốc cụ thể, hiện tượng tự nhiên hoặc sự việc đời thực]',
            hint: 'Giải thích ngắn gọn theo nghĩa trực tiếp, dễ hình dung nhất.',
            example: 'ánh sáng nhỏ bé, mong manh dễ bị dập tắt trước cơn gió lạnh',
          },
        ],
      },
      {
        label: 'Bước 2 — Giải mã nghĩa bóng (hàm ý / biểu tượng / tương giao)',
        points: '0,50đ',
        template:
          'Nghĩa bóng (hàm ý / biểu tượng): Ở tầng nghĩa sâu, hình ảnh/câu nói ấy ẩn dụ cho [trạng thái tâm hồn / phẩm chất / chân lí cuộc sống] ([bổ sung sự tương giao vật chất – tinh thần/tiềm thức nếu là thơ tượng trưng, siêu thực]).',
        tips: 'Đây là bước trọng tâm (0,50đ). Với thơ tượng trưng/siêu thực, nhất thiết phải chỉ ra mạch tương giao giữa hình ảnh cảm giác bên ngoài với thế giới tinh thần hoặc tiềm thức bên trong.',
        placeholders: [
          {
            token: '[trạng thái tâm hồn / phẩm chất / chân lí cuộc sống]',
            hint: 'Giải mã thông điệp ẩn sau lớp vỏ ngôn từ, gắn chặt với mạch cảm xúc hoặc luận điểm toàn bài.',
            example: 'niềm hy vọng bền bỉ và sự tử tế mong manh nhưng kiên cường giữa nghịch cảnh khắc nghiệt',
          },
          {
            token: '[bổ sung sự tương giao vật chất – tinh thần/tiềm thức nếu là thơ tượng trưng, siêu thực]',
            hint: 'Nếu không phải thơ tượng trưng/siêu thực, thay bằng vế lí giải quan hệ nguyên nhân – hệ quả trong câu nói.',
            example: 'tạo sự tương giao giữa ánh sáng vật lí nhỏ nhoi với ngọn lửa tinh thần ấm áp trong tâm hồn con người',
          },
        ],
      },
      {
        label: 'Bước 3 — Khái quát giá trị & chủ đề văn bản',
        points: '0,25đ',
        template:
          'Khái quát giá trị: Câu văn/hình ảnh/nhan đề ấy gói gọn chủ đề chính của văn bản là [nêu chủ đề], đồng thời thể hiện [thái độ tác giả] và khơi gợi suy ngẫm sâu sắc cho người đọc.',
        tips: 'Nối kết hình ảnh/nhan đề vừa giải thích trở về chủ đề toàn văn bản giúp câu trả lời tròn trịa, ăn trọn 1,0đ.',
        placeholders: [
          {
            token: '[nêu chủ đề]',
            hint: 'Khái quát nội dung tư tưởng bao trùm toàn bài trong một mệnh đề gọn.',
            example: 'sức mạnh nâng đỡ của niềm tin và lòng nhân ái giữa những thời khắc tăm tối',
          },
          {
            token: '[thái độ tác giả]',
            hint: 'Nêu tình cảm, triết lí hoặc cái nhìn của người viết.',
            example: 'cái nhìn nhân văn, tin yêu vào phần ánh sáng thiện lương trong mỗi con người',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Giải thích câu văn hàm súc (Nghị luận xã hội / Truyện)',
        effect:
          'Tách các vế từ khóa trong câu, giải nghĩa từng vế (nghĩa đen → nghĩa bóng) rồi tổng hợp thành quan điểm/chân lí đời sống mà tác giả khẳng định.',
        example:
          '"Người không tự thắp đèn sẽ mãi đi sau bóng của kẻ khác" → "tự thắp đèn" (chủ động tư duy, tự học) vs "đi sau bóng" (lệ thuộc, mất bản sắc).',
      },
      {
        name: 'Giải thích hình ảnh biểu tượng & dòng thơ hiện đại',
        effect:
          'Đi từ hình ảnh cảm tính cụ thể (mùa thu, bến sông, con đường, ngọn gió...) đến ý nghĩa biểu trưng cho thời gian, kiếp người, quê hương hay khát vọng.',
        example:
          'Hình ảnh "chiếc lá cuối mùa vẫn giữ vệt nắng" → biểu tượng cho vẻ đẹp kiên cường, tận hiến đến phút cuối.',
      },
      {
        name: 'Giải thích hình ảnh thơ có yếu tố tượng trưng / siêu thực',
        effect:
          'Chỉ rõ sự tương giao giác quan và mối liên kết bất ngờ giữa thế giới vật chất với thế giới tinh thần, giấc mơ, tiềm thức; tránh ép hiểu máy móc theo logic đời thường.',
        example:
          '"Tiếng chuông rơi vỡ thành mùi hương ký ức" → chuyển đổi thính giác sang khứu giác, biến âm thanh thành miền hồi ức đánh thức tiềm thức.',
      },
      {
        name: 'Phân tích ý nghĩa nhan đề văn bản',
        effect:
          'Giải thích đủ 3 lớp: nghĩa thực (gợi sự vật/bối cảnh trực tiếp) → nghĩa biểu tượng (khái quát tư tưởng, số phận, cảm hứng chủ đạo) → vai trò dẫn dắt, gợi tò mò và thâu tóm chủ đề toàn bài.',
        example:
          'Nhan đề "Bến lặng" → vừa là bến sông quê yên ả, vừa là khoảng bình yên trong tâm hồn giúp con người neo đậu giữa dòng đời ồn ã.',
      },
    ],
    pitfalls: [
      'Diễn xuôi lại câu văn/dòng thơ bằng các từ đồng nghĩa hời hợt (kiểu "câu thơ có nghĩa là..." lặp lại y nguyên chữ của đề) mà không bóc tách nghĩa đen và nghĩa bóng.',
      'Giải thích thoát li ngữ cảnh toàn bài (suy diễn nghĩa bóng quá xa văn bản gốc).',
      'Bỏ quên bước 3 (khái quát giá trị, kết nối chủ đề và thái độ tác giả) khiến bài thường chỉ dừng ở 0,75/1,0 điểm.',
    ],
    workedExample: {
      context:
        'Chiều nghiêng qua kẽ lá bàng / Tiếng chuông chùa cũ chảy loang màu vàng / Ai gom mảnh nắng lang thang / Gửi vào ký ức một hàng mưa bay.',
      question:
        'Giải thích ý nghĩa hai dòng thơ: "Tiếng chuông chùa cũ chảy loang màu vàng / Ai gom mảnh nắng lang thang". (1,0 điểm)',
      fullScoreAnswer: [
        'Nghĩa đen (0,25đ): Gợi tả không gian buổi chiều nơi ngôi chùa cổ yên tĩnh với tiếng chuông ngân vang, sắc nắng chiều vàng nhạt và những vệt nắng cuối ngày hắt qua tán lá.',
        'Nghĩa bóng & sự tương giao tượng trưng (0,50đ): Qua ẩn dụ chuyển đổi cảm giác ("tiếng chuông... chảy loang màu vàng"), âm thanh không còn vô hình mà hóa thành sắc màu lan tỏa; hình ảnh "mảnh nắng lang thang" biểu tượng cho những khoảnh khắc thời gian và kỉ niệm rời rạc đang trôi qua, tạo sự tương giao tinh tế giữa cảnh vật bên ngoài với nỗi hoài niệm bâng khuâng trong tâm hồn nhân vật trữ tình.',
        'Khái quát giá trị (0,25đ): Hai dòng thơ góp phần gói gọn chủ đề về vẻ đẹp tĩnh lặng của ký ức và nỗi khắc khoải trước bước đi của thời gian, thể hiện tâm hồn nhạy cảm, tha thiết gắn bó với quê hương của tác giả.',
      ],
      weakAnswer:
        'Hai dòng thơ tả buổi chiều có tiếng chuông chùa và ánh nắng vàng rất đẹp, khiến tác giả nhớ về quá khứ.',
      weakDiagnosis:
        'Mới dừng ở mức kể lại nghĩa bề mặt sơ sài, chưa chỉ ra được sự tương giao cảm giác đặc trưng của thơ tượng trưng ("tiếng chuông chảy loang màu vàng"), chưa giải mã biểu tượng "mảnh nắng lang thang" và thiếu bước khái quát giá trị → chỉ đạt 0,25–0,50/1,0 điểm.',
      weakHighlights: ['rất đẹp, khiến tác giả nhớ về quá khứ'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 15: NHẬN XÉT TÍNH CÁCH, TÂM TRẠNG NHÂN VẬT / THÁI ĐỘ TÁC GIẢ
     ========================================================================== */
  {
    id: 'dang-15',
    number: 15,
    level: 'thong-hieu',
    genre: 'chung',
    title: 'Nhận xét tính cách, tâm trạng nhân vật / Thái độ, tình cảm của tác giả',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Nhận xét về tính cách / vẻ đẹp tâm hồn / diễn biến tâm trạng của nhân vật [...] trong đoạn trích."',
      'Đề hỏi: "Nhận xét thái độ, tình cảm của tác giả thể hiện qua văn bản."',
      'Đề hỏi: "Qua lời nói và hành động trong đoạn trích, nhân vật [...] hiện lên là người như thế nào?"',
      'Xuất hiện ở cả Truyện (tính cách, tâm trạng nhân vật), Thơ (tâm trạng nhân vật trữ tình, tình cảm tác giả) và Nghị luận xã hội (thái độ, lập trường người viết).',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Khái quát nhận xét bằng 2–3 tính từ chuẩn xác',
        points: '0,50đ',
        template:
          '[Nhân vật X hiện lên là người / Tâm trạng của nhân vật là / Tác giả thể hiện thái độ, tình cảm] [tính từ chuẩn xác 1], [tính từ chuẩn xác 2] và [tính từ chuẩn xác 3].',
        tips: 'Không dùng tính từ quá chung chung như "tốt bụng", "buồn", "yêu quý". Hãy nâng cấp thành 2–3 tính từ sắc nét, có chiều sâu (VD: điềm đạm, bao dung, giàu tự trọng; xót xa, trân trọng, phê phán gay gắt...).',
        placeholders: [
          {
            token: '[Nhân vật X hiện lên là người / Tâm trạng của nhân vật là / Tác giả thể hiện thái độ, tình cảm]',
            hint: 'Chọn đúng chủ thể đề hỏi: nhân vật truyện, nhân vật trữ tình hay tác giả văn bản.',
            example: 'Tác giả thể hiện thái độ, tình cảm',
          },
          {
            token: '[tính từ chuẩn xác 1]',
            hint: 'Tính từ/cụm tính từ khái quát nét nổi bật thứ nhất.',
            example: 'trân trọng, ngợi ca sâu sắc',
          },
          {
            token: '[tính từ chuẩn xác 2]',
            hint: 'Tính từ/cụm tính từ bổ sung sắc thái thứ hai (có thể đi theo cặp đối lập nếu văn bản vừa ngợi ca vừa phê phán).',
            example: 'thẳng thắn, tỉnh táo khi cảnh báo',
          },
          {
            token: '[tính từ chuẩn xác 3]',
            hint: 'Tính từ/cụm tính từ chốt sắc thái tinh tế thứ ba (nếu phù hợp ngữ liệu).',
            example: 'tin tưởng và kì vọng vào thế hệ trẻ',
          },
        ],
      },
      {
        label: 'Bước 2 — Chứng minh ngắn (bắt buộc trích dẫn nguyên văn "...")',
        points: '0,25đ',
        template:
          'Điều đó được thể hiện rõ qua hành động/lời nói/hình ảnh "[trích dẫn ngắn 1]" và "[trích dẫn ngắn 2]".',
        tips: 'Nhận xét không có dẫn chứng trích nguyên văn trong ngoặc kép rất dễ bị coi là nói suông và mất ngay 0,25đ.',
        placeholders: [
          {
            token: '[trích dẫn ngắn 1]',
            hint: 'Trích nguyên văn một chi tiết, cử chỉ, câu thoại hoặc từ ngữ cảm xúc tiêu biểu từ văn bản.',
            example: 'lặng lẽ nhường chiếc áo khoác duy nhất cho người bạn đồng hành',
          },
          {
            token: '[trích dẫn ngắn 2]',
            hint: 'Trích thêm chi tiết thứ hai để chứng minh đầy đủ cho các tính từ đã nêu ở Bước 1.',
            example: 'mỉm cười bảo mình quen chịu gió lạnh rồi',
          },
        ],
      },
      {
        label: 'Bước 3 — Khái quát ý nghĩa & tư tưởng chủ đạo',
        points: '0,25đ',
        template:
          'Ý nghĩa: Qua đó góp phần [làm sáng tỏ tư tưởng chủ đạo của văn bản / khắc sâu giá trị nhân văn] và khơi gợi [cảm xúc, nhận thức tích cực] nơi người đọc.',
        tips: 'Chốt 1–2 câu về vai trò của nét tính cách/thái độ ấy đối với chủ đề chung để hoàn thiện trọn 1,0đ.',
        placeholders: [
          {
            token: '[làm sáng tỏ tư tưởng chủ đạo của văn bản / khắc sâu giá trị nhân văn]',
            hint: 'Kết nối phẩm chất nhân vật hoặc thái độ tác giả với thông điệp lớn của đoạn trích.',
            example: 'làm sáng tỏ tư tưởng ngợi ca vẻ đẹp của lòng nhân ái thầm lặng giữa đời thường',
          },
          {
            token: '[cảm xúc, nhận thức tích cực]',
            hint: 'Chỉ ra dư âm mà nhận xét ấy để lại cho người đọc.',
            example: 'sự xúc động và ý thức sống sẻ chia, bao dung hơn',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Nhận xét tính cách nhân vật (Truyện)',
        effect:
          'Gọi tên 2–3 nét tính cách chủ đạo (nhân hậu, giàu tự trọng, kiên nghị, thực dụng, hẹp hòi...) dựa trên hành động, lời thoại, cách ứng xử trước tình huống thử thách.',
        example:
          'Nhân vật hiện lên là người điềm đạm, giàu lòng tự trọng và bao dung dù sống trong cảnh túng thiếu.',
      },
      {
        name: 'Nhận xét tâm trạng nhân vật / nhân vật trữ tình (Truyện & Thơ)',
        effect:
          'Nắm bắt đúng sắc thái cảm xúc và sự vận động của tâm trạng (từ bâng khuâng, hụt hẫng sang thức tỉnh, thanh thản; từ lo âu, day dứt sang niềm tin hi vọng...).',
        example:
          'Tâm trạng nhân vật đan xen giữa nỗi xót xa, tiếc nuối quá khứ với niềm biết ơn lặng lẽ dành cho người ở lại.',
      },
      {
        name: 'Nhận xét thái độ, tình cảm của tác giả (NLXH, Thơ, Truyện trào phúng)',
        effect:
          'Gọi rõ thái độ kép nếu có: trân trọng, ngợi ca, đồng cảm với cái đẹp/giá trị đúng đắn; phê phán, mỉa mai, trăn trở, lên án gay gắt trước thói xấu, sự giả tạo hay vô cảm.',
        example:
          'Tác giả bày tỏ thái độ thẳng thắn phê phán lối sống chạy theo hào nhoáng bề ngoài, đồng thời tha thiết khuyên nhủ người trẻ trân quý giá trị thực chất.',
      },
    ],
    pitfalls: [
      'Chỉ nêu một tính từ đơn điệu, mờ nhạt ("nhân vật là người tốt", "tác giả thấy buồn") mà không khái quát đủ 2–3 sắc thái chính xác.',
      'Nhận xét suông, hoàn toàn không trích dẫn ngắn hành động/lời nói/từ ngữ gốc trong ngoặc kép để chứng minh → mất 0,25đ.',
      'Kể lể lại toàn bộ nội dung đoạn trích thay vì dùng ngôn ngữ nhận xét, đánh giá cô đọng.',
      'Bỏ sót sắc thái thứ hai ở những văn bản có thái độ kép (ví dụ vừa châm biếm phê phán vừa xót thương, hoặc vừa cảnh báo vừa kì vọng).',
    ],
    workedExample: {
      context:
        'Suốt buổi họp xóm, ông Sáu chỉ lặng lẽ ngồi góc cuối nghe mọi người tranh cãi chuyện góp tiền sửa con đường ngập nước. Đến lúc ai cũng ngập ngừng nhìn nhau, ông mới từ tốn mở cuốn sổ tiết kiệm cũ, ghi tên mình đầu tiên với khoản đóng góp lớn nhất rồi khẽ nói: "Đường khô ráo thì lũ nhỏ đi học đỡ té, tôi già rồi đi mấy bước cũng đâu cần ai ghi công."',
      question:
        'Nhận xét về vẻ đẹp tính cách của nhân vật ông Sáu trong đoạn trích trên. (1,0 điểm)',
      fullScoreAnswer: [
        'Khái quát nhận xét (0,50đ): Ông Sáu hiện lên là người điềm đạm, hào hiệp, giàu trách nhiệm với cộng đồng và sống khiêm nhường, không mưu cầu danh tiếng.',
        'Chứng minh ngắn (0,25đ): Điều đó thể hiện rõ qua thái độ "lặng lẽ ngồi góc cuối" lắng nghe, hành động "từ tốn mở cuốn sổ tiết kiệm cũ, ghi tên mình đầu tiên với khoản đóng góp lớn nhất" và lời nói chân thành "Đường khô ráo thì lũ nhỏ đi học đỡ té... đâu cần ai ghi công".',
        'Ý nghĩa (0,25đ): Hình tượng ông Sáu góp phần làm sáng tỏ tư tưởng ngợi ca lối sống vị tha, tử tế thầm lặng giữa đời thường và khơi gợi thái độ kính trọng, học hỏi nơi người đọc.',
      ],
      weakAnswer:
        'Ông Sáu là một người rất tốt bụng và hào phóng vì ông đã bỏ nhiều tiền ra để làm đường cho mọi người trong xóm cùng đi.',
      weakDiagnosis:
        'Nhận xét còn đơn điệu ("rất tốt bụng"), thiếu nét "điềm đạm, khiêm nhường, giàu trách nhiệm cộng đồng", không trích dẫn chứng nguyên văn trong ngoặc kép và thiếu bước khái quát ý nghĩa tư tưởng → chỉ đạt khoảng 0,50/1,0 điểm.',
      weakHighlights: ['rất tốt bụng và hào phóng', 'bỏ nhiều tiền ra để làm đường'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 16: MỐI QUAN HỆ GIỮA LUẬN ĐIỂM – LÍ LẼ – BẰNG CHỨNG (NLXH)
     ========================================================================== */
  {
    id: 'dang-16',
    number: 16,
    level: 'thong-hieu',
    genre: 'nlxh',
    title: 'Phân tích mối quan hệ giữa luận điểm – lí lẽ – bằng chứng (Nghị luận xã hội)',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi: "Phân tích mối quan hệ giữa luận điểm, lí lẽ và bằng chứng trong đoạn văn trên."',
      'Đề hỏi: "Nhận xét tác dụng của việc kết hợp lí lẽ và bằng chứng trong văn bản."',
      'Đề hỏi: "Việc đưa bằng chứng [...] có tác dụng như thế nào trong việc làm sáng tỏ luận điểm của tác giả?"',
      'Dạng câu hỏi Thông hiểu đặc thù của văn bản Nghị luận xã hội trong chương trình Ngữ văn 12 mới.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Phân tích vai trò của lí lẽ',
        points: '0,25đ',
        template:
          'Vai trò của lí lẽ: Các lí lẽ về [nêu gọn nội dung lí lẽ chính trong đoạn] giúp cắt nghĩa, phân tích rõ bản chất và tầm quan trọng của vấn đề.',
        tips: 'Không chỉ nói chung chung "lí lẽ giúp giải thích vấn đề"; phải tóm gọn 1 mệnh đề nêu đúng nội dung lí lẽ của đoạn văn.',
        placeholders: [
          {
            token: '[nêu gọn nội dung lí lẽ chính trong đoạn]',
            hint: 'Tóm lược nhanh ý phân tích "tại sao / như thế nào" mà tác giả trình bày trong đoạn trích.',
            example: 'tư duy phản biện giúp con người làm chủ công cụ AI thay vì bị lệ thuộc thụ động',
          },
        ],
      },
      {
        label: 'Bước 2 — Phân tích vai trò của bằng chứng (kèm trích ngắn)',
        points: '0,25đ',
        template:
          'Vai trò của bằng chứng: Chi tiết "[trích ngắn bằng chứng tiêu biểu]" đóng vai trò minh họa thực tế, mang lại tính xác thực, cụ thể và độ tin cậy cao cho lập luận.',
        tips: 'Bắt buộc trích ngắn bằng chứng cụ thể (số liệu, tên nhân vật, nghiên cứu, sự kiện thực tế) trong ngoặc kép để chứng minh bạn nhận diện chuẩn xác.',
        placeholders: [
          {
            token: '[trích ngắn bằng chứng tiêu biểu]',
            hint: 'Trích gọn dữ kiện xác thực (số liệu, nhân vật, nghiên cứu) xuất hiện trong văn bản.',
            example: 'khảo sát năm 2025 cho thấy 68% sinh viên thường xuyên kiểm chứng nguồn có khả năng giải quyết vấn đề tốt hơn',
          },
        ],
      },
      {
        label: 'Bước 3 — Khái quát mối quan hệ gắn kết & tác dụng chung',
        points: '0,50đ',
        template:
          'Mối quan hệ & tác dụng chung: Lí lẽ và bằng chứng gắn kết chặt chẽ, bổ trợ lẫn nhau (lí lẽ soi sáng bản chất, bằng chứng kiểm chứng thực tiễn) nhằm làm sáng tỏ luận điểm "[nêu rõ luận điểm]", giúp bài viết sắc bén, logic và giàu sức thuyết phục.',
        tips: 'Phải nêu đích danh luận điểm mà lí lẽ và bằng chứng cùng phục vụ — đây là điểm mấu chốt để ăn trọn 0,50đ lớp tổng hợp.',
        placeholders: [
          {
            token: '[nêu rõ luận điểm]',
            hint: 'Ghi gọn câu nhận định chính (luận điểm trung tâm) của đoạn văn hoặc văn bản.',
            example: 'Năng lực tự học và tư duy độc lập quyết định giá trị bền vững của người trẻ trong kỷ nguyên AI',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Luận điểm (Trục định hướng)',
        effect:
          'Đóng vai trò là ý kiến, quan điểm trung tâm dẫn dắt toàn bộ đoạn văn; mọi lí lẽ và bằng chứng đều quy tụ nhằm bảo vệ và làm sáng tỏ luận điểm này.',
      },
      {
        name: 'Lí lẽ (Chiều sâu phân tích)',
        effect:
          'Đảm nhiệm việc cắt nghĩa, mổ xẻ bản chất, nguyên nhân – hệ quả để người đọc hiểu rõ "vì sao luận điểm ấy đúng" trên phương diện tư duy logic.',
      },
      {
        name: 'Bằng chứng (Độ xác thực thực tiễn)',
        effect:
          'Đưa ra số liệu, sự kiện, nhân vật, nghiên cứu có thật để chứng thực cho lí lẽ, tránh lập luận suông, tăng mạnh độ tin cậy và sức thuyết phục.',
      },
    ],
    pitfalls: [
      'Nhầm lẫn giữa câu lí lẽ với bằng chứng (lấy một câu phân tích chung chung gọi là bằng chứng).',
      'Chỉ chép lại nguyên văn luận điểm, lí lẽ, bằng chứng như câu Nhận biết Dạng 9 mà quên phân tích vai trò và mối quan hệ bổ trợ giữa chúng.',
      'Nói chung chung "giúp đoạn văn thuyết phục hơn" nhưng không nêu rõ làm sáng tỏ luận điểm cụ thể nào trong văn bản → mất 0,50đ.',
    ],
    workedExample: {
      context:
        'Sự kiên trì tích lũy mỗi ngày tạo nên sức mạnh thay đổi vượt xa những nỗ lực bộc phát nhất thời. Khi ta duy trì thói quen học đều đặn dù chỉ một phần trăm tiến bộ mỗi hôm, kiến thức không chỉ được ghi nhớ bền vững mà còn tạo ra hiệu ứng cộng dồn theo thời gian. Theo tính toán của tác giả James Clear trong cuốn "Thói quen nguyên tử", nếu mỗi ngày tốt hơn 1%, sau một năm con người có thể tiến bộ gấp 37 lần so với điểm xuất phát.',
      question:
        'Phân tích mối quan hệ giữa luận điểm, lí lẽ và bằng chứng trong đoạn văn trên. (1,0 điểm)',
      fullScoreAnswer: [
        'Vai trò của lí lẽ (0,25đ): Lí lẽ về việc duy trì thói quen học đều đặn giúp ghi nhớ bền vững và tạo "hiệu ứng cộng dồn theo thời gian" đã cắt nghĩa rõ cơ chế và bản chất tạo nên sức mạnh của sự kiên trì.',
        'Vai trò của bằng chứng (0,25đ): Bằng chứng về tính toán của tác giả James Clear trong "Thói quen nguyên tử" ("mỗi ngày tốt hơn 1%, sau một năm... tiến bộ gấp 37 lần") đóng vai trò minh họa trực quan bằng số liệu cụ thể, mang lại tính xác thực và độ tin cậy cao.',
        'Mối quan hệ & tác dụng chung (0,50đ): Lí lẽ và bằng chứng gắn kết chặt chẽ, bổ trợ lẫn nhau (lí lẽ giải thích quy luật, bằng chứng chứng thực bằng con số ấn tượng) nhằm làm sáng tỏ luận điểm trung tâm "Sự kiên trì tích lũy mỗi ngày tạo nên sức mạnh thay đổi vượt xa những nỗ lực bộc phát nhất thời", giúp lập luận sắc bén, logic và giàu sức thuyết phục.',
      ],
      weakAnswer:
        'Đoạn văn có luận điểm ở câu đầu, lí lẽ ở câu hai và bằng chứng của James Clear ở câu ba, các yếu tố này kết hợp làm bài viết hay và thuyết phục hơn.',
      weakDiagnosis:
        'Chỉ dừng ở mức chỉ vị trí các câu (giống Nhận biết), chưa phân tích vai trò riêng của lí lẽ và bằng chứng, chưa chỉ rõ cơ chế bổ trợ để làm sáng tỏ luận điểm cụ thể nào → chỉ đạt khoảng 0,25–0,50/1,0 điểm.',
      weakHighlights: ['ở câu đầu, lí lẽ ở câu hai', 'làm bài viết hay và thuyết phục hơn'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 17: CHỦ ĐỀ, TƯ TƯỞNG, THÔNG ĐIỆP CHÍNH & NHẬN XÉT CẤU TỨ (THƠ)
     ========================================================================== */
  {
    id: 'dang-17',
    number: 17,
    level: 'thong-hieu',
    genre: 'tho',
    title: 'Nêu chủ đề, tư tưởng, thông điệp chính & Nhận xét cấu tứ thơ',
    targetScore: '1,0 điểm',
    timeBudget: '5–6 phút',
    recognitionCues: [
      'Đề hỏi (Khung A): "Nêu chủ đề / tư tưởng / thông điệp chính của văn bản trên."',
      'Đề hỏi (Khung B): "Nhận xét về cấu tứ / mạch cảm xúc của bài thơ."',
      'Đề hỏi kết hợp: "Chỉ ra cách tổ chức mạch cảm xúc và nêu tư tưởng chủ đạo của bài thơ."',
      'Lưu ý: Đọc kĩ đề xem hỏi Khung A (Chủ đề – Tư tưởng – Thông điệp) hay Khung B (Cấu tứ thơ) để chọn đúng khung công thức bên dưới.',
    ],
    formulaSteps: [
      {
        label: 'Khung A — Bước 1: Xác định Chủ đề của văn bản',
        points: '0,50đ',
        template:
          '[Khung Chủ đề – Thông điệp] Chủ đề: Văn bản tập trung [phản ánh / ngợi ca / bàn luận] về [vấn đề trung tâm của văn bản].',
        tips: 'Chủ đề là "vấn đề đời sống được đặt ra và thể hiện xuyên suốt văn bản". Diễn đạt thành 1 câu khái quát, không vụn vặt.',
        placeholders: [
          {
            token: '[Khung Chủ đề – Thông điệp]',
            hint: 'Áp dụng Khung A khi đề hỏi về chủ đề, tư tưởng hoặc thông điệp chính.',
            example: 'Áp dụng cho câu hỏi Chủ đề – Tư tưởng – Thông điệp',
          },
          {
            token: '[phản ánh / ngợi ca / bàn luận]',
            hint: 'Chọn động từ phù hợp thể loại: ngợi ca/thể hiện (Thơ), phản ánh/tố cáo/ngợi ca (Truyện), bàn luận/khẳng định (NLXH).',
            example: 'ngợi ca và thể hiện nỗi nhớ da diết',
          },
          {
            token: '[vấn đề trung tâm của văn bản]',
            hint: 'Gọi đúng trục nội dung bao trùm toàn bộ văn bản.',
            example: 'vẻ đẹp bình dị của quê hương và tình cảm gắn bó thiêng liêng với cội nguồn',
          },
        ],
      },
      {
        label: 'Khung A — Bước 2: Rút ra Tư tưởng / Thông điệp chính',
        points: '0,50đ',
        template:
          'Tư tưởng / Thông điệp: Qua đó, tác giả gửi gắm bài học, thông điệp sâu sắc: con người cần [thông điệp 1], đồng thời biết [thông điệp 2].',
        tips: 'Tư tưởng/Thông điệp là "thái độ, lời nhắn nhủ tác giả gửi tới người đọc". Viết thành 2 vế rõ ràng (nên làm gì / cần trân trọng điều gì) để ăn chắc 0,50đ.',
        placeholders: [
          {
            token: '[thông điệp 1]',
            hint: 'Bài học nhận thức hoặc thái độ sống thứ nhất rút ra trực tiếp từ văn bản.',
            example: 'trân trọng, gìn giữ những kí ức và cội nguồn gia đình bình dị',
          },
          {
            token: '[thông điệp 2]',
            hint: 'Bài học hành động hoặc chiều bổ sung thứ hai để thông điệp trọn vẹn.',
            example: 'lấy tình yêu thương ấy làm điểm tựa để sống nhân hậu và có trách nhiệm hơn',
          },
        ],
      },
      {
        label: 'Khung B — Bước 1: Nhận xét cách tổ chức cấu tứ & mạch cảm xúc (Thơ)',
        points: '0,50đ',
        template:
          '[Khung Cấu tứ thơ] Cách tổ chức mạch cảm xúc: Bài thơ được triển khai theo mạch [từ ngoại cảnh đến nội tâm / từ quá khứ đến hiện tại / đối lập giữa A và B / xoay quanh hình ảnh trung tâm X], thể hiện rõ từ [mở đầu] đến [cao trào / lắng đọng ở kết bài].',
        tips: 'Cấu tứ là cách tác giả tổ chức hình tượng và dẫn dắt mạch cảm xúc xuyên suốt bài thơ. Phải chỉ rõ điểm khởi đầu, bước chuyển và điểm kết của mạch thơ.',
        placeholders: [
          {
            token: '[Khung Cấu tứ thơ]',
            hint: 'Áp dụng Khung B khi đề hỏi về cấu tứ, mạch cảm xúc hoặc sự vận động hình tượng của bài thơ.',
            example: 'Áp dụng cho câu hỏi Nhận xét cấu tứ thơ',
          },
          {
            token: '[từ ngoại cảnh đến nội tâm / từ quá khứ đến hiện tại / đối lập giữa A và B / xoay quanh hình ảnh trung tâm X]',
            hint: 'Chọn đúng mô hình cấu tứ nổi bật nhất trong bài thơ đề cho.',
            example: 'từ ngoại cảnh đến nội tâm và xoay quanh hình ảnh trung tâm là ngọn khói bếp chiều',
          },
          {
            token: '[mở đầu]',
            hint: 'Nêu ngắn gọn điểm xuất phát của mạch cảm xúc ở khổ đầu.',
            example: 'hình ảnh làn khói lam mỏng manh nơi mái rạ cuối chiều',
          },
          {
            token: '[cao trào / lắng đọng ở kết bài]',
            hint: 'Nêu sự chuyển hóa thành suy ngẫm, tình cảm sâu lắng ở các khổ cuối.',
            example: 'niềm tri ân sâu thẳm với dáng mẹ tần tảo và cội nguồn quê nhà',
          },
        ],
      },
      {
        label: 'Khung B — Bước 2: Đánh giá tác dụng nghệ thuật & tư tưởng của cấu tứ',
        points: '0,50đ',
        template:
          'Tác dụng của cấu tứ: Tạo nên sự liền mạch, chặt chẽ và nét độc đáo trong cách biểu đạt; giúp làm nổi bật tư tưởng chủ đạo là [chủ đề bài thơ] và tạo dư âm lắng đọng cho người đọc.',
        tips: 'Luôn gắn hiệu quả cấu tứ với việc làm nổi bật tư tưởng chủ đạo và chiều sâu cảm xúc của bài thơ.',
        placeholders: [
          {
            token: '[chủ đề bài thơ]',
            hint: 'Gọi tên ngắn gọn tư tưởng trung tâm mà cấu tứ bài thơ hướng tới làm nổi bật.',
            example: 'tình mẫu tử thiêng liêng và sức mạnh nâng đỡ của mái ấm quê hương',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Cấu tứ đi từ ngoại cảnh đến nội tâm',
        effect:
          'Bắt đầu bằng việc quan sát cảnh vật, thiên nhiên, không gian bên ngoài rồi dần lắng vào thế giới cảm xúc, hồi ức và chiêm nghiệm sâu kín bên trong.',
      },
      {
        name: 'Cấu tứ vận động theo trục thời gian (quá khứ → hiện tại → tương lai)',
        effect:
          'Gợi dòng chảy của ký ức và sự trưởng thành, tạo độ lắng sâu khi đối chiếu giữa ngày đã qua với hiện tại đang sống.',
      },
      {
        name: 'Cấu tứ đối lập / tương phản giữa A và B',
        effect:
          'Đặt hai trạng thái, không gian hay hình ảnh trái ngược cạnh nhau (ồn ào – tĩnh lặng, nhỏ bé – vĩnh cửu) để làm bật sáng chân lí thẩm mĩ bất ngờ.',
      },
      {
        name: 'Cấu tứ xoay quanh một hình ảnh / biểu tượng trung tâm X',
        effect:
          'Lấy một hình ảnh xuyên suốt (ngọn đèn, dòng sông, bàn tay mẹ, chiếc lá...) làm sợi chỉ đỏ kết nối các khổ thơ, tăng dần tầng nghĩa biểu tượng qua mỗi lần xuất hiện.',
      },
    ],
    pitfalls: [
      'Trộn lẫn khái niệm "chủ đề" (vấn đề bài viết thể hiện) với "thông điệp" (bài học gửi tới người đọc) thành một câu cụt lủn → chỉ đạt 0,50/1,0 điểm.',
      'Khi đề hỏi "nhận xét cấu tứ", học sinh lại đi phân tích từng biện pháp tu từ lẻ tẻ hoặc chép thể thơ thay vì chỉ ra cách tổ chức mạch cảm xúc và hình tượng xuyên suốt bài.',
      'Gọi tên mô hình cấu tứ chung chung ("từ ngoại cảnh đến nội tâm") mà không chỉ ra cụ thể khổ đầu viết gì và khổ cuối chuyển sang cảm xúc gì.',
    ],
    workedExample: {
      context:
        'Khổ 1: Chiều rơi xuống mái ngói rêu / Ngọn khói bếp cũ cong vèo gió đông.\nKhổ 2: Khói len qua tóc mẹ bồng / Cay nơi khóe mắt mà nồng hương cơm.\nKhổ 3: Mai sau đi khắp nẻo đường / Lòng còn giữ mãi một phương khói lành.',
      question:
        'Nhận xét về cấu tứ và nêu chủ đề chính của đoạn thơ trên. (1,0 điểm)',
      fullScoreAnswer: [
        'Cấu tứ & cách tổ chức mạch cảm xúc (0,50đ): Đoạn thơ được tổ chức theo cấu tứ xoay quanh hình ảnh trung tâm "ngọn khói bếp" kết hợp mạch vận động từ ngoại cảnh đến nội tâm và từ hiện tại hướng về tương lai — mở đầu bằng bức tranh chiều quê với ngọn khói bay trong gió (Khổ 1), lắng sâu vào nỗi vất vả, ấm áp bên dáng mẹ (Khổ 2) và khép lại bằng lời tự nhủ gắn bó thủy chung với quê hương trên mọi nẻo đường (Khổ 3).',
        'Tác dụng & chủ đề chính (0,50đ): Cấu tứ giản dị, liền mạch và giàu sức gợi giúp nâng hình ảnh "khói bếp" đời thường thành biểu tượng của cội nguồn; qua đó làm nổi bật chủ đề ngợi ca tình mẫu tử ấm áp, tình yêu quê hương bền chặt và gửi gắm thông điệp hãy luôn trân trọng mái ấm gia đình.',
      ],
      weakAnswer:
        'Đoạn thơ viết theo thể lục bát, có cấu tứ hay và nói về khói bếp quê hương với người mẹ.',
      weakDiagnosis:
        'Nhầm sang nêu thể thơ, nhận xét cấu tứ mơ hồ ("hay") mà không chỉ ra trục hình ảnh trung tâm "ngọn khói bếp" cùng sự vận động mạch cảm xúc từ ngoại cảnh đến nội tâm, đồng thời diễn đạt chủ đề quá sơ sài → chỉ đạt 0,25/1,0 điểm.',
      weakHighlights: ['thể lục bát, có cấu tứ hay', 'nói về khói bếp quê hương với người mẹ'],
    },
    relatedExamIds: [],
  },
];
