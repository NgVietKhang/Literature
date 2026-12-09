/**
 * Toàn bộ 3 dạng câu hỏi Mức Vận dụng — Câu 5 (2,0 điểm, chiếm 40% tổng điểm Đọc hiểu).
 * Trọng số rất lớn, quyết định mức điểm giỏi (4,5 – 5,0/5,0) trong Kỳ thi chung HK1 Sở GD&ĐT TP.HCM:
 * - Dạng 18: Bày tỏ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần) theo khung 4 bước
 * - Dạng 19: Rút ra thông điệp / bài học ý nghĩa nhất theo khung 4 bước (lí giải 2 chiều thuận–nghịch + bối cảnh AI/MXH)
 * - Dạng 20: Nhận xét tác động của văn bản đến bản thân / So sánh ngắn với trải nghiệm hoặc tác phẩm khác theo khung 3 bước
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md` (Phần 4)
 * Hợp đồng dữ liệu: `LessonItem` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').LessonItem[]} */
export const lessonsVanDung = [
  /* ==========================================================================
     DẠNG 18: BÀY TỎ QUAN ĐIỂM (ĐỒNG TÌNH / KHÔNG ĐỒNG TÌNH / ĐỒNG TÌNH MỘT PHẦN)
     ========================================================================== */
  {
    id: 'dang-18',
    number: 18,
    level: 'van-dung',
    genre: 'chung',
    title: 'Bày tỏ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần) và lí giải',
    targetScore: '2,0 điểm',
    timeBudget: '12–15 phút',
    recognitionCues: [
      'Đề hỏi: "Anh/Chị có đồng tình với quan điểm / ý kiến [...] của tác giả không? Vì sao? (Trình bày khoảng 8–12 dòng)."',
      'Đề nêu một nhận định giàu tính gợi mở hoặc mang từ khóa tuyệt đối ("luôn luôn", "chỉ có", "duy nhất", "hoàn toàn", "mọi... đều...") → ưu tiên chiến thuật "Đồng tình một phần".',
      'Yêu cầu dung lượng chuẩn Câu 5 (2,0 điểm): 1 đoạn văn chặt chẽ dài 10–12 dòng hoặc 1 câu chốt lập trường + 3–4 gạch đầu dòng phân tích sâu.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Khẳng định rõ quan điểm (chốt lập trường ngay câu đầu)',
        points: '0,25đ',
        template:
          'Em [hoàn toàn đồng tình / không đồng tình / đồng tình một phần] với quan điểm "[nhắc lại gọn quan điểm trong đề]".',
        tips: 'Mẹo ăn điểm tư duy phản biện: Nếu nhận định mang tính tuyệt đối ("chỉ cần", "luôn luôn", "tất cả") hoặc có hai mặt, chọn "đồng tình một phần" sẽ giúp Bước 3 phản đề cực kì tự nhiên và sắc bén.',
        placeholders: [
          {
            token: '[hoàn toàn đồng tình / không đồng tình / đồng tình một phần]',
            hint: 'Chọn dứt khoát 1 trong 3 lập trường ngay câu mở đầu, không lập lờ "vừa đúng vừa sai".',
            example: 'đồng tình một phần',
          },
          {
            token: '[nhắc lại gọn quan điểm trong đề]',
            hint: 'Trích nguyên văn hoặc dẫn gọn nhận định đề bài yêu cầu bàn luận.',
            example: 'Chỉ cần đi thật nhanh, người trẻ mới không bị bỏ lại phía sau',
          },
        ],
      },
      {
        label: 'Bước 2 — Lí giải chiều chính (đưa ít nhất 2 lí lẽ thuyết phục)',
        points: '0,75đ',
        template:
          'Thứ nhất, [lí lẽ 1 phân tích tính đúng đắn, giá trị tích cực đối với nhận thức và hành động]. Thứ hai, [lí lẽ 2 phân tích ý nghĩa thực tiễn đối với sự phát triển của cá nhân và xã hội].',
        tips: 'Dùng cặp từ chuyển ý mạch lạc ("Thứ nhất,... Thứ hai,..." hoặc "Trước hết,... Hơn thế nữa,...") để giám khảo quét thấy ngay 2 luận cứ độc lập, không lặp ý.',
        placeholders: [
          {
            token: '[lí lẽ 1 phân tích tính đúng đắn, giá trị tích cực đối với nhận thức và hành động]',
            hint: 'Giải thích vì sao quan điểm ấy hợp lí ở bình diện nhận thức/tinh thần của mỗi cá nhân.',
            example:
              'trong thế giới vận động từng giờ, sự nhanh nhạy và tinh thần chủ động nắm bắt thời cơ giúp người trẻ thích nghi sớm, không rơi vào tâm thế trì trệ',
          },
          {
            token: '[lí lẽ 2 phân tích ý nghĩa thực tiễn đối với sự phát triển của cá nhân và xã hội]',
            hint: 'Mở rộng tác động tích cực của quan điểm đối với thành quả học tập, công việc hoặc cộng đồng.',
            example:
              'tốc độ tiếp cận tri thức mới mở ra nhiều cơ hội cọ xát, giúp mỗi cá nhân rút ngắn khoảng cách hội nhập và đóng góp kịp thời cho xã hội',
          },
        ],
      },
      {
        label: 'Bước 3 — Mở rộng / Phản đề nhẹ (vũ khí đạt trọn điểm phản biện)',
        points: '0,50đ',
        template:
          'Tuy nhiên, [chỉ rõ giới hạn, ngoại lệ của quan điểm hoặc nhắc nhở cách hiểu linh hoạt để tránh rơi vào cực đoan].',
        tips: 'Nếu chọn "hoàn toàn đồng tình", viết theo hướng "Tuy nhiên, cần hiểu và áp dụng quan điểm này một cách linh hoạt, tránh rơi vào cực đoan như...". Nếu chọn "đồng tình một phần", xoáy thẳng vào từ khóa tuyệt đối của đề.',
        placeholders: [
          {
            token: '[chỉ rõ giới hạn, ngoại lệ của quan điểm hoặc nhắc nhở cách hiểu linh hoạt để tránh rơi vào cực đoan]',
            hint: 'Lật nhẹ góc nhìn đối lập để cho thấy tư duy đa chiều, tỉnh táo (không phủ nhận hoàn toàn vế trên).',
            example:
              'từ "chỉ cần" trong nhận định là quá tuyệt đối; nếu chỉ chạy theo tốc độ mà thiếu định hướng đúng và nền tảng bền vững, người trẻ rất dễ kiệt sức, hời hợt hoặc đi chệch giá trị bản thân',
          },
        ],
      },
      {
        label: 'Bước 4 — Liên hệ bản thân / thực tế (chốt hành động cụ thể)',
        points: '0,50đ',
        template:
          'Từ đó, bản thân em nhận thức rằng [bài học nhận thức chốt lại] và sẽ [hành động cụ thể của bản thân hoặc người trẻ hiện nay kèm ví dụ ngắn].',
        tips: 'Tránh lời hứa sáo rỗng ("em sẽ cố gắng học giỏi hơn"). Hãy nêu hành động đo đếm được gắn với đời sống học sinh lớp 12 (lập kế hoạch tự học, kiểm chứng thông tin, rèn kĩ năng...).',
        placeholders: [
          {
            token: '[bài học nhận thức chốt lại]',
            hint: 'Rút gọn thái độ sống cân bằng sau khi đã phân tích hai mặt vấn đề.',
            example: 'tốc độ chỉ thật sự có nghĩa khi đi cùng bản lĩnh vững vàng và chiều sâu nội lực',
          },
          {
            token: '[hành động cụ thể của bản thân hoặc người trẻ hiện nay kèm ví dụ ngắn]',
            hint: 'Nêu rõ việc làm thiết thực của bản thân trong học tập/cuộc sống (có thể lồng 1 ví dụ gần gũi).',
            example:
              'chủ động cập nhật phương pháp ôn thi mới nhưng luôn dành 30 phút mỗi tối để tự hệ thống lại kiến thức gốc thay vì học vẹt theo trào lưu cấp tốc',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Lập trường 1 — Hoàn toàn đồng tình (có mở rộng chừng mực)',
        effect:
          'Dùng khi quan điểm trong đề là chân lí nhân văn, đạo lí đúng đắn, toàn diện (không chứa từ khóa cực đoan). Vẫn bắt buộc có Bước 3 mở rộng ("Tuy nhiên, cần vận dụng linh hoạt, tránh cực đoan...") để ăn trọn 0,50đ.',
      },
      {
        name: 'Lập trường 2 — Đồng tình một phần (Vũ khí điểm cao cho nhận định tuyệt đối)',
        effect:
          'Lựa chọn tối ưu khi nhận định có từ khóa tuyệt đối ("chỉ cần", "luôn luôn", "hoàn toàn", "duy nhất") hoặc có hai mặt lợi – hại. Bước 2 chứng minh phần hợp lí; Bước 3 chỉ thẳng mặt hạn chế / ngoại lệ → thể hiện tư duy phản biện sắc sảo.',
      },
      {
        name: 'Lập trường 3 — Không đồng tình (phản biện văn minh, có lí lẽ)',
        effect:
          'Dùng khi đề đưa ra một quan niệm phiến diện, ích kỉ hoặc lỗi thời. Lập luận cần điềm tĩnh, chỉ ra ít nhất 2 hệ lụy rõ ràng của quan điểm sai lệch rồi đề xuất cách nhìn đúng đắn, nhân văn thay thế.',
      },
      {
        name: 'Kho mẫu câu chuyển ý học thuật cho Dạng 18',
        effect:
          'Mở đầu: "Em đồng tình một phần với quan điểm..." • Lí giải: "Thứ nhất, không thể phủ nhận rằng... / Thứ hai, trên phương diện thực tiễn..." • Phản đề nhẹ: "Tuy nhiên, nhìn từ góc độ đa chiều hơn..." • Liên hệ: "Từ nhận thức ấy, là học sinh lớp 12 đứng trước ngưỡng cửa trưởng thành, em chọn..."',
      },
    ],
    pitfalls: [
      'Viết sơ sài 3–4 dòng, chỉ lặp lại lời của đề ("em đồng tình vì điều đó rất đúng và có ích cho cuộc sống") → chỉ đạt tối đa 0,50–0,75/2,0 điểm.',
      'Gặp nhận định tuyệt đối hóa ("chỉ cần...", "luôn luôn...") nhưng vội vã chọn "hoàn toàn đồng tình" mà không lật lại điểm bất hợp lí.',
      'Bỏ quên Bước 3 (Mở rộng / Phản đề nhẹ) → mất trọn 0,50 điểm tư duy phản biện.',
      'Bỏ quên Bước 4 (Liên hệ bản thân) hoặc liên hệ quá chung chung ("em sẽ cố gắng trở thành công dân có ích") không gắn hành động cụ thể.',
    ],
    workedExample: {
      context:
        'Trong một bài viết bàn về nhịp sống của giới trẻ thời đại số, tác giả nêu nhận định: "Chỉ cần đi thật nhanh, người trẻ mới không bị bỏ lại phía sau giữa thế giới biến đổi từng ngày."',
      question:
        'Anh/Chị có đồng tình với nhận định trên không? Vì sao? (Trình bày khoảng 10–12 dòng). (2,0 điểm)',
      fullScoreAnswer: [
        'Bước 1 — Khẳng định rõ lập trường (0,25đ): Em đồng tình một phần với nhận định "Chỉ cần đi thật nhanh, người trẻ mới không bị bỏ lại phía sau giữa thế giới biến đổi từng ngày."',
        'Bước 2 — Lí giải chiều chính với 2 lí lẽ (0,75đ): Thứ nhất, không thể phủ nhận phần hợp lí của ý kiến khi nhấn mạnh vai trò của tốc độ và sự nhạy bén trong thời đại công nghệ phát triển vũ bão; biết chủ động cập nhật tri thức mới, thích nghi sớm với công cụ hiện đại giúp người trẻ nắm bắt thời cơ thay vì rơi vào tâm thế trì trệ, tụt hậu. Thứ hai, trên phương diện thực tiễn, tinh thần khẩn trương còn rèn cho mỗi cá nhân tác phong quyết đoán, rút ngắn khoảng cách hội nhập và tạo ra nhiều giá trị kịp thời cho cộng đồng.',
        'Bước 3 — Mở rộng / Phản đề nhẹ (0,50đ): Tuy nhiên, cụm từ "chỉ cần" trong nhận định mang tính tuyệt đối hóa và chưa thật sự toàn diện; bởi nếu chỉ mải miết chạy đua về tốc độ mà thiếu định hướng đúng đắn, thiếu chiều sâu tri thức và sức bền tâm lí, người trẻ rất dễ rơi vào trạng thái kiệt sức, sống hời hợt hoặc đi thật nhanh nhưng lại lạc hướng. Thực tế cho thấy những thành tựu bền vững luôn đòi hỏi cả sự nhanh nhạy lẫn những khoảng lặng để suy ngẫm và tích lũy nội lực.',
        'Bước 4 — Liên hệ bản thân & hành động cụ thể (0,50đ): Từ nhận thức đó, là học sinh lớp 12 đứng trước kỳ thi quan trọng, em học cách kết hợp giữa sự chủ động và nhịp độ bền bỉ: tích cực ứng dụng công nghệ để tìm kiếm tài liệu, luyện đề khoa học, nhưng đồng thời luôn dành thời gian tự hệ thống hóa kiến thức gốc và lắng nghe bản thân thay vì chạy theo những trào lưu ôn thi cấp tốc trên mạng.',
      ],
      weakAnswer:
        'Em hoàn toàn đồng tình với nhận định trên vì xã hội bây giờ phát triển rất nhanh. Nếu người trẻ đi chậm thì chắc chắn sẽ bị bỏ lại phía sau và không thể thành công được. Do đó chúng ta cần phải luôn cố gắng đi thật nhanh để theo kịp thời đại và trở thành người có ích.',
      weakDiagnosis:
        'Bài viết chỉ dài 3–4 dòng, diễn xuôi lặp lại chính câu chữ của đề mà chưa triển khai được 2 lí lẽ phân tích sâu; bỏ qua từ khóa tuyệt đối "chỉ cần" nên không có phản đề mở rộng (mất 0,50đ); phần liên hệ cuối quá chung chung, sáo rỗng, thiếu hành động cụ thể (mất 0,50đ) → chỉ đạt khoảng 0,50–0,75/2,0 điểm.',
      weakHighlights: [
        'xã hội bây giờ phát triển rất nhanh',
        'chắc chắn sẽ bị bỏ lại phía sau',
        'luôn cố gắng đi thật nhanh để theo kịp thời đại',
      ],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 19: RÚT RA THÔNG ĐIỆP / BÀI HỌC Ý NGHĨA NHẤT
     ========================================================================== */
  {
    id: 'dang-19',
    number: 19,
    level: 'van-dung',
    genre: 'chung',
    title: 'Rút ra thông điệp / bài học có ý nghĩa nhất đối với bản thân (hoặc tuổi trẻ) và lí giải',
    targetScore: '2,0 điểm',
    timeBudget: '12–15 phút',
    recognitionCues: [
      'Đề hỏi: "Thông điệp / bài học nào từ văn bản trên có ý nghĩa nhất đối với anh/chị? Hãy lí giải (khoảng 8–12 dòng)."',
      'Đề hỏi: "Từ nội dung đoạn trích, anh/chị hãy rút ra một bài học sâu sắc nhất cho thế hệ trẻ hôm nay và giải thích vì sao."',
      'Dấu hiệu bẫy: Đề hỏi "ý nghĩa NHẤT" (số ít) → bắt buộc chọn DUY NHẤT 1 thông điệp sắc nét, tuyệt đối không liệt kê 3–4 bài học làm loãng ý.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét',
        points: '0,25đ',
        template:
          'Thông điệp có ý nghĩa nhất đối với em qua văn bản trên là: [một câu khẳng định hoặc lời khuyên ngắn gọn, sắc nét bám sát tư tưởng văn bản].',
        tips: 'Chỉ chọn ĐÚNG 1 thông điệp đắt giá nhất và diễn đạt thành một câu mệnh lệnh/khuyên nhủ rõ ràng (VD: "Cần giữ vững bản lĩnh và tư duy độc lập trước mọi biến động").',
        placeholders: [
          {
            token: '[một câu khẳng định hoặc lời khuyên ngắn gọn, sắc nét bám sát tư tưởng văn bản]',
            hint: 'Viết thành 1 câu khẳng định rõ ràng, cô đọng; tránh gom 3–4 ý rời rạc vào một câu.',
            example: 'Hãy giữ vững sự tử tế thầm lặng và bản lĩnh trung thực ngay cả khi không ai dõi theo',
          },
        ],
      },
      {
        label: 'Bước 2 — Lí giải tầm quan trọng theo 2 chiều (thuận – nghịch)',
        points: '1,00đ',
        template:
          'Thông điệp này đặc biệt sâu sắc bởi: Về chiều thuận, khi [thực hiện thông điệp], mỗi người sẽ [lợi ích giúp trưởng thành, vượt nghịch cảnh, khẳng định giá trị]. Ngược lại, ở chiều nghịch, nếu [đánh mất / thiếu đi điều đó], con người dễ [hệ lụy: gục ngã, sống mờ nhạt, đánh mất cơ hội hoặc niềm tin].',
        tips: 'Bước này chiếm trọn 1,00 điểm! Cấu trúc song hành Thuận (nếu có → được gì) + Nghịch (nếu thiếu → mất gì) tạo sức thuyết phục gấp đôi so với chỉ khen một chiều.',
        placeholders: [
          {
            token: '[thực hiện thông điệp]',
            hint: 'Diễn đạt hành vi sống theo thông điệp đã chọn.',
            example: 'biết nuôi dưỡng lòng tử tế xuất phát từ sự chân thành',
          },
          {
            token: '[lợi ích giúp trưởng thành, vượt nghịch cảnh, khẳng định giá trị]',
            hint: 'Chỉ ra ít nhất 2 giá trị tích cực cho tâm hồn, sự trưởng thành và các mối quan hệ.',
            example:
              'tìm thấy sự bình an tự tại trong tâm hồn, xây dựng được niềm tin bền vững nơi người xung quanh và lan tỏa năng lượng nhân văn cho cộng đồng',
          },
          {
            token: '[đánh mất / thiếu đi điều đó]',
            hint: 'Đặt giả thuyết phản chứng khi con người đi ngược thông điệp.',
            example: 'sống thực dụng, chỉ làm điều tốt để phô trương hay bỏ mặc nỗi đau của người khác',
          },
          {
            token: '[hệ lụy: gục ngã, sống mờ nhạt, đánh mất cơ hội hoặc niềm tin]',
            hint: 'Nêu rõ hậu quả tiêu cực đối với nhân cách cá nhân và xã hội.',
            example:
              'dễ đánh mất giá trị cốt lõi của bản thân, rơi vào sự cô độc tinh thần và làm rạn nứt lòng tin giữa người với người',
          },
        ],
      },
      {
        label: 'Bước 3 — Gắn với bối cảnh hiện đại của người trẻ',
        points: '0,25đ',
        template:
          'Trong bối cảnh thế hệ trẻ ngày nay phải đối mặt với [áp lực đồng trang lứa / mạng xã hội / thời đại AI biến động], thông điệp ấy càng trở thành [điểm tựa / la bàn giá trị thiết thực].',
        tips: 'Chạm đúng hơi thở thời đại (mạng xã hội dễ phô trương, áp lực đồng trang lứa, trí tuệ nhân tạo AI thay đổi nhanh) giúp bài viết có chiều sâu thực tiễn, ghi điểm rất cao với giám khảo TP.HCM.',
        placeholders: [
          {
            token: '[áp lực đồng trang lứa / mạng xã hội / thời đại AI biến động]',
            hint: 'Chọn 1–2 đặc trưng đời sống đương đại gắn trực tiếp với nội dung thông điệp.',
            example: 'áp lực đồng trang lứa, sự hào nhoáng của mạng xã hội và nhịp biến động nhanh của thời đại AI',
          },
          {
            token: '[điểm tựa / la bàn giá trị thiết thực]',
            hint: 'Khẳng định vai trò dẫn đường của thông điệp đối với người trẻ hôm nay.',
            example: 'chiếc la bàn tinh thần giúp người trẻ giữ được bản sắc thật và sự tỉnh táo trước những giá trị ảo',
          },
        ],
      },
      {
        label: 'Bước 4 — Đề xuất 2 hành động cụ thể của bản thân',
        points: '0,50đ',
        template:
          'Để biến thông điệp thành hành động, bản thân em sẽ bắt đầu từ hai việc làm thiết thực: trước hết trong học tập là [hành động cụ thể 1]; đồng thời trong đời sống hằng ngày là [hành động cụ thể 2].',
        tips: 'Chốt rõ ĐỦ 2 hành động cụ thể (1 gắn học tập, 1 gắn đời sống/ứng xử) — mỗi hành động ứng với 0,25đ, đảm bảo không mất điểm vặt.',
        placeholders: [
          {
            token: '[hành động cụ thể 1]',
            hint: 'Một việc làm cụ thể, khả thi ngay trong quá trình học lớp 12.',
            example: 'trung thực trong kiểm tra, chủ động chia sẻ phương pháp và tài liệu ôn thi cho bạn bè gặp khó khăn',
          },
          {
            token: '[hành động cụ thể 2]',
            hint: 'Một việc làm cụ thể trong ứng xử gia đình, tập thể hoặc không gian mạng.',
            example:
              'lắng nghe, giúp đỡ những hoàn cảnh khó khăn quanh mình bằng sự chân thành và ứng xử văn minh, không bình luận công kích trên mạng xã hội',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Nguyên tắc chọn "1 thông điệp duy nhất"',
        effect:
          'Đề hỏi "ý nghĩa nhất" nhưng học sinh liệt kê 3–4 bài học sẽ bị phân tán dung lượng, không bài học nào phân tích đủ sâu → mất điểm ở cả Bước 1 lẫn Bước 2. Chọn 1 mũi nhọn duy nhất và đào thật sâu.',
      },
      {
        name: 'Cấu trúc lí giải 2 chiều Thuận – Nghịch (1,00đ)',
        effect:
          'Chiều thuận ("Khi biết..., ta sẽ...") khẳng định giá trị kiến tạo; Chiều nghịch ("Ngược lại, nếu thiếu..., con người sẽ...") chứng minh tính cấp thiết không thể thay thế của bài học.',
      },
      {
        name: 'Mẫu câu mở đầu & chuyển ý gắn bối cảnh AI / MXH',
        effect:
          'Mở đầu: "Từ những suy ngẫm trong văn bản, thông điệp chạm tới em sâu sắc nhất là..." • Chiều nghịch: "Trái lại, nếu đánh mất điểm tựa ấy..." • Bối cảnh hiện đại: "Đặt vào bối cảnh người trẻ hôm nay giữa vòng xoáy mạng xã hội, áp lực đồng trang lứa và kỷ nguyên AI..." • Chốt 2 hành động: "Nhận thức rõ điều đó, em tự đặt cho mình hai hành động cụ thể: thứ nhất là...; thứ hai là..."',
      },
    ],
    pitfalls: [
      'Liệt kê cùng lúc 3–4 thông điệp ("em rút ra bài học phải yêu thương, phải cố gắng, phải trung thực, phải đoàn kết") khiến bài viết loãng, thiếu chiều sâu.',
      'Chỉ lí giải một chiều thuận (nói lợi ích chung chung), thiếu hẳn chiều nghịch (hậu quả nếu thiếu phẩm chất/giá trị đó) → mất 0,50đ ở Bước 2.',
      'Quên gắn với bối cảnh đời sống người trẻ hiện đại (mạng xã hội, áp lực đồng trang lứa, thời đại AI) và chỉ nêu 1 hành động mờ nhạt thay vì 2 việc làm cụ thể.',
    ],
    workedExample: {
      context:
        'Đoạn trích nghị luận xã hội bàn về giá trị của sự tự học và tư duy độc lập: "Công cụ thông minh có thể trả lời thay bạn hàng nghìn câu hỏi trong chớp mắt, nhưng không thể sống thay bạn một giây phút trưởng thành nào nếu bạn từ bỏ thói quen tự suy nghĩ."',
      question:
        'Rút ra một thông điệp có ý nghĩa nhất đối với bản thân anh/chị từ đoạn trích trên và lí giải. (Trình bày khoảng 10–12 dòng). (2,0 điểm)',
      fullScoreAnswer: [
        'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét (0,25đ): Thông điệp có ý nghĩa nhất đối với em qua đoạn trích là: Mỗi người cần rèn luyện năng lực tự học và giữ vững tư duy độc lập thay vì phó mặc suy nghĩ của mình cho công cụ bên ngoài.',
        'Bước 2 — Lí giải tầm quan trọng theo 2 chiều thuận – nghịch (1,00đ): Về chiều thuận, khi chủ động tự tìm tòi, đặt câu hỏi và tự tháo gỡ vấn đề, kiến thức mới thực sự chuyển hóa thành năng lực nội tại, giúp mỗi cá nhân trưởng thành vững vàng, tự tin vượt qua thử thách và khẳng định bản sắc riêng không thể thay thế. Ngược lại, ở chiều nghịch, nếu đánh mất thói quen tự suy nghĩ và quen sao chép đáp án có sẵn, bộ não sẽ dần trì trệ, con người trở nên thụ động, sống mờ nhạt theo lối mòn và dễ gục ngã khi phải tự đưa ra quyết định quan trọng trong cuộc đời.',
        'Bước 3 — Gắn với bối cảnh hiện đại của người trẻ (0,25đ): Trong bối cảnh thế hệ trẻ ngày nay đối diện với sự bùng nổ của trí tuệ nhân tạo AI, thuật toán mạng xã hội dẫn dắt thị hiếu và áp lực đồng trang lứa nặng nề, thông điệp này càng trở nên cấp thiết như chiếc neo giữ bản lĩnh để ta làm chủ công nghệ chứ không bị công nghệ dẫn dắt.',
        'Bước 4 — Nêu 2 hành động cụ thể (0,50đ): Để biến bài học ấy thành thói quen hằng ngày, bản thân em sẽ thực hiện hai việc làm thiết thực: trước hết trong học tập, em luôn tự lập dàn ý, tự giải đề trước rồi mới dùng công cụ số để đối chiếu và rà soát lỗ hổng kiến thức; đồng thời trong đời sống, em tập thói quen kiểm chứng nguồn tin đa chiều trước khi tin hay chia sẻ bất kỳ quan điểm nào trên mạng xã hội.',
      ],
      weakAnswer:
        'Qua đoạn trích, em rút ra nhiều bài học ý nghĩa như phải chăm chỉ tự học, biết tư duy độc lập, không ỷ lại vào máy móc và phải biết cố gắng vươn lên trong cuộc sống. Vì tự học rất quan trọng giúp học sinh đạt điểm cao và thành công trong tương lai nên em sẽ chăm chỉ học tập hơn mỗi ngày.',
      weakDiagnosis:
        'Mắc lỗi liệt kê dàn trải 4 bài học thay vì chọn duy nhất 1 thông điệp sắc nét; chỉ lí giải một chiều hết sức sơ sài ("giúp đạt điểm cao"), hoàn toàn thiếu chiều nghịch (mất 0,50–0,75đ); không gắn bối cảnh người trẻ thời AI/MXH và không nêu được 2 hành động cụ thể → chỉ đạt khoảng 0,50–0,75/2,0 điểm.',
      weakHighlights: [
        'nhiều bài học ý nghĩa như phải chăm chỉ tự học, biết tư duy độc lập, không ỷ lại',
        'tự học rất quan trọng giúp học sinh đạt điểm cao',
        'chăm chỉ học tập hơn mỗi ngày',
      ],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     DẠNG 20: TÁC ĐỘNG CỦA VĂN BẢN ĐẾN BẢN THÂN / SO SÁNH NGẮN
     ========================================================================== */
  {
    id: 'dang-20',
    number: 20,
    level: 'van-dung',
    genre: 'chung',
    title: 'Nhận xét tác động của văn bản đến bản thân / So sánh ngắn với trải nghiệm hoặc tác phẩm khác',
    targetScore: '2,0 điểm',
    timeBudget: '12–15 phút',
    recognitionCues: [
      'Đề hỏi: "Văn bản trên đã tác động như thế nào đến nhận thức, cảm xúc và cách ứng xử của bản thân anh/chị? (Trình bày khoảng 8–12 dòng)."',
      'Đề hỏi: "Hình ảnh / chi tiết / tư tưởng [...] trong văn bản gợi cho anh/chị liên tưởng đến trải nghiệm thực tế nào hoặc tác phẩm nào khác? Hãy chia sẻ ngắn gọn."',
      'Đề hỏi: "So sánh ngắn thông điệp của văn bản đọc hiểu với một trải nghiệm cá nhân / tác phẩm văn học mà anh/chị từng biết."',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chỉ ra điểm kết nối / tương đồng rõ ràng',
        points: '0,75đ',
        template:
          'Chi tiết/hình ảnh/tư tưởng "[trích ngắn yếu tố trọng tâm trong văn bản]" gợi cho em sự kết nối sâu sắc với [trải nghiệm thực tế cụ thể của bản thân / tác phẩm văn học X của tác giả Y]. Điểm tương đồng nổi bật giữa hai đối tượng là [phân tích rõ nét gặp gỡ về hoàn cảnh, cảm xúc hoặc giá trị nhân văn].',
        tips: 'Phải gọi đích danh 1 chi tiết/tư tưởng cụ thể trong văn bản đọc hiểu và kết nối với 1 trải nghiệm có thật hoặc 1 tác phẩm quen thuộc, chỉ rõ chúng gặp nhau ở điểm cốt lõi nào.',
        placeholders: [
          {
            token: '[trích ngắn yếu tố trọng tâm trong văn bản]',
            hint: 'Dẫn ngắn hình ảnh, chi tiết hoặc câu nói gây ấn tượng mạnh nhất trong ngữ liệu.',
            example: 'hình ảnh người mẹ lặng lẽ chong đèn vá áo giữa đêm gió bấc',
          },
          {
            token: '[trải nghiệm thực tế cụ thể của bản thân / tác phẩm văn học X của tác giả Y]',
            hint: 'Chọn 1 kí ức chân thật của chính mình hoặc 1 tác phẩm văn học tiêu biểu (ghi đúng tên tác phẩm & tác giả).',
            example: 'kí ức những đêm mùa thi mẹ em âm thầm đặt ly sữa ấm trên bàn học rồi khẽ khép cửa',
          },
          {
            token: '[phân tích rõ nét gặp gỡ về hoàn cảnh, cảm xúc hoặc giá trị nhân văn]',
            hint: 'Nêu rõ điểm chung về vẻ đẹp tình cảm, quy luật đời sống hay thông điệp tinh thần.',
            example:
              'cả hai đều tôn vinh tình yêu thương gia đình bền bỉ, không ồn ào lời hoa mĩ mà thấm sâu trong từng cử chỉ chăm chút giản dị nhất',
          },
        ],
      },
      {
        label: 'Bước 2 — Chỉ ra nét riêng / điểm khác biệt độc đáo',
        points: '0,50đ',
        template:
          'Tuy vậy, văn bản đọc hiểu vẫn mang một nét riêng đầy ấn tượng: trong khi [đặc điểm ở trải nghiệm / tác phẩm đối chiếu], thì văn bản lại [phân tích sắc thái độc đáo về bối cảnh, nghệ thuật thể hiện hoặc chiều sâu tư tưởng của ngữ liệu].',
        tips: 'Đây là bước tạo phân hóa giữa bài điểm khá (1,25đ) và bài điểm tối đa (2,0đ). Dù so sánh với trải nghiệm cá nhân hay tác phẩm khác, luôn chỉ ra được sắc thái riêng không trùng lặp của văn bản trong đề.',
        placeholders: [
          {
            token: '[đặc điểm ở trải nghiệm / tác phẩm đối chiếu]',
            hint: 'Nêu ngắn gọn bối cảnh, góc nhìn hoặc sắc thái cảm xúc ở trải nghiệm/tác phẩm liên hệ.',
            example:
              'trải nghiệm của em gắn với nhịp sống đô thị hiện đại và những áp lực học hành thường nhật',
          },
          {
            token: '[phân tích sắc thái độc đáo về bối cảnh, nghệ thuật thể hiện hoặc chiều sâu tư tưởng của ngữ liệu]',
            hint: 'Chỉ rõ cách khắc họa mới mẻ, chất thơ, giọng điệu hoặc tầng nghĩa sâu hơn của ngữ liệu.',
            example:
              'văn bản đặt tình thân trong khung cảnh làng quê nghèo khó bằng hình ảnh giàu sức tượng trưng, làm nổi bật nỗi day dứt muộn màng của đứa con khi trưởng thành đi xa',
          },
        ],
      },
      {
        label: 'Bước 3 — Đánh giá tác động toàn diện (Nhận thức – Cảm xúc – Hành động)',
        points: '0,75đ',
        template:
          'Chính sự cộng hưởng ấy đã tác động mạnh mẽ đến bản thân em: về nhận thức, em hiểu sâu sắc hơn rằng [nhận thức mới]; về cảm xúc, văn bản bồi đắp trong em [sắc thái tình cảm chân thành]; từ đó thúc đẩy em điều chỉnh thái độ sống bằng việc [hành động thiết thực cụ thể].',
        tips: 'Triển khai đủ kiềng 3 chân "Nhận thức → Cảm xúc → Hành động" để giám khảo chấm trọn 0,75đ cuối cùng mà không thể trừ sót bất kì phương diện nào.',
        placeholders: [
          {
            token: '[nhận thức mới]',
            hint: 'Điều bạn nhìn nhận sâu sắc, chín chắn hơn sau khi đọc văn bản.',
            example:
              'hạnh phúc lớn nhất không nằm ở những điều xa xôi mà hiện hữu ngay trong sự nâng đỡ thầm lặng của người thân mỗi ngày',
          },
          {
            token: '[sắc thái tình cảm chân thành]',
            hint: 'Cảm xúc được đánh thức: lòng biết ơn, sự xót xa, niềm tự hào, sự đồng cảm...',
            example: 'lòng biết ơn tha thiết và sự trân quý từng khoảnh khắc sum vầy bên gia đình',
          },
          {
            token: '[hành động thiết thực cụ thể]',
            hint: 'Một thay đổi ứng xử rõ ràng, gần gũi trong đời sống hằng ngày.',
            example:
              'giảm thời gian lướt điện thoại mỗi tối để trò chuyện cùng cha mẹ, chủ động sẻ chia việc nhà và nói lời cảm ơn khi còn kịp',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Biến thể 1 — Liên hệ, đối chiếu với trải nghiệm thực tế của bản thân',
        effect:
          'Ưu tiên một trải nghiệm ngắn gọn, chân thật, giàu chi tiết đời sống (gia đình, bạn bè, lần vấp ngã, khoảnh khắc chứng kiến lòng tốt...). Tránh bịa đặt khuôn sáo hoặc kể lể dài dòng chiếm hết dung lượng phân tích.',
      },
      {
        name: 'Biến thể 2 — So sánh ngắn với một tác phẩm văn học khác',
        effect:
          'Chọn tác phẩm quen thuộc, nắm chắc tên tác giả và chi tiết tiêu biểu (VD: "Chiếc thuyền ngoài xa", "Vợ nhặt", "Tây Tiến", "Việt Bắc", "Đất Nước"...). Chỉ rõ điểm gặp gỡ về đề tài/tư tưởng rồi làm nổi bật nét riêng về hoàn cảnh, giọng điệu hay cách biểu đạt của văn bản trong đề.',
      },
      {
        name: 'Mô hình 3 tầng tác động (Nhận thức – Cảm xúc – Hành động)',
        effect:
          '1) Nhận thức: Hiểu ra quy luật/giá trị sâu sắc nào? • 2) Cảm xúc: Bồi đắp rung động nhân văn nào? • 3) Hành động: Thay đổi thói quen/cách ứng xử cụ thể nào ngay từ hôm nay?',
      },
      {
        name: 'Kho mẫu câu mở đầu & chuyển ý cho Dạng 20',
        effect:
          'Kết nối: "Đọc chi tiết..., em chợt thấy sự đồng điệu sâu sắc với..." • Nét riêng: "Điểm làm nên sức ám ảnh riêng của văn bản này so với... nằm ở chỗ..." • Tác động 3 tầng: "Gấp trang văn lại, tác phẩm không chỉ đánh thức trong em nhận thức..., bồi đắp cảm xúc..., mà còn nhắc em bắt đầu thay đổi từ hành động..."',
      },
    ],
    pitfalls: [
      'Chỉ nhận xét cảm tính chung chung ("văn bản rất hay, xúc động, giúp em yêu cuộc sống hơn") mà không bám vào chi tiết/hình ảnh cụ thể nào trong ngữ liệu.',
      'Kể lể quá dài về trải nghiệm cá nhân hoặc tóm tắt lại tác phẩm liên hệ mà quên Bước 2 (chỉ ra nét riêng / điểm khác biệt độc đáo của văn bản đọc hiểu) → mất ngay 0,50đ.',
      'Phần đánh giá tác động chỉ nói cảm xúc, quên nêu sự thay đổi về nhận thức và hành động điều chỉnh thái độ sống cụ thể.',
      'Ghi sai tên tác giả hoặc nhầm chi tiết tác phẩm văn học khi liên hệ so sánh — nếu không chắc chắn tên tác phẩm, nên liên hệ với trải nghiệm thực tế chân thật của bản thân.',
    ],
    workedExample: {
      context:
        'Đoạn thơ hiện đại khắc họa hình ảnh "bàn tay cha chai sần nâng chiếc xe đạp cũ qua con dốc đầy sỏi đá để con kịp giờ đến lớp trong buổi sớm sương mù".',
      question:
        'Hình ảnh người cha trong đoạn thơ trên gợi cho anh/chị liên tưởng đến trải nghiệm thực tế nào (hoặc tác phẩm nào) và tác động ra sao đến bản thân anh/chị? (Trình bày khoảng 10–12 dòng). (2,0 điểm)',
      fullScoreAnswer: [
        'Bước 1 — Chỉ ra điểm kết nối / tương đồng (0,75đ): Hình ảnh "bàn tay cha chai sần nâng chiếc xe đạp cũ qua con dốc đầy sỏi đá" trong đoạn thơ gợi cho em sự kết nối sâu sắc với trải nghiệm có thật của chính mình vào những chiều mưa tầm tã năm lớp 11, khi ba em vẫn lặng lẽ đứng chờ ngoài cổng trường với chiếc áo mưa sờn vai và nhường phần khô ráo nhất cho con. Điểm tương đồng chạm tới trái tim giữa đoạn thơ và kí ức cá nhân ấy là vẻ đẹp của tình phụ tử thầm lặng: không bộc lộ bằng những lời ngọt ngào mà hiện hữu trọn vẹn qua sự hi sinh bền bỉ, sẵn sàng gánh lấy nhọc nhằn để mở lối bằng phẳng cho con bước tới tương lai.',
        'Bước 2 — Chỉ ra nét riêng / điểm khác biệt độc đáo (0,50đ): Tuy vậy, đoạn thơ vẫn mang một sắc thái nghệ thuật riêng đầy ám ảnh: trong khi trải nghiệm của em gắn với nhịp sống phố thị quen thuộc, thì tác giả lại đặt tình cha trong khung cảnh "buổi sớm sương mù" và "con dốc đầy sỏi đá", dùng chi tiết biểu tượng "bàn tay chai sần" để nâng nỗi vất vả đời thường thành biểu tượng cho cả hành trình nhọc nhằn mà cha đã âm thầm dìu con lớn khôn.',
        'Bước 3 — Đánh giá tác động qua 3 tầng Nhận thức – Cảm xúc – Hành động (0,75đ): Chính sự cộng hưởng ấy đã tác động sâu sắc đến bản thân em: về nhận thức, em hiểu rõ hơn rằng phía sau mỗi bước trưởng thành bình yên của mình luôn có những vết chai lặng lẽ của đấng sinh thành; về cảm xúc, đoạn thơ bồi đắp trong em lòng biết ơn chân thành pha chút day dứt vì có lúc còn vô tâm trước nỗi vất vả của cha mẹ; từ đó thúc đẩy em điều chỉnh cách sống bằng việc biết lắng nghe cha mẹ nhiều hơn, chủ động sẻ chia công việc gia đình và nỗ lực học tập nghiêm túc để đền đáp sự hi sinh ấy.',
      ],
      weakAnswer:
        'Hình ảnh người cha trong đoạn thơ rất xúc động và làm em nhớ đến ba của em ở nhà. Ba em cũng rất thương em và hay chở em đi học mỗi ngày. Đọc xong đoạn thơ, em thấy rất yêu thương gia đình hơn và tự hứa sẽ cố gắng học thật giỏi để không phụ lòng cha mẹ.',
      weakDiagnosis:
        'Đoạn viết sơ sài 3–4 dòng, liên hệ trải nghiệm chung chung không làm rõ điểm tương đồng về bản chất tình phụ tử thầm lặng; hoàn toàn bỏ trống Bước 2 (không chỉ ra nét riêng độc đáo của đoạn thơ — mất 0,50đ); đánh giá tác động hời hợt, thiếu chiều sâu nhận thức và hành động cụ thể → chỉ đạt khoảng 0,50–0,75/2,0 điểm.',
      weakHighlights: [
        'rất xúc động và làm em nhớ đến ba của em ở nhà',
        'hay chở em đi học mỗi ngày',
        'rất yêu thương gia đình hơn và tự hứa sẽ cố gắng học thật giỏi',
      ],
    },
    relatedExamIds: [],
  },
];
