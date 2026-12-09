/**
 * PHASE 5 — Bộ 3 Đề Đọc hiểu Mẫu hoàn chỉnh: Nhóm 1 — TRUYỆN.
 *
 * Phủ trọn 3 tiểu thể loại truyện trong ma trận Sở GD&ĐT TP.HCM (HK1 2026–2027):
 * 1. `de-truyen-01`: Tiểu thuyết (hiện đại / trào phúng – tâm lí) — lồng ghép Chuyên đề Nói mỉa (`noi-mia`)
 * 2. `de-truyen-02`: Truyện ngắn (tâm lí đời sống) — D3, D4, D11, D12, D19
 * 3. `de-truyen-03`: Truyện truyền kì (có yếu tố kì ảo) — D1+D3, D4, D12, D14, D20
 *
 * Mọi ngữ liệu được biên soạn mới ngoài SGK, đảm bảo độ dài 450–680 chữ (<= 700 chữ),
 * 5 câu – tổng đúng 5,0 điểm, tuân thủ tuyệt đối hợp đồng schema `ExamPaper`.
 */

export const examsTruyen = [
  // =========================================================================
  // ĐỀ 1: TIỂU THUYẾT (HIỆN ĐẠI / TRÀO PHÚNG – TÂM LÍ)
  // =========================================================================
  {
    id: 'de-truyen-01',
    group: 'truyen',
    format: 'prose',
    subGenre: 'Tiểu thuyết (hiện đại / trào phúng – tâm lí)',
    title: 'Chiếc huy hiệu màu vàng ròng',
    sourceNote:
      'Trích chương IV tiểu thuyết "Gương mờ phố thị" — Ngữ liệu văn học ngoài SGK biên soạn mới theo chuẩn ma trận Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM.',
    wordCount: 583,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Hội trường tầng chín của khách sạn Hoàng Kim buổi chiều cuối năm sáng rực ánh đèn chùm pha lê. Dưới hàng ghế bọc nhung đỏ, gần hai trăm vị khách đồng loạt vỗ tay rào rào khi người dẫn chương trình xướng tên ông Đặng Khải — Giám đốc Quỹ Khởi Tạo Cộng Đồng — lên nhận danh hiệu "Gương sáng liêm chính". Khoác bộ vest cắt may phẳng phiu, ông Đặng Khải thong thả bước lên bục gỗ, nở nụ cười vừa đủ khiêm nhường, vừa đủ uy nghi trước hàng chục ống kính máy ảnh đang chớp liên hồi.',
        highlights: [
          {
            anchorId: 'tr1-ngoi-ke',
            phrase:
              'ông Đặng Khải — Giám đốc Quỹ Khởi Tạo Cộng Đồng — lên nhận danh hiệu "Gương sáng liêm chính"',
          },
          {
            anchorId: 'tr1-dn-ben-ngoai',
            phrase:
              'Khoác bộ vest cắt may phẳng phiu, ông Đặng Khải thong thả bước lên bục gỗ, nở nụ cười vừa đủ khiêm nhường, vừa đủ uy nghi',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'Thật là một bậc "thanh liêm mẫu mực": vừa nghẹn ngào rao giảng trước hội trường về đức tính tiết kiệm từng đồng ngân sách cho người nghèo, ngài vừa kín đáo xoay cổ tay ngắm chiếc đồng hồ Thụy Sĩ phiên bản giới hạn mới sắm bằng khoản "phí tư vấn phát sinh" tháng trước. Tấm huy hiệu màu vàng ròng vừa được ghim trang trọng lên ve áo trái khiến ngực ông như nở thêm mấy phân. Đọc bài diễn văn cảm ơn dài bốn trang do cấp dưới thức trắng hai đêm soạn sẵn, giọng ông trầm ấm, ngân rung đúng chỗ cần xúc động, khiến mấy vị đại biểu hàng đầu gật gù thán phục trước sự "tận tụy hiếm có" của người đứng đầu.',
        highlights: [
          {
            anchorId: 'tr1-noi-mia-1',
            phrase:
              'Thật là một bậc "thanh liêm mẫu mực": vừa nghẹn ngào rao giảng trước hội trường về đức tính tiết kiệm từng đồng ngân sách cho người nghèo, ngài vừa kín đáo xoay cổ tay ngắm chiếc đồng hồ Thụy Sĩ phiên bản giới hạn mới sắm bằng khoản "phí tư vấn phát sinh" tháng trước',
          },
          {
            anchorId: 'tr1-noi-mia-2',
            phrase:
              'khiến mấy vị đại biểu hàng đầu gật gù thán phục trước sự "tận tụy hiếm có" của người đứng đầu',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Giữa tiếng vỗ tay vang dội, trong đầu ông Đặng Khải lại thoáng chạy qua một phép tính lạnh lùng. Chỉ cần bức ảnh ông nhận huy hiệu tối nay lên trang nhất vài tờ báo mạng, mọi lời xì xào quanh dự án nước sạch ở huyện ven biển khắc tự chìm xuống. Ông thầm nhủ, sự ghi nhận và danh hiệu của xã hội luôn là thước đo rõ ràng nhất cho giá trị cống hiến của một con người; miễn tấm vỏ ngoài còn lấp lánh, chẳng ai rảnh hơi lật tung từng trang hóa đơn đã khép kín. Thế nhưng, đúng lúc ông đưa tay nâng bó hoa lan trắng, ánh mắt ông chợt chạm phải một gương mặt quen ngồi lặng lẽ ở hàng ghế cuối cùng.',
        highlights: [
          {
            anchorId: 'tr1-dn-ong-khai',
            phrase:
              'trong đầu ông Đặng Khải lại thoáng chạy qua một phép tính lạnh lùng',
          },
          {
            anchorId: 'tr1-quan-diem',
            phrase:
              'sự ghi nhận và danh hiệu của xã hội luôn là thước đo rõ ràng nhất cho giá trị cống hiến của một con người',
          },
        ],
      },
      {
        id: 'p4',
        label: 'Đoạn 4',
        text: 'Nụ cười chuẩn mực trên môi ông bỗng khựng lại chừng nửa giây, sống lưng khẽ lạnh đi một thoáng. Ngồi dưới kia là Minh Thư, cô kế toán trưởng trẻ tuổi đã nộp đơn xin thôi việc sáng thứ Hai. Trong khoảnh khắc ngắn ngủi ấy, ông Khải thấy chiếc huy hiệu trên ve áo bỗng nặng trĩu như một mảnh chì, còn ánh đèn sân khấu chói gắt tựa đang rọi thẳng vào gáy mình. Ông vội tránh ánh nhìn ấy, quay sang bắt tay vị chủ tọa thật chặt như để tìm lại vẻ tự tin quen thuộc.',
        highlights: [
          {
            anchorId: 'tr1-tam-trang-khai',
            phrase:
              'Nụ cười chuẩn mực trên môi ông bỗng khựng lại chừng nửa giây, sống lưng khẽ lạnh đi một thoáng',
          },
          {
            anchorId: 'tr1-huy-hieu-chi',
            phrase:
              'ông Khải thấy chiếc huy hiệu trên ve áo bỗng nặng trĩu như một mảnh chì, còn ánh đèn sân khấu chói gắt tựa đang rọi thẳng vào gáy mình',
          },
        ],
      },
      {
        id: 'p5',
        label: 'Đoạn 5',
        text: 'Từ hàng ghế cuối, Minh Thư không vỗ tay. Qua ánh mắt tỉnh táo và có phần chua xót của cô, người đàn ông đang đứng trên bục kia chẳng còn chút nào uy nghiêm như lời giới thiệu hoa mĩ; mỗi câu chữ thấm đẫm đạo lí vọng ra từ chiếc loa công suất lớn đều va đập chát chúa với những con số chênh lệch khoanh đỏ trong tập hồ sơ kiểm toán cô đang đặt ngay trên đùi. Minh Thư khẽ kéo khóa chiếc cặp da, đứng dậy lặng lẽ rời khỏi hội trường trước khi bữa tiệc rượu sâm panh kịp bắt đầu, bỏ lại phía sau những tràng pháo tay vẫn còn kéo dài không dứt.',
        highlights: [
          {
            anchorId: 'tr1-dn-minh-thu',
            phrase:
              'Qua ánh mắt tỉnh táo và có phần chua xót của cô, người đàn ông đang đứng trên bục kia chẳng còn chút nào uy nghiêm như lời giới thiệu hoa mĩ',
          },
          {
            anchorId: 'tr1-ho-so-do',
            phrase:
              'những con số chênh lệch khoanh đỏ trong tập hồ sơ kiểm toán cô đang đặt ngay trên đùi',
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
        prompt: 'Xác định ngôi kể và kiểu người kể chuyện trong đoạn trích trên.',
        formulaHint:
          'Áp dụng Dạng 1: Xác định rõ 2 ý — (1) Ngôi kể (thứ nhất / thứ ba) và (2) Kiểu người kể chuyện (toàn tri / hạn tri) kèm dấu hiệu ngắn trong văn bản.',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Xác định ngôi kể',
            points: 0.25,
            answerText: 'Đoạn trích sử dụng ngôi kể thứ ba.',
            keywords: ['ngôi kể thứ ba'],
            passageAnchorIds: ['tr1-ngoi-ke'],
            examinerNote:
              'Người kể giấu mình, gọi các nhân vật bằng tên riêng và đại từ ("ông Đặng Khải", "ngài", "Minh Thư", "cô").',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Xác định kiểu người kể chuyện',
            points: 0.25,
            answerText:
              'Kiểu người kể chuyện: người kể chuyện toàn tri (giấu mình, vừa bao quát toàn bộ không gian hội trường vừa thấu suốt suy nghĩ thầm kín, phép tính bên trong của ông Đặng Khải lẫn góc nhìn, tâm trạng chua xót của Minh Thư).',
            keywords: ['người kể chuyện toàn tri', 'thấu suốt suy nghĩ'],
            passageAnchorIds: ['tr1-dn-ong-khai', 'tr1-dn-minh-thu'],
            examinerNote:
              'Bắt buộc gọi đúng thuật ngữ "người kể chuyện toàn tri"; nếu chỉ ghi "ngôi thứ ba" sẽ mất 0,25đ.',
          },
        ],
        commonMistakes: [
          'Chỉ trả lời "ngôi kể thứ ba" mà bỏ quên vế xác định kiểu người kể chuyện toàn tri.',
          'Nhầm lẫn khái niệm "tác giả" với "người kể chuyện".',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-02'],
        prompt:
          'Xác định điểm nhìn trần thuật và chỉ ra sự dịch chuyển điểm nhìn trong đoạn trích.',
        formulaHint:
          'Áp dụng Dạng 2: Nêu rõ sự kết hợp điểm nhìn bên ngoài – bên trong và chỉ đúng mạch dịch chuyển từ người kể chuyện → ông Đặng Khải → Minh Thư.',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Xác định kiểu điểm nhìn trần thuật',
            points: 0.25,
            answerText:
              'Đoạn trích kết hợp linh hoạt giữa điểm nhìn của người kể chuyện (điểm nhìn bên ngoài quan sát cảnh hội trường, hành động) và điểm nhìn của nhân vật (điểm nhìn bên trong đi sâu vào suy nghĩ, cảm giác).',
            keywords: ['điểm nhìn bên ngoài', 'điểm nhìn bên trong', 'người kể chuyện', 'nhân vật'],
            passageAnchorIds: ['tr1-dn-ben-ngoai', 'tr1-dn-ong-khai'],
            examinerNote:
              'Gọi tên chuẩn cặp khái niệm "điểm nhìn bên ngoài" và "điểm nhìn bên trong" theo ma trận Sở TP.HCM.',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Chỉ ra sự dịch chuyển điểm nhìn',
            points: 0.25,
            answerText:
              'Có sự dịch chuyển điểm nhìn rõ rệt: từ điểm nhìn bên ngoài của người kể chuyện (Đoạn 1–2) dịch chuyển vào điểm nhìn bên trong của ông Đặng Khải (Đoạn 3–4), rồi tiếp tục dịch chuyển sang điểm nhìn của cô kế toán trưởng Minh Thư ở hàng ghế cuối (Đoạn 5).',
            keywords: ['dịch chuyển điểm nhìn', 'ông Đặng Khải', 'Minh Thư'],
            passageAnchorIds: ['tr1-dn-ben-ngoai', 'tr1-dn-ong-khai', 'tr1-dn-minh-thu'],
            examinerNote:
              'Phải chỉ rõ đủ 3 chặng dịch chuyển (người kể → ông Khải → Minh Thư) để ăn trọn 0,25đ.',
          },
        ],
        commonMistakes: [
          'Chỉ ghi "điểm nhìn của người kể chuyện" mà không phát hiện sự dịch chuyển sang Minh Thư ở Đoạn 5.',
          'Nhầm lẫn giữa ngôi kể (thứ ba) và điểm nhìn trần thuật (bên ngoài/bên trong, nhân vật).',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        hasVietnameseTopic: 'noi-mia',
        linkedLessonIds: ['dang-11', 'dang-13'],
        prompt:
          'Chỉ ra và phân tích tác dụng của biện pháp tu từ nói mỉa được sử dụng trong Đoạn 2 của đoạn trích.',
        formulaHint:
          'Áp dụng Chuyên đề Nói mỉa (Phụ lục 6) kết hợp Dạng 11 & Dạng 13: Chỉ ra cụm từ đặt trong ngoặc kép (0,25đ) → Độ vênh giữa lời khen và bản chất thực tế (0,25đ) → Tác dụng châm biếm và thái độ tác giả dưới góc nhìn toàn tri (0,5đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra biểu hiện nói mỉa nguyên văn',
            points: 0.25,
            answerText:
              'Biện pháp tu từ nói mỉa được thể hiện qua các từ ngữ khen ngợi đặt trong dấu ngoặc kép và cách gọi trang trọng: bậc "thanh liêm mẫu mực", khoản "phí tư vấn phát sinh", sự "tận tụy hiếm có", kết hợp cách xưng gọi "ngài".',
            keywords: ['nói mỉa', '"thanh liêm mẫu mực"', '"tận tụy hiếm có"', 'dấu ngoặc kép'],
            passageAnchorIds: ['tr1-noi-mia-1', 'tr1-noi-mia-2'],
            examinerNote:
              'Bắt buộc trích đúng ít nhất 2 cụm từ nói mỉa nguyên văn trong ngoặc kép ở Đoạn 2.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Phân tích độ vênh giữa nghĩa bề mặt và bản chất',
            points: 0.25,
            answerText:
              'Tạo độ vênh đối lập gay gắt giữa vỏ bọc trang trọng bề ngoài với sự thật lố bịch bên dưới: miệng rao giảng "tiết kiệm từng đồng ngân sách" nhưng tay ngắm đồng hồ Thụy Sĩ mua bằng tiền khuất tất; được khen "tận tụy" trong khi bài diễn văn lại do cấp dưới thức trắng hai đêm viết hộ.',
            keywords: ['độ vênh', 'đối lập', 'vỏ bọc', 'sự thật lố bịch'],
            passageAnchorIds: ['tr1-noi-mia-1', 'tr1-noi-mia-2'],
            examinerNote:
              'Giải mã đúng nghịch lí giữa ngôn từ tôn vinh và hành vi thực tế để không hiểu nhầm theo nghĩa đen.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Tác dụng nghệ thuật, điểm nhìn & thái độ tác giả',
            points: 0.5,
            answerText:
              'Tạo giọng điệu châm biếm, mỉa mai sâu cay, sắc sảo; phát huy hiệu quả của điểm nhìn toàn tri trong việc bóc trần bản chất giả tạo, tham lam, háo danh của ông Đặng Khải và thói sùng bái hình thức của đám đông. Qua đó thể hiện thái độ phê phán, khinh bỉ, không đồng tình gay gắt của tác giả.',
            keywords: ['châm biếm', 'sâu cay', 'bản chất giả tạo', 'thái độ phê phán'],
            passageAnchorIds: ['tr1-noi-mia-1', 'tr1-noi-mia-2'],
            examinerNote:
              'Lớp ý quyết định 0,5đ: phải gắn sát đối tượng bị vạch trần (ông Đặng Khải, bệnh hình thức) và thái độ phê phán của tác giả.',
          },
        ],
        commonMistakes: [
          'Hiểu các từ "thanh liêm mẫu mực", "tận tụy hiếm có" theo nghĩa khen ngợi thông thường.',
          'Gọi tên "nói mỉa" nhưng không trích dẫn cụm từ gốc hoặc chỉ nói chung chung "làm câu văn sinh động".',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-15'],
        prompt:
          'Nhận xét diễn biến tâm trạng của nhân vật ông Đặng Khải khi đứng trên bục nhận huy hiệu và thái độ của tác giả thể hiện qua đoạn trích.',
        formulaHint:
          'Áp dụng công thức 3 bước Dạng 15: Khái quát bằng 2–3 tính từ chính xác (0,25đ) → Chứng minh bằng trích dẫn ngắn nguyên văn (0,25đ) → Nêu thái độ tác giả và ý nghĩa tư tưởng (0,5đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Lớp 1 — Khái quát tâm trạng nhân vật bằng tính từ chuẩn',
            points: 0.25,
            answerText:
              'Tâm trạng ông Đặng Khải chuyển biến tinh vi từ tự mãn, hả hê, toan tính lạnh lùng sang chột dạ, bất an, lúng túng và lo sợ bị vạch trần.',
            keywords: ['tự mãn', 'toan tính', 'chột dạ', 'bất an'],
            passageAnchorIds: ['tr1-dn-ong-khai', 'tr1-tam-trang-khai'],
            examinerNote:
              'Phải nắm bắt được sự chuyển biến hai trạng thái (tự mãn → chột dạ, bất an) thay vì chỉ nêu một chiều.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Lớp 2 — Chứng minh bằng dẫn chứng nguyên văn',
            points: 0.25,
            answerText:
              'Điều đó thể hiện rõ qua các chi tiết: ban đầu "ngực ông như nở thêm mấy phân" cùng "một phép tính lạnh lùng", nhưng khi thấy Minh Thư thì "nụ cười chuẩn mực trên môi ông bỗng khựng lại chừng nửa giây, sống lưng khẽ lạnh đi một thoáng", cảm thấy chiếc huy hiệu "nặng trĩu như một mảnh chì" và vội né tránh ánh nhìn.',
            keywords: ['phép tính lạnh lùng', 'khựng lại', 'nặng trĩu như một mảnh chì'],
            passageAnchorIds: ['tr1-tam-trang-khai', 'tr1-huy-hieu-chi'],
            examinerNote:
              'Dạng 15 bắt buộc có chứng minh ngắn trích trong ngoặc kép; thiếu dẫn chứng sẽ bị trừ 0,25đ.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Lớp 3 — Thái độ tác giả & ý nghĩa tư tưởng',
            points: 0.5,
            answerText:
              'Qua đó, tác giả bộc lộ thái độ châm biếm sâu cay, phê phán quyết liệt thói giả dối và bệnh thành tích, đồng thời trân trọng sự tỉnh táo, liêm chính của những con người như Minh Thư. Đoạn trích khẳng định danh vọng xây trên dối trá sớm muộn cũng trở thành gánh nặng đè lên chính lương tâm kẻ giả tạo.',
            keywords: ['phê phán', 'thói giả dối', 'liêm chính', 'lương tâm'],
            passageAnchorIds: ['tr1-huy-hieu-chi', 'tr1-ho-so-do'],
            examinerNote:
              'Trả lời trọn vẹn cả 2 vế đề hỏi (tâm trạng nhân vật + thái độ tác giả) và nâng lên ý nghĩa tư tưởng.',
          },
        ],
        commonMistakes: [
          'Bỏ sót vế nhận xét thái độ của tác giả, chỉ phân tích tâm trạng ông Đặng Khải.',
          'Kể lại dài dòng nội dung Đoạn 3–4 thay vì khái quát tính từ và chọn lọc dẫn chứng đắt giá.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-18'],
        prompt:
          'Trong đoạn trích, ông Đặng Khải thầm nhủ: "Sự ghi nhận và danh hiệu của xã hội luôn là thước đo rõ ràng nhất cho giá trị cống hiến của một con người." Anh/Chị có đồng tình với quan điểm trên không? Vì sao? (Trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 4 bước Dạng 18 theo hướng Đồng tình một phần (vì nhận định chứa từ tuyệt đối "luôn là... rõ ràng nhất"): Chốt lập trường (0,25đ) → Lí giải mặt đúng (0,75đ) → Phản đề chỉ rõ giới hạn (0,5đ) → Liên hệ hành động bản thân (0,5đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Khẳng định lập trường (Đồng tình một phần)',
            points: 0.25,
            answerText:
              'Em đồng tình một phần với quan điểm: "Sự ghi nhận và danh hiệu của xã hội luôn là thước đo rõ ràng nhất cho giá trị cống hiến của một con người."',
            keywords: ['đồng tình một phần', 'thước đo', 'giá trị cống hiến'],
            passageAnchorIds: ['tr1-quan-diem'],
            examinerNote:
              'Xử lí sắc bén từ khóa tuyệt đối "luôn là... rõ ràng nhất" bằng lập trường "đồng tình một phần" ngay câu đầu tiên.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải chiều đúng của quan điểm',
            points: 0.75,
            answerText:
              'Ở khía cạnh tích cực, trong một môi trường công tâm và minh bạch, sự ghi nhận cùng danh hiệu chính đáng thực sự phản ánh những nỗ lực bền bỉ và đóng góp cụ thể của mỗi cá nhân. Thứ nhất, danh hiệu tạo nguồn động lực tinh thần to lớn giúp người lao động, người học tiếp tục phấn đấu. Thứ hai, việc tôn vinh đúng người, đúng việc còn góp phần xác lập chuẩn mực tốt đẹp và lan tỏa cảm hứng cống hiến trong cộng đồng.',
            keywords: ['minh bạch', 'động lực tinh thần', 'chuẩn mực tốt đẹp', 'lan tỏa'],
            passageAnchorIds: ['tr1-quan-diem'],
            examinerNote:
              'Đủ ít nhất 2 lí lẽ thuyết phục (giá trị với cá nhân và giá trị với cộng đồng) để ăn trọn 0,75đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Phản đề nhẹ / Chỉ rõ mặt hạn chế',
            points: 0.5,
            answerText:
              'Tuy nhiên, khẳng định danh hiệu "luôn là thước đo rõ ràng nhất" lại mang tính phiến diện. Thực tế xã hội vẫn tồn tại bệnh thành tích, thói đánh bóng hình ảnh và sự giả tạo như nhân vật ông Đặng Khải trong đoạn trích — người đeo huy hiệu "liêm chính" nhưng khuất tất tài chính. Ngược lại, có vô số con người âm thầm cống hiến cho đời mà không cần bằng khen hay ánh đèn sân khấu; thước đo bền vững nhất của giá trị con người phải là hiệu quả thực chất và sự trung thực với lương tri.',
            keywords: ['tuy nhiên', 'phiến diện', 'bệnh thành tích', 'thực chất', 'lương tri'],
            passageAnchorIds: ['tr1-noi-mia-1', 'tr1-ho-so-do'],
            examinerNote:
              'Phản biện sắc sảo, biết liên kết ngược với hình tượng ông Đặng Khải và đặt ra tiêu chuẩn giá trị bền vững.',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Liên hệ bản thân & hành động cụ thể',
            points: 0.5,
            answerText:
              'Từ đó, bản thân em — một học sinh lớp 12 trước ngưỡng cửa trưởng thành — tự nhắc mình trân trọng thành tích nhưng tuyệt đối không chạy theo điểm số ảo hay lời khen bề mặt. Em chọn rèn luyện thái độ học tập thực chất, trung thực trong kiểm tra thi cử và biết tự đánh giá năng lực của mình bằng kiến thức thật, việc làm tử tế hằng ngày.',
            keywords: ['học sinh lớp 12', 'học tập thực chất', 'trung thực', 'kiến thức thật'],
            passageAnchorIds: [],
            examinerNote:
              'Liên hệ sát lứa tuổi THPT với hành động cụ thể, không hô khẩu hiệu sáo rỗng.',
          },
        ],
        commonMistakes: [
          'Chọn "hoàn toàn đồng tình" mà không phản biện từ khóa tuyệt đối "luôn là... rõ ràng nhất" lẫn mâu thuẫn trong chính đoạn trích.',
          'Viết sơ sài 3–4 dòng, thiếu phần liên hệ hành động cụ thể của bản thân.',
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2: TRUYỆN NGẮN (TÂM LÍ ĐỜI SỐNG)
  // =========================================================================
  {
    id: 'de-truyen-02',
    group: 'truyen',
    format: 'prose',
    subGenre: 'Truyện ngắn (tâm lí đời sống)',
    title: 'Quầy sửa đồng hồ cuối dốc',
    sourceNote:
      'Truyện ngắn biên soạn mới ngoài SGK theo phong vị văn xuôi tâm lí đời sống hiện đại, phục vụ luyện thi Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM.',
    wordCount: 535,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Cuối con dốc lát đá cũ ở phố Nam, dưới tán bàng già đã nhuốm sắc lá đỏ, có một tủ kính sửa đồng hồ nhỏ chỉ rộng chừng hai sải tay. Chiều cuối thu năm ấy mưa rả rích từ quá trưa, hơi lạnh thấm qua những khe cửa gỗ bạc màu. Khi thành phố ngoài đại lộ bắt đầu lên đèn và dòng xe nối đuôi nhau hối hả, ông Hòa vẫn cúi đầu bên chiếc bàn thấp, giữ nguyên thói quen hơn bốn mươi năm của một người thợ già không nỡ rời những bánh răng bé xíu.',
        highlights: [
          {
            anchorId: 'tr2-khong-gian',
            phrase:
              'Cuối con dốc lát đá cũ ở phố Nam, dưới tán bàng già đã nhuốm sắc lá đỏ, có một tủ kính sửa đồng hồ nhỏ chỉ rộng chừng hai sải tay',
          },
          {
            anchorId: 'tr2-thoi-gian',
            phrase: 'Chiều cuối thu năm ấy mưa rả rích từ quá trưa',
          },
          {
            anchorId: 'tr2-nv-ong-hoa',
            phrase: 'ông Hòa vẫn cúi đầu bên chiếc bàn thấp',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'An — cậu con trai út mới đi làm ở trung tâm thành phố được hai năm — bước vào quầy, gấp vội chiếc ô ướt sũng rồi ngồi xuống chiếc ghế đẩu cạnh cha. Cậu nhìn quanh tủ kính chật chội, khẽ thở dài bảo cha nên nghỉ ngơi, thời buổi này mấy ai còn mang đồng hồ cơ đi lau dầu hay thay dây cót nữa. Ông Hòa không vội đáp. Dưới ánh đèn bàn chụp sắt tỏa quầng sáng ấm, đôi bàn tay gân guốc đầy vết chai sạm của ông khẽ nắn chỉnh chiếc kính lúp áp sát khóe mắt.',
        highlights: [
          {
            anchorId: 'tr2-nv-an',
            phrase:
              'An — cậu con trai út mới đi làm ở trung tâm thành phố được hai năm',
          },
          {
            anchorId: 'tr2-ct-tay-1',
            phrase:
              'đôi bàn tay gân guốc đầy vết chai sạm của ông khẽ nắn chỉnh chiếc kính lúp áp sát khóe mắt',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Những đầu ngón tay khô ráp ấy tưởng chừng vụng về nhưng khi cầm chiếc nhíp nhỏ lại dịu dàng và chuẩn xác lạ thường, cẩn thận gắp từng con ốc bé hơn hạt vừng đặt lên tấm vải nhung xanh. Mỗi lần chấm giọt dầu trong veo vào trục bánh răng, ông nín thở, chậm rãi xoay nhẹ núm vặn rồi áp mặt đồng hồ lên tai lắng nghe thật lâu. Tiếng kim giây tích tắc dưới ngọn đèn vàng như nhịp thở bền bỉ của thời gian, kiên nhẫn khâu lại từng mảnh ký ức đang dần rách sờn giữa dòng phố hối hả.',
        highlights: [
          {
            anchorId: 'tr2-ct-tay-2',
            phrase:
              'cầm chiếc nhíp nhỏ lại dịu dàng và chuẩn xác lạ thường, cẩn thận gắp từng con ốc bé hơn hạt vừng đặt lên tấm vải nhung xanh',
          },
          {
            anchorId: 'tr2-ct-tay-3',
            phrase:
              'chấm giọt dầu trong veo vào trục bánh răng, ông nín thở, chậm rãi xoay nhẹ núm vặn rồi áp mặt đồng hồ lên tai lắng nghe thật lâu',
          },
          {
            anchorId: 'tr2-bptt',
            phrase:
              'Tiếng kim giây tích tắc dưới ngọn đèn vàng như nhịp thở bền bỉ của thời gian, kiên nhẫn khâu lại từng mảnh ký ức đang dần rách sờn giữa dòng phố hối hả',
          },
        ],
      },
      {
        id: 'p4',
        label: 'Đoạn 4',
        text: 'An ngồi im nhìn cha, lòng bất chợt chùng xuống. Cậu nhớ lại những tháng ngày mình chạy đua theo hạn chót công việc, ăn vội bữa tối trước màn hình máy tính và có khi cả tháng trời chỉ kịp gọi về nhà đôi ba câu hỏi thăm chóng vánh. Cậu từng nghĩ quầy sửa đồng hồ bé nhỏ này là thứ đã lỗi thời, quên mất rằng chính từ những tiếng tích tắc nhẫn nại nơi góc dốc này, cha đã nuôi cậu lớn khôn và giữ cho căn nhà luôn ấm hơi người.',
        highlights: [
          {
            anchorId: 'tr2-an-thuc-tinh',
            phrase:
              'An ngồi im nhìn cha, lòng bất chợt chùng xuống',
          },
        ],
      },
      {
        id: 'p5',
        label: 'Đoạn 5',
        text: 'Trước lúc An đứng dậy ra về, ông Hòa lặng lẽ kéo ngăn tủ gỗ dưới cùng, lấy ra một chiếc đồng hồ cơ mặt ố vàng dây da cũ đã được lau dầu sáng bóng đặt vào lòng bàn tay con trai. Đó là chiếc đồng hồ ông từng đeo suốt ba mươi năm, nay kim giây đang chạy đều đặn, trong trẻo. Ông khẽ vỗ lên mu bàn tay An, giọng trầm ấm mà thấm thía: "Đồng hồ chạy chậm còn chỉnh lại được, chứ người sống vội quá dễ bỏ quên chính mình và người thương, con ạ." An nắm chặt chiếc đồng hồ còn ấm hơi tay cha, bước ra khỏi màn mưa mà nghe trong ngực mình có một nhịp đập thật êm, thật vững.',
        highlights: [
          {
            anchorId: 'tr2-ct-dong-ho',
            phrase:
              'ông Hòa lặng lẽ kéo ngăn tủ gỗ dưới cùng, lấy ra một chiếc đồng hồ cơ mặt ố vàng dây da cũ đã được lau dầu sáng bóng đặt vào lòng bàn tay con trai',
          },
          {
            anchorId: 'tr2-loi-dan',
            phrase:
              'Đồng hồ chạy chậm còn chỉnh lại được, chứ người sống vội quá dễ bỏ quên chính mình và người thương, con ạ.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-03'],
        prompt:
          'Xác định bối cảnh (không gian, thời gian) và nhân vật chính trong đoạn trích trên.',
        formulaHint:
          'Áp dụng Dạng 3: Tách thành 3 gạch đầu dòng ngắn gọn, bám sát thông tin trong văn bản — Không gian, Thời gian, Nhân vật chính.',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Xác định bối cảnh không gian và thời gian',
            points: 0.25,
            answerText:
              'Không gian: tủ kính sửa đồng hồ nhỏ nép dưới tán bàng già cuối con dốc lát đá cũ ở phố Nam. Thời gian: một buổi chiều cuối thu mưa rả rích, khi thành phố ngoài đại lộ bắt đầu lên đèn.',
            keywords: ['tủ kính sửa đồng hồ', 'cuối con dốc', 'chiều cuối thu', 'mưa rả rích'],
            passageAnchorIds: ['tr2-khong-gian', 'tr2-thoi-gian'],
            examinerNote:
              'Nêu đủ cả không gian cụ thể lẫn thời gian (chiều cuối thu mưa rả rích) mới đạt trọn 0,25đ.',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Xác định nhân vật chính',
            points: 0.25,
            answerText:
              'Nhân vật chính: ông Hòa (người thợ sửa đồng hồ già) và An (cậu con trai út mới đi làm ở trung tâm thành phố).',
            keywords: ['ông Hòa', 'An'],
            passageAnchorIds: ['tr2-nv-ong-hoa', 'tr2-nv-an'],
            examinerNote:
              'Nêu đủ tên cả hai cha con (ông Hòa và An) vì mạch tâm lí truyện xoay quanh sự đối thoại và thấu hiểu giữa cả hai.',
          },
        ],
        commonMistakes: [
          'Chỉ ghi chung chung "không gian ở thành phố" mà không chép rõ "tủ kính sửa đồng hồ nhỏ cuối con dốc".',
          'Bỏ sót nhân vật người con (An) hoặc bỏ sót mốc thời gian "chiều cuối thu".',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-04'],
        prompt:
          'Chỉ ra đầy đủ các chi tiết miêu tả đôi bàn tay và thao tác của ông Hòa khi sửa đồng hồ trong Đoạn 2 và Đoạn 3.',
        formulaHint:
          'Áp dụng Dạng 4: Quét kỹ Đoạn 2 và Đoạn 3, trích đầy đủ nguyên văn tất cả các chi tiết trong dấu ngoặc kép "...", tuyệt đối không tự ý lược bỏ.',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Chi tiết ở Đoạn 2',
            points: 0.25,
            answerText:
              'Đoạn 2: "đôi bàn tay gân guốc đầy vết chai sạm của ông khẽ nắn chỉnh chiếc kính lúp áp sát khóe mắt".',
            keywords: ['bàn tay gân guốc', 'vết chai sạm', 'kính lúp'],
            passageAnchorIds: ['tr2-ct-tay-1'],
            examinerNote:
              'Trích chuẩn cụm từ nguyên văn ở Đoạn 2, giữ đúng từ khóa "gân guốc", "chai sạm", "kính lúp".',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Các chi tiết thao tác ở Đoạn 3',
            points: 0.25,
            answerText:
              'Đoạn 3: (1) "cầm chiếc nhíp nhỏ lại dịu dàng và chuẩn xác lạ thường, cẩn thận gắp từng con ốc bé hơn hạt vừng đặt lên tấm vải nhung xanh"; (2) "chấm giọt dầu trong veo vào trục bánh răng, ông nín thở, chậm rãi xoay nhẹ núm vặn rồi áp mặt đồng hồ lên tai lắng nghe thật lâu".',
            keywords: ['chiếc nhíp nhỏ', 'ốc bé hơn hạt vừng', 'chấm giọt dầu', 'áp mặt đồng hồ lên tai'],
            passageAnchorIds: ['tr2-ct-tay-2', 'tr2-ct-tay-3'],
            examinerNote:
              'Phải liệt kê đủ cả hai chuỗi thao tác ở Đoạn 3; nếu bỏ sót 1 chi tiết sẽ bị trừ 0,25đ.',
          },
        ],
        commonMistakes: [
          'Tóm tắt mơ hồ kiểu "ông Hòa sửa đồng hồ rất cẩn thận" mà không trích dẫn nguyên văn chi tiết.',
          'Chỉ trích chi tiết ở Đoạn 3 mà quên chi tiết đôi bàn tay gân guốc ở Đoạn 2.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-11'],
        prompt:
          'Chỉ ra và phân tích tác dụng của biện pháp tu từ được sử dụng trong câu văn: "Tiếng kim giây tích tắc dưới ngọn đèn vàng như nhịp thở bền bỉ của thời gian, kiên nhẫn khâu lại từng mảnh ký ức đang dần rách sờn giữa dòng phố hối hả."',
        formulaHint:
          'Áp dụng công thức 3 lớp ý bất bại Dạng 11: Lớp 1 Chỉ ra BPTT + trích dẫn (0,25đ) → Lớp 2 Tác dụng nghệ thuật (0,25đ) → Lớp 3 Tác dụng nội dung + thái độ tác giả (0,5đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra BPTT & dẫn chứng nguyên văn',
            points: 0.25,
            answerText:
              'Biện pháp tu từ so sánh ("Tiếng kim giây tích tắc dưới ngọn đèn vàng như nhịp thở bền bỉ của thời gian") kết hợp nhân hóa ("kiên nhẫn khâu lại từng mảnh ký ức đang dần rách sờn").',
            keywords: ['so sánh', 'nhân hóa', 'như nhịp thở bền bỉ của thời gian', 'kiên nhẫn khâu lại'],
            passageAnchorIds: ['tr2-bptt'],
            examinerNote:
              'Gọi trúng tên biện pháp so sánh (có thêm nhân hóa càng chặt chẽ) kèm trích dẫn nguyên văn đạt ngay 0,25đ.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Tác dụng về mặt nghệ thuật',
            points: 0.25,
            answerText:
              'Giúp câu văn trở nên sinh động, gợi hình, gợi cảm và giàu sức liên tưởng; biến âm thanh cơ học nhỏ bé trở nên có hồn, ấm áp và giàu chiều sâu cảm xúc.',
            keywords: ['sinh động', 'gợi hình', 'gợi cảm', 'có hồn'],
            passageAnchorIds: ['tr2-bptt'],
            examinerNote:
              'Đúng công thức tác dụng nghệ thuật của nhóm BPTT tạo hình (so sánh, nhân hóa).',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Tác dụng về mặt nội dung & thái độ tác giả',
            points: 0.5,
            answerText:
              'Làm nổi bật sức sống bền bỉ của công việc thủ công truyền thống và giá trị nâng đỡ, hàn gắn ký ức gia đình trước nhịp sống đô thị vội vã; qua đó thể hiện thái độ trân trọng, nâng niu và trìu mến của tác giả đối với người thợ già cùng những giá trị bền vững theo năm tháng.',
            keywords: ['bền bỉ', 'ký ức gia đình', 'nhịp sống đô thị vội vã', 'trân trọng'],
            passageAnchorIds: ['tr2-bptt', 'tr2-an-thuc-tinh'],
            examinerNote:
              'Phải gắn cụ thể với nghề sửa đồng hồ của ông Hòa, ký ức gia đình và thái độ trân trọng của tác giả để đạt trọn 0,5đ.',
          },
        ],
        commonMistakes: [
          'Chỉ gọi tên biện pháp tu từ mà không chép cụm từ minh họa → mất ngay 0,25đ lớp 1.',
          'Viết chung chung "làm câu văn hay hơn" mà không gắn với ký ức gia đình và thái độ tác giả → mất 0,5đ lớp 3.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-12'],
        prompt:
          'Phân tích vai trò, ý nghĩa của chi tiết ông Hòa lấy chiếc đồng hồ cơ mặt ố vàng đặt vào lòng bàn tay An ở Đoạn 5.',
        formulaHint:
          'Áp dụng công thức 3 lớp ý Dạng 12: (1) Nghệ thuật tự sự (0,25đ) → (2) Khắc họa nhân vật & phản ánh hiện thực (0,5đ) → (3) Gửi gắm tư tưởng tác giả (0,25đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Lớp 1 — Về nghệ thuật tự sự',
            points: 0.25,
            answerText:
              'Là chi tiết nghệ thuật đắt giá tạo cao trào lắng đọng ở cuối truyện, giúp mạch truyện khép mở giàu dư âm và tạo bước chuyển tâm lí tự nhiên, hóa giải khoảng cách thế hệ giữa hai cha con.',
            keywords: ['chi tiết nghệ thuật đắt giá', 'dư âm', 'bước chuyển tâm lí'],
            passageAnchorIds: ['tr2-ct-dong-ho'],
            examinerNote:
              'Nêu đúng vai trò kết cấu/tự sự của chi tiết cuối truyện (tạo điểm nhấn lắng đọng, chuyển biến tâm lí).',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Lớp 2 — Về nhân vật và hiện thực đời sống',
            points: 0.5,
            answerText:
              'Khắc họa vẻ đẹp nhân hậu, trầm tĩnh và tình yêu thương con sâu sắc, thầm lặng của ông Hòa — trao lại cho con cả kỉ vật ba mươi năm lao động như một điểm tựa tinh thần; đồng thời đánh thức sự thấu hiểu, xúc động và chín chắn trong tâm hồn An. Qua đó phản ánh chân thực sự đối lập giữa nhịp sống hiện đại vội vàng với những giá trị bền lâu cần được gìn giữ.',
            keywords: ['tình yêu thương con', 'điểm tựa tinh thần', 'thấu hiểu', 'nhịp sống hiện đại'],
            passageAnchorIds: ['tr2-ct-dong-ho', 'tr2-loi-dan'],
            examinerNote:
              'Phân tích được cả hai phía nhân vật (ông Hòa và An) cùng bức tranh đời sống hiện đại để ăn trọn 0,5đ.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Lớp 3 — Về tư tưởng, thông điệp tác giả',
            points: 0.25,
            answerText:
              'Gửi gắm thái độ trân trọng tình phụ tử thiêng liêng, tôn vinh vẻ đẹp của lao động tận tụy và lời nhắn nhủ sâu sắc: giữa vòng quay hối hả, con người cần biết sống chậm lại để không đánh mất chính mình và người thân.',
            keywords: ['tình phụ tử', 'lao động tận tụy', 'sống chậm lại'],
            passageAnchorIds: ['tr2-loi-dan'],
            examinerNote:
              'Chốt gọn tư tưởng nhân văn của tác giả gắn trực tiếp với lời dặn của ông Hòa.',
          },
        ],
        commonMistakes: [
          'Chỉ kể lại sự việc ông Hòa tặng đồng hồ mà không tách 3 lớp ý (nghệ thuật – nhân vật/hiện thực – tư tưởng).',
          'Quên lớp vai trò nghệ thuật tự sự nên chỉ đạt tối đa 0,75/1,0đ.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-19'],
        prompt:
          'Từ đoạn trích trên, hãy rút ra một thông điệp có ý nghĩa nhất đối với bản thân anh/chị và lí giải vì sao (trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 4 bước Dạng 19: Chọn duy nhất 1 thông điệp sắc nét (0,25đ) → Lí giải 2 chiều thuận–nghịch (1,0đ) → Gắn bối cảnh người trẻ hiện đại (0,25đ) → Nêu 2 hành động cụ thể của bản thân (0,5đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét',
            points: 0.25,
            answerText:
              'Thông điệp có ý nghĩa nhất đối với em rút ra từ đoạn trích là: Hãy biết sống chậm lại để lắng nghe, trân trọng những giá trị bền bỉ và tình yêu thương thầm lặng của gia đình.',
            keywords: ['thông điệp có ý nghĩa nhất', 'sống chậm lại', 'tình yêu thương', 'gia đình'],
            passageAnchorIds: ['tr2-loi-dan'],
            examinerNote:
              'Chỉ chốt duy nhất 1 thông điệp sắc nét, rõ ràng thành câu khuyên nhủ — không liệt kê dàn trải 3–4 bài học.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải tầm quan trọng theo 2 chiều (thuận – nghịch)',
            points: 1.0,
            answerText:
              'Thông điệp ấy vô cùng thiết yếu với mỗi người. Về chiều thuận, khi biết dừng lại một nhịp để quan sát và lắng nghe như cách An lặng lẽ nhìn đôi bàn tay cha, ta sẽ nhận ra điểm tựa tinh thần quý giá nhất đời mình, nuôi dưỡng lòng biết ơn và có thêm nội lực vững vàng để đi đường dài. Ngược lại, nếu chỉ mải miết chạy theo tốc độ, áp lực thành tích và sự hào nhoáng bên ngoài, con người rất dễ rơi vào trạng thái kiệt sức, thờ ơ với người thân và chỉ kịp tiếc nuối khi những điều thân thương không còn nữa.',
            keywords: ['chiều thuận', 'điểm tựa tinh thần', 'lòng biết ơn', 'ngược lại', 'tiếc nuối'],
            passageAnchorIds: ['tr2-an-thuc-tinh', 'tr2-loi-dan'],
            examinerNote:
              'Lí giải chặt chẽ cả hai chiều thuận (lợi ích khi thực hiện) và nghịch (hệ quả nếu bỏ quên) để đạt trọn 1,0đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Gắn với bối cảnh người trẻ thời hiện đại',
            points: 0.25,
            answerText:
              'Trong bối cảnh thế hệ trẻ ngày nay bị cuốn vào nhịp sống số gấp gáp, mạng xã hội và áp lực đồng trang lứa từng giờ, lời nhắc của người thợ già càng trở nên thấm thía như một khoảng lặng cần thiết để giữ thăng bằng.',
            keywords: ['thế hệ trẻ', 'nhịp sống số', 'mạng xã hội', 'áp lực đồng trang lứa'],
            passageAnchorIds: [],
            examinerNote:
              'Đặt thông điệp đúng nhịp thời đại (mạng xã hội, nhịp sống số, áp lực đồng trang lứa).',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Nêu 2 hành động cụ thể của bản thân',
            points: 0.5,
            answerText:
              'Từ nhận thức ấy, bản thân em sẽ thực hiện hai việc làm cụ thể: thứ nhất, mỗi tối cất điện thoại ít nhất ba mươi phút để ăn cơm và trò chuyện trọn vẹn cùng cha mẹ; thứ hai, rèn sự kiên nhẫn, chăm chút từng bài học nhỏ hằng ngày thay vì học đối phó vội vàng.',
            keywords: ['hai việc làm cụ thể', 'trò chuyện', 'cha mẹ', 'kiên nhẫn'],
            passageAnchorIds: [],
            examinerNote:
              'Nêu rõ đủ 2 hành động thiết thực, có thể thực hiện ngay trong đời sống học sinh lớp 12.',
          },
        ],
        commonMistakes: [
          'Liệt kê cùng lúc 3–4 thông điệp khiến bài viết loãng ý, thiếu chiều sâu.',
          'Chỉ lí giải một chiều (mặt tốt) mà quên phân tích chiều nghịch (hậu quả nếu sống quá vội) và quên nêu 2 hành động cụ thể.',
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3: TRUYỆN TRUYỀN KÌ (CÓ YẾU TỐ KÌ ẢO)
  // =========================================================================
  {
    id: 'de-truyen-03',
    group: 'truyen',
    format: 'prose',
    subGenre: 'Truyện truyền kì (có yếu tố kì ảo)',
    title: 'Chiếc đèn lồng hoa sen bên bến Nguyệt Giang',
    sourceNote:
      'Truyện truyền kì biên soạn mới ngoài SGK theo phong vị văn xuôi trung đại Việt Nam, phục vụ luyện thi Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM.',
    wordCount: 535,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Vào khoảng cuối triều Trần, tại vùng hạ lưu sông Nguyệt Giang có một khúc nước xoáy sâu thẳm, mỗi khi sương thu giăng kín thì thuyền bè qua lại rất dễ lạc hướng. Đêm rằm tháng Bảy năm ấy, Hàn sinh — một nho sĩ nghèo nổi tiếng khẳng khái và trọng nghĩa ở đất Đông Triều — trên đường vào kinh ứng thí lỡ độ đò, đành dừng chân nơi quán vắng ven bến. Trăng thu bị mây che mờ, gió sông thổi từng cơn buốt lạnh, không một người lái đò nào dám nhổ sào qua khúc nước dữ.',
        highlights: [
          {
            anchorId: 'tr3-thoi-gian-khong-gian',
            phrase:
              'Vào khoảng cuối triều Trần, tại vùng hạ lưu sông Nguyệt Giang có một khúc nước xoáy sâu thẳm',
          },
          {
            anchorId: 'tr3-dem-ram',
            phrase: 'Đêm rằm tháng Bảy năm ấy, Hàn sinh — một nho sĩ nghèo nổi tiếng khẳng khái và trọng nghĩa ở đất Đông Triều',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'Đương lúc Hàn sinh đứng lặng bên bờ suy tính, giữa làn sương mù đặc quánh bỗng nổi lên một chiếc đèn lồng kết bằng cánh sen trắng tự phát sáng không cần dầu bấc. Quầng sáng dịu dàng tỏa ra như ánh ngọc, xé tan màn sương dày trước mũi thuyền. Theo sau ánh đèn là bóng người thiếu phụ áo trắng bước đi nhẹ tênh trên mặt nước mà gấu váy không hề thấm ướt. Nàng khẽ vái chào Hàn sinh, giọng thanh trong như tiếng khánh ngọc, ngỏ ý đưa chàng sang bờ bên kia cho kịp kỳ thi kẻo phụ mười năm đèn sách.',
        highlights: [
          {
            anchorId: 'tr3-ka-1',
            phrase:
              'giữa làn sương mù đặc quánh bỗng nổi lên một chiếc đèn lồng kết bằng cánh sen trắng tự phát sáng không cần dầu bấc',
          },
          {
            anchorId: 'tr3-ka-2',
            phrase:
              'bóng người thiếu phụ áo trắng bước đi nhẹ tênh trên mặt nước mà gấu váy không hề thấm ướt',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Hàn sinh vốn người ngay thẳng, dù nhận ra khác thường vẫn điềm tĩnh giữ lễ, không chút hoảng sợ. Trên đường vượt sông, chàng ân cần hỏi duyên cớ thì nàng mới nhỏ nhẹ kể mình là Liên Nương. Mười năm trước, trong trận đại hồng thủy nhấn chìm xóm chài, nàng liều mình đẩy chiếc thúng chở hai đứa trẻ mồ côi vào bờ an toàn rồi kiệt sức chìm xuống dòng xoáy, lại bị kẻ xấu vu oan bỏ trốn nợ nần nên không ai lập mộ tử tế. Thương người qua bến thường gặp nạn đêm sương, hồn nàng vẫn nán lại chốn cũ, đêm đêm thắp đèn hoa sen soi luồng nước bình an.',
        highlights: [
          {
            anchorId: 'tr3-lien-nuong',
            phrase:
              'Thương người qua bến thường gặp nạn đêm sương, hồn nàng vẫn nán lại chốn cũ, đêm đêm thắp đèn hoa sen soi luồng nước bình an',
          },
        ],
      },
      {
        id: 'p4',
        label: 'Đoạn 4',
        text: 'Nghe xong câu chuyện, Hàn sinh rưng rưng xúc động, chắp tay hứa nếu sau này đỗ đạt tất sẽ về rửa sạch nỗi oan khuất và dựng miếu ghi công tiết nghĩa cho nàng. Người thiếu phụ mỉm cười thanh thản, bảo rằng lòng nhân nếu đã trong sáng như hoa sen thì dù không bia đá cũng chẳng bao giờ tắt lụi. Nói đoạn, khi tiếng chuông chùa xa vừa điểm canh tư, con thuyền gỗ mục bỗng hóa thành một đóa sen lớn rẽ sóng đưa Hàn sinh cập bờ an toàn, còn bóng nàng nhẹ nhàng tan vào làn sương trắng.',
        highlights: [
          {
            anchorId: 'tr3-triet-li-sen',
            phrase:
              'lòng nhân nếu đã trong sáng như hoa sen thì dù không bia đá cũng chẳng bao giờ tắt lụi',
          },
          {
            anchorId: 'tr3-ka-3',
            phrase:
              'khi tiếng chuông chùa xa vừa điểm canh tư, con thuyền gỗ mục bỗng hóa thành một đóa sen lớn rẽ sóng đưa Hàn sinh cập bờ an toàn',
          },
        ],
      },
      {
        id: 'p5',
        label: 'Đoạn 5',
        text: 'Hàn sinh đứng lặng trên bến, lòng ngổn ngang niềm cảm phục trước tấm lòng vị tha vượt qua cả lằn ranh sinh tử. Đến sáng hôm sau, trước tấm bia đá phủ rêu bên miếu cổ chỉ còn lại một cánh sen tươi đọng sương và mùi hương trầm thoang thoảng giữa trời thu. Về sau Hàn sinh đỗ tiến sĩ, chàng quay lại Nguyệt Giang lập đàn giải oan cho Liên Nương; người dân quanh vùng từ đó truyền tụng mãi câu chuyện chiếc đèn lồng hoa sen như biểu tượng của ánh sáng thiện lương không bao giờ khuất lấp.',
        highlights: [
          {
            anchorId: 'tr3-ka-4',
            phrase:
              'trước tấm bia đá phủ rêu bên miếu cổ chỉ còn lại một cánh sen tươi đọng sương và mùi hương trầm thoang thoảng giữa trời thu',
          },
          {
            anchorId: 'tr3-nhan-van',
            phrase:
              'chiếc đèn lồng hoa sen như biểu tượng của ánh sáng thiện lương không bao giờ khuất lấp',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-01', 'dang-03'],
        prompt:
          'Xác định ngôi kể và bối cảnh (không gian, thời gian) của đoạn trích trên.',
        formulaHint:
          'Áp dụng kết hợp Dạng 1 & Dạng 3: Trả lời ngắn gọn 3 gạch đầu dòng — Ngôi kể, Không gian, Thời gian đúng nguyên dữ liệu trong Đoạn 1.',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Xác định ngôi kể',
            points: 0.25,
            answerText:
              'Ngôi kể: ngôi thứ ba (người kể chuyện toàn tri giấu mình, gọi nhân vật bằng tên riêng "Hàn sinh", "Liên Nương").',
            keywords: ['ngôi thứ ba', 'toàn tri'],
            passageAnchorIds: ['tr3-dem-ram'],
            examinerNote:
              'Nêu chính xác "ngôi thứ ba" kèm người kể toàn tri giấu mình đạt 0,25đ.',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Xác định bối cảnh không gian và thời gian',
            points: 0.25,
            answerText:
              'Không gian: vùng hạ lưu sông Nguyệt Giang có khúc nước xoáy sâu thẳm, quán vắng ven bến và mặt sông phủ sương. Thời gian: khoảng cuối triều Trần, cụ thể vào đêm rằm tháng Bảy (mùa thu).',
            keywords: ['sông Nguyệt Giang', 'cuối triều Trần', 'đêm rằm tháng Bảy'],
            passageAnchorIds: ['tr3-thoi-gian-khong-gian', 'tr3-dem-ram'],
            examinerNote:
              'Ghi đủ cả không gian (bến sông Nguyệt Giang) và thời gian (cuối triều Trần, đêm rằm tháng Bảy).',
          },
        ],
        commonMistakes: [
          'Chỉ nêu "mùa thu" mà quên thời đại lịch sử "cuối triều Trần" và thời điểm đặc trưng "đêm rằm tháng Bảy".',
          'Bỏ sót một trong hai vế câu hỏi (ngôi kể hoặc bối cảnh).',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-04'],
        prompt:
          'Chỉ ra đầy đủ các chi tiết kì ảo xuất hiện trong đoạn trích trên (trích nguyên văn).',
        formulaHint:
          'Áp dụng Dạng 4: Rà soát từ Đoạn 2 đến Đoạn 5, trích đủ cả 4 chi tiết kì ảo nguyên văn trong ngoặc kép "...", không được sót chi tiết cuối.',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Các chi tiết kì ảo ở Đoạn 2',
            points: 0.25,
            answerText:
              'Các chi tiết kì ảo ở Đoạn 2: (1) "giữa làn sương mù đặc quánh bỗng nổi lên một chiếc đèn lồng kết bằng cánh sen trắng tự phát sáng không cần dầu bấc"; (2) "bóng người thiếu phụ áo trắng bước đi nhẹ tênh trên mặt nước mà gấu váy không hề thấm ướt".',
            keywords: ['đèn lồng kết bằng cánh sen trắng tự phát sáng', 'bước đi nhẹ tênh trên mặt nước'],
            passageAnchorIds: ['tr3-ka-1', 'tr3-ka-2'],
            examinerNote:
              'Trích đầy đủ cả 2 chi tiết siêu nhiên đầu tiên (đèn tự phát sáng + đi trên mặt nước không ướt váy).',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Các chi tiết kì ảo ở Đoạn 4 và Đoạn 5',
            points: 0.25,
            answerText:
              'Các chi tiết kì ảo ở Đoạn 4–5: (3) "khi tiếng chuông chùa xa vừa điểm canh tư, con thuyền gỗ mục bỗng hóa thành một đóa sen lớn rẽ sóng đưa Hàn sinh cập bờ an toàn" (và bóng nàng tan vào làn sương trắng); (4) "trước tấm bia đá phủ rêu bên miếu cổ chỉ còn lại một cánh sen tươi đọng sương và mùi hương trầm thoang thoảng giữa trời thu".',
            keywords: ['con thuyền gỗ mục bỗng hóa thành một đóa sen lớn', 'cánh sen tươi đọng sương'],
            passageAnchorIds: ['tr3-ka-3', 'tr3-ka-4'],
            examinerNote:
              'Phải quét trọn văn bản tới Đoạn 5; bỏ sót chi tiết hóa sen hoặc cánh sen trước miếu cổ sẽ mất 0,25đ.',
          },
        ],
        commonMistakes: [
          'Chỉ nêu 1–2 chi tiết đầu ở Đoạn 2 mà quên kiểm tra Đoạn 4 và Đoạn 5.',
          'Tóm tắt bằng lời của mình thay vì trích nguyên văn làm mất từ khóa gốc.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-12'],
        prompt:
          'Phân tích vai trò của các yếu tố kì ảo trong đoạn trích trên.',
        formulaHint:
          'Áp dụng công thức 3 lớp ý Dạng 12 dành cho truyện truyền kì: (1) Nghệ thuật tự sự & màu sắc truyền kì (0,25đ) → (2) Khắc họa nhân vật & phản ánh hiện thực (0,5đ) → (3) Tư tưởng, ước mơ nhân văn của tác giả (0,25đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Về nghệ thuật tự sự & đặc trưng truyền kì',
            points: 0.25,
            answerText:
              'Tạo nên không khí huyền ảo, linh thiêng, kì bí đặc trưng của thể loại truyện truyền kì; tăng sức hấp dẫn, lôi cuốn cho cốt truyện và kết nối tự nhiên giữa cõi âm và cõi dương.',
            keywords: ['không khí huyền ảo', 'truyện truyền kì', 'hấp dẫn', 'cõi âm và cõi dương'],
            passageAnchorIds: ['tr3-ka-1', 'tr3-ka-3'],
            examinerNote:
              'Nêu đúng đặc trưng thẩm mĩ của truyện truyền kì (không khí huyền ảo, kì bí, kết nối âm – dương).',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Về nhân vật và hiện thực xã hội',
            points: 0.5,
            answerText:
              'Khắc họa nổi bật vẻ đẹp tâm hồn trong sáng, tấm lòng nhân hậu, vị tha vượt lên oan khuất của nàng Liên Nương cũng như khí tiết khẳng khái, trọng nghĩa của Hàn sinh; đồng thời gián tiếp phản ánh hiện thực xã hội xưa còn nhiều thiên tai, bất công và nỗi oan trái khiến người lương thiện chịu thiệt thòi.',
            keywords: ['nhân hậu', 'vị tha', 'khẳng khái', 'bất công', 'oan trái'],
            passageAnchorIds: ['tr3-lien-nuong', 'tr3-ka-2'],
            examinerNote:
              'Làm rõ đồng thời phẩm chất hai nhân vật (Liên Nương, Hàn sinh) và bức tranh hiện thực xã hội phía sau màn sương kì ảo.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Về tư tưởng, ước mơ nhân văn của tác giả',
            points: 0.25,
            answerText:
              'Gửi gắm thái độ trân trọng, ngợi ca cái thiện và khát vọng công lí, niềm tin nhân văn "ở hiền gặp lành" của tác giả: sự tử tế và tiết nghĩa dù bị vùi dập vẫn luôn tỏa sáng, được đời sau ghi nhớ.',
            keywords: ['ngợi ca cái thiện', 'khát vọng công lí', 'ở hiền gặp lành', 'nhân văn'],
            passageAnchorIds: ['tr3-triet-li-sen', 'tr3-nhan-van'],
            examinerNote:
              'Chốt gọn ước mơ công lí và niềm tin nhân văn — linh hồn của mọi câu hỏi về yếu tố kì ảo.',
          },
        ],
        commonMistakes: [
          'Chỉ ghi "tạo sự hấp dẫn, kì bí cho câu chuyện" mà quên lớp khắc họa nhân vật và tư tưởng nhân văn → chỉ được 0,25/1,0đ.',
          'Chỉ kể lại các chi tiết kì ảo (trùng với Câu 2) thay vì phân tích vai trò nghệ thuật – nội dung.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-14'],
        prompt:
          'Giải thích ý nghĩa hình ảnh "chiếc đèn lồng hoa sen" trong đoạn trích và chỉ ra tư tưởng nhân văn mà tác giả gửi gắm.',
        formulaHint:
          'Áp dụng công thức 3 bước Dạng 14: Nghĩa đen / bề mặt (0,25đ) → Nghĩa bóng / biểu tượng (0,5đ) → Khái quát giá trị & tư tưởng nhân văn (0,25đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Bước 1 — Nghĩa đen (bề mặt)',
            points: 0.25,
            answerText:
              'Về nghĩa đen: "Chiếc đèn lồng hoa sen" là ngọn đèn kì ảo kết bằng cánh sen trắng tự phát sáng không cần dầu bấc, soi tỏ luồng nước xoáy giữa đêm sương dày để dẫn lối cho thuyền Hàn sinh cập bờ Nguyệt Giang an toàn.',
            keywords: ['nghĩa đen', 'cánh sen trắng tự phát sáng', 'dẫn lối'],
            passageAnchorIds: ['tr3-ka-1', 'tr3-lien-nuong'],
            examinerNote:
              'Luôn giải thích lớp nghĩa bề mặt cụ thể trong truyện trước khi suy ra nghĩa biểu tượng.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Bước 2 — Nghĩa bóng (hàm ý biểu tượng)',
            points: 0.5,
            answerText:
              'Về nghĩa bóng: Hoa sen là biểu tượng của phẩm hạnh thanh cao, trong sạch không vẩn đục dù chịu bao oan khuất; ánh đèn là biểu tượng cho lòng nhân ái, sự hy sinh thầm lặng và nguồn sáng đạo lí che chở, nâng đỡ con người vượt qua hiểm nguy, giông bão của cuộc đời.',
            keywords: ['nghĩa bóng', 'thanh cao', 'lòng nhân ái', 'nguồn sáng đạo lí', 'nâng đỡ'],
            passageAnchorIds: ['tr3-triet-li-sen', 'tr3-nhan-van'],
            examinerNote:
              'Tách rõ hai tầng biểu tượng "hoa sen" (phẩm hạnh thanh cao) và "ánh đèn" (lòng nhân ái dẫn lối) để đạt trọn 0,5đ.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Bước 3 — Khái quát giá trị & tư tưởng nhân văn',
            points: 0.25,
            answerText:
              'Hình ảnh ấy gói gọn chủ đề và tư tưởng nhân văn sâu sắc của tác phẩm: khẳng định vẻ đẹp bất tử của lòng thiện lương, niềm tin rằng những việc làm vì nghĩa lớn tuy lặng thầm nhưng không bao giờ bị khuất lấp trước thời gian.',
            keywords: ['tư tưởng nhân văn', 'bất tử', 'thiện lương', 'không bao giờ bị khuất lấp'],
            passageAnchorIds: ['tr3-nhan-van'],
            examinerNote:
              'Gắn kết chặt chẽ ý nghĩa biểu tượng với tư tưởng nhân văn chủ đạo ở câu kết đoạn trích.',
          },
        ],
        commonMistakes: [
          'Nhảy thẳng vào nghĩa bóng mà bỏ qua lớp nghĩa đen bề mặt → mất 0,25đ.',
          'Giải thích chung chung "tượng trưng cho cái đẹp" mà không tách sắc thái của hoa sen và ánh đèn dẫn lối.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-20'],
        prompt:
          'Hình ảnh chiếc đèn lồng hoa sen và nhân vật nàng Liên Nương trong đoạn trích trên gợi cho anh/chị liên tưởng đến tác phẩm văn học nào khác hoặc trải nghiệm thực tế nào của bản thân? Hãy chỉ ra điểm tương đồng, nét riêng và nhận xét tác động của văn bản đối với nhận thức, tình cảm của anh/chị (trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 3 bước Dạng 20: Bước 1 Điểm kết nối / tương đồng (0,75đ) → Bước 2 Nét riêng / khác biệt (0,5đ) → Bước 3 Đánh giá tác động về nhận thức, cảm xúc, hành động (0,75đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Chỉ ra điểm kết nối / tương đồng',
            points: 0.75,
            answerText:
              'Đoạn trích gợi cho em liên tưởng sâu sắc đến tác phẩm "Chuyện người con gái Nam Xương" của Nguyễn Dữ (hình ảnh Vũ Nương hiện về trên dòng Hoàng Giang giữa làn sương khói rực rỡ). Điểm tương đồng nổi bật giữa hai văn bản là đều vận dụng bút pháp kì ảo truyền kì, kết nối cõi âm – cõi dương để minh oan và tôn vinh vẻ đẹp phẩm hạnh trong sáng, thủy chung, vị tha của người phụ nữ xưa giữa xã hội nhiều bất công.',
            keywords: ['Chuyện người con gái Nam Xương', 'Vũ Nương', 'điểm tương đồng', 'bút pháp kì ảo', 'vẻ đẹp phẩm hạnh'],
            passageAnchorIds: ['tr3-ka-2', 'tr3-lien-nuong'],
            examinerNote:
              'Gọi tên chính xác tác phẩm/trải nghiệm liên hệ và phân tích rõ điểm tương đồng (nghệ thuật lẫn tư tưởng) đạt 0,75đ.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Chỉ ra nét riêng / điểm khác biệt',
            points: 0.5,
            answerText:
              'Tuy nhiên, đoạn trích "Chiếc đèn lồng hoa sen bên bến Nguyệt Giang" mang một nét riêng đầy ấm áp: nếu Vũ Nương trở về chủ yếu để giãi bày nỗi oan gia đình rồi vĩnh viễn cách biệt dương gian trong âm hưởng bi kịch, thì nàng Liên Nương lại hóa giải nỗi đau riêng thành hành động vị tha bền bỉ — đêm đêm thắp đèn sen soi đường cứu giúp bao người xa lạ qua khúc sông dữ.',
            keywords: ['nét riêng', 'âm hưởng bi kịch', 'hành động vị tha', 'cứu giúp'],
            passageAnchorIds: ['tr3-lien-nuong', 'tr3-triet-li-sen'],
            examinerNote:
              'So sánh trúng điểm khác biệt giúp bài viết nổi bật tư duy văn học, tránh nhận xét một chiều.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Đánh giá tác động đến nhận thức, cảm xúc & hành động',
            points: 0.75,
            answerText:
              'Văn bản đã chạm sâu vào cảm xúc của em, khơi dậy niềm trân trọng trước những hy sinh lặng lẽ trong cuộc đời. Về nhận thức, câu chuyện giúp em hiểu rằng giá trị bền vững của con người không nằm ở bia đá danh vọng mà ở ánh sáng thiện lương ta để lại cho người khác. Từ đó, em tự nhủ mình cần sống tử tế, trung thực, biết ơn những người đã nâng đỡ mình và sẵn sàng sẻ chia, hỗ trợ bạn bè cùng cộng đồng khi họ gặp khó khăn như thắp thêm một ngọn đèn nhỏ giữa đời thường.',
            keywords: ['cảm xúc', 'nhận thức', 'thiện lương', 'biết ơn', 'sẵn sàng sẻ chia'],
            passageAnchorIds: ['tr3-nhan-van'],
            examinerNote:
              'Đủ trọn 3 phương diện tác động (cảm xúc – nhận thức – hành động điều chỉnh bản thân) để ăn trọn 0,75đ.',
          },
        ],
        commonMistakes: [
          'Chỉ kể tóm tắt tác phẩm liên hệ mà không đối chiếu rõ điểm tương đồng và nét riêng.',
          'Quên phân tích tác động cụ thể về cả nhận thức, cảm xúc lẫn hành động của bản thân.',
        ],
      },
    ],
  },
];
