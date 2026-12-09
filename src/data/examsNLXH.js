/**
 * PHASE 7 — Bộ 3 Đề Đọc hiểu Mẫu hoàn chỉnh: Nhóm 3 — NGHỊ LUẬN XÃ HỘI.
 *
 * Phủ trọn 3 chủ đề thời đại trọng tâm cùng các chuyên đề Tiếng Việt (Lỗi logic, Câu mơ hồ,
 * Nghịch ngữ) theo ma trận Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM (HK1 2026–2027):
 * 1. `de-nlxh-01`: Tư duy độc lập & năng lực tự học thời đại AI — D8, D9, D16, Chuyên đề Lỗi logic (`loi-logic`), D18
 * 2. `de-nlxh-02`: Bản sắc cá nhân & áp lực đồng trang lứa (Peer Pressure) — D10, D9, D14, Chuyên đề Câu mơ hồ (`cau-mo-ho`), D19
 * 3. `de-nlxh-03`: Sự tử tế thầm lặng & giá trị bền vững giữa thế giới tốc độ — D8+D10, D7+D9, D11 + Chuyên đề Nghịch ngữ (`nghich-ngu`), D15, D20
 *
 * Mọi ngữ liệu nghị luận xã hội được biên soạn mới ngoài SGK, sắc sảo, độ dài 450–680 chữ (<= 700 chữ),
 * 5 câu – tổng đúng 5,0 điểm, mọi `anchorId` nguyên văn không chồng lấn,
 * tuân thủ tuyệt đối hợp đồng schema `ExamPaper`.
 */

/** @type {import('../schemas/contentSchemas.js').ExamPaper[]} */
export const examsNLXH = [
  // =========================================================================
  // ĐỀ 1: TƯ DUY ĐỘC LẬP & NĂNG LỰC TỰ HỌC THỜI ĐẠI AI
  // =========================================================================
  {
    id: 'de-nlxh-01',
    group: 'nlxh',
    format: 'prose',
    subGenre: 'Nghị luận xã hội (Tư duy độc lập & năng lực tự học thời đại AI)',
    title: 'Giữ ngọn đèn tư duy độc lập giữa kỷ nguyên trí tuệ nhân tạo',
    sourceNote:
      'Văn bản nghị luận xã hội biên soạn mới ngoài SGK về tư duy độc lập và năng lực tự học thời đại AI, tích hợp Chuyên đề Tiếng Việt Lỗi logic theo chuẩn Sở GD&ĐT TP.HCM.',
    wordCount: 625,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Chưa bao giờ nhân loại sở hữu kho tri thức dồi dào và tốc độ tra cứu kinh ngạc như hôm nay. Chỉ bằng vài dòng câu lệnh ngắn gọn, trí tuệ nhân tạo (AI) có thể tóm tắt một cuốn sách dày, viết trọn một bài luận hay đề xuất hàng loạt phương án giải quyết vấn đề trong tích tắc. Thế nhưng, chính trong bối cảnh câu trả lời trở nên rẻ mạt và sẵn có hơn bao giờ hết, vai trò của tư duy độc lập và năng lực tự học đối với người trẻ lại trở nên sống còn hơn bất kỳ giai đoạn lịch sử nào trước đây.',
        highlights: [
          {
            anchorId: 'nl1-luan-de-1',
            phrase:
              'vai trò của tư duy độc lập và năng lực tự học đối với người trẻ lại trở nên sống còn hơn bất kỳ giai đoạn lịch sử nào trước đây',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'Năng lực tự học gắn liền với tư duy độc lập chính là nền tảng bền vững quyết định giá trị thật của mỗi cá nhân trong kỷ nguyên số. Tự học không đồng nghĩa với việc tự thu nạp thông tin thụ động, mà là quá trình chủ động đặt câu hỏi đúng, biết kiểm chứng độ tin cậy của dữ liệu và tự kiến tạo hiểu biết nội tại thông qua trải nghiệm, đối chiếu. Báo cáo Tương lai Việc làm của Diễn đàn Kinh tế Thế giới (WEF) đã chỉ ra rằng gần 40% kỹ năng nghề nghiệp cốt lõi sẽ thay đổi mạnh mẽ trong vòng năm năm tới, đồng thời xếp tư duy phân tích và khả năng tự học suốt đời vào nhóm năng lực quan trọng bậc nhất. Trước đó nhiều thập kỉ, nhà vật lí đoạt giải Nobel Richard Feynman cũng nổi tiếng với phương pháp tự học mang tên ông: luôn tự diễn giải lại những khái niệm phức tạp bằng ngôn ngữ giản dị nhất để tự soi chiếu và lấp đầy mọi lỗ hổng nhận thức của chính mình.',
        highlights: [
          {
            anchorId: 'nl1-ld-p2',
            phrase:
              'Năng lực tự học gắn liền với tư duy độc lập chính là nền tảng bền vững quyết định giá trị thật của mỗi cá nhân trong kỷ nguyên số.',
          },
          {
            anchorId: 'nl1-ll-p2',
            phrase:
              'Tự học không đồng nghĩa với việc tự thu nạp thông tin thụ động, mà là quá trình chủ động đặt câu hỏi đúng, biết kiểm chứng độ tin cậy của dữ liệu và tự kiến tạo hiểu biết nội tại thông qua trải nghiệm, đối chiếu.',
          },
          {
            anchorId: 'nl1-bc-wef',
            phrase:
              'Báo cáo Tương lai Việc làm của Diễn đàn Kinh tế Thế giới (WEF) đã chỉ ra rằng gần 40% kỹ năng nghề nghiệp cốt lõi sẽ thay đổi mạnh mẽ trong vòng năm năm tới, đồng thời xếp tư duy phân tích và khả năng tự học suốt đời vào nhóm năng lực quan trọng bậc nhất.',
          },
          {
            anchorId: 'nl1-bc-feynman',
            phrase:
              'nhà vật lí đoạt giải Nobel Richard Feynman cũng nổi tiếng với phương pháp tự học mang tên ông: luôn tự diễn giải lại những khái niệm phức tạp bằng ngôn ngữ giản dị nhất để tự soi chiếu và lấp đầy mọi lỗ hổng nhận thức của chính mình.',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Ngược lại, nếu đánh mất thói quen tự suy nghĩ và quen sao chép câu trả lời có sẵn từ công cụ thông minh, người học rất dễ rơi vào "ảo giác thông thái". Khi mọi khó khăn tư duy đều được đẩy sang cho máy móc xử lí hộ, bộ não sẽ dần mất đi sự sắc bén, khả năng lập luận mạch lạc bị bào mòn và bản lĩnh ra quyết định trở nên mong manh. Một bài làm trơn tru do thuật toán viết thay có thể mang lại điểm số nhất thời, nhưng tuyệt nhiên không thể trao cho người trẻ năng lực thật để đứng vững trước những bài toán thực tiễn đầy biến động của cuộc đời.',
        highlights: [
          {
            anchorId: 'nl1-ao-giac',
            phrase:
              'nếu đánh mất thói quen tự suy nghĩ và quen sao chép câu trả lời có sẵn từ công cụ thông minh, người học rất dễ rơi vào "ảo giác thông thái"',
          },
        ],
      },
      {
        id: 'p4',
        label: 'Đoạn 4',
        text: 'Trong các diễn đàn hướng nghiệp gần đây, không ít người lạc quan cho rằng: "Chỉ cần sử dụng thành thạo các công cụ trí tuệ nhân tạo, người trẻ chắc chắn sẽ nắm giữ lợi thế vượt trội và thành công trong tương lai." Cách nhìn ấy thấy rõ sức mạnh của công nghệ nhưng lại vô tình giản lược vai trò trung tâm của con người. Công cụ AI vốn trung tính và liên tục thay đổi phiên bản; người biết khai thác AI một cách chọn lọc, chủ động phản biện và kết nối tri thức với sáng tạo cá nhân mới thực sự biến công nghệ thành đòn bẩy chứ không bị công nghệ dẫn dắt.',
        highlights: [
          {
            anchorId: 'nl1-quan-diem',
            phrase:
              'Chỉ cần sử dụng thành thạo các công cụ trí tuệ nhân tạo, người trẻ chắc chắn sẽ nắm giữ lợi thế vượt trội và thành công trong tương lai.',
          },
          {
            anchorId: 'nl1-khai-thac-ai',
            phrase:
              'người biết khai thác AI một cách chọn lọc, chủ động phản biện và kết nối tri thức với sáng tạo cá nhân mới thực sự biến công nghệ thành đòn bẩy chứ không bị công nghệ dẫn dắt',
          },
        ],
      },
      {
        id: 'p5',
        label: 'Đoạn 5',
        text: 'Trí tuệ nhân tạo có thể là người trợ lí đắc lực giúp ta rút ngắn thời gian tìm kiếm dữ liệu, nhưng không một thuật toán nào có thể sống thay hay trưởng thành thay con người. Giữ cho ngọn đèn tư duy độc lập luôn sáng và bền bỉ rèn luyện năng lực tự học mỗi ngày chính là cách duy nhất giúp thế hệ trẻ làm chủ công nghệ và kiến tạo tương lai vững bền.',
        highlights: [
          {
            anchorId: 'nl1-luan-de-2',
            phrase:
              'Giữ cho ngọn đèn tư duy độc lập luôn sáng và bền bỉ rèn luyện năng lực tự học mỗi ngày chính là cách duy nhất giúp thế hệ trẻ làm chủ công nghệ và kiến tạo tương lai vững bền.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-08'],
        prompt: 'Xác định luận đề (vấn đề nghị luận) của văn bản trên.',
        formulaHint:
          'Áp dụng Dạng 8: Đọc nhan đề, câu cuối Đoạn 1 và câu kết Đoạn 5, sau đó gọi tên luận đề bằng một cụm danh từ khái quát nêu đúng trọng tâm.',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Gọi tên luận đề bằng cụm danh từ khái quát',
            points: 0.5,
            answerText:
              'Luận đề (vấn đề nghị luận) của văn bản là: Vai trò, tầm quan trọng sống còn của tư duy độc lập và năng lực tự học đối với người trẻ trong kỷ nguyên trí tuệ nhân tạo (AI).',
            keywords: ['tư duy độc lập', 'năng lực tự học', 'người trẻ', 'trí tuệ nhân tạo'],
            passageAnchorIds: ['nl1-luan-de-1', 'nl1-luan-de-2'],
            examinerNote:
              'Diễn đạt thành cụm danh từ khái quát đầy đủ các từ khóa hạt nhân (vai trò của tư duy độc lập + năng lực tự học + người trẻ thời đại AI) đạt trọn 0,50đ.',
          },
        ],
        commonMistakes: [
          'Ghi quá cụt ngủn "trí tuệ nhân tạo" hoặc "việc tự học" mà thiếu góc tiếp cận và mối quan hệ với người trẻ thời đại AI.',
          'Chép nguyên một đoạn văn dài thay vì khái quát thành một cụm danh từ sắc nét.',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-09'],
        prompt:
          'Chỉ ra lí lẽ và các bằng chứng (dẫn chứng) được tác giả sử dụng trong Đoạn 2 của văn bản (trích nguyên văn).',
        formulaHint:
          'Áp dụng Dạng 9: Tách thành 2 gạch đầu dòng ghi rõ nhãn "Lí lẽ" (câu cắt nghĩa bản chất tự học) và "Bằng chứng" (trích đủ 2 dẫn chứng xác thực về WEF và nhà vật lí Richard Feynman trong ngoặc kép).',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Chỉ ra lí lẽ nguyên văn trong Đoạn 2',
            points: 0.25,
            answerText:
              'Lí lẽ: "Tự học không đồng nghĩa với việc tự thu nạp thông tin thụ động, mà là quá trình chủ động đặt câu hỏi đúng, biết kiểm chứng độ tin cậy của dữ liệu và tự kiến tạo hiểu biết nội tại thông qua trải nghiệm, đối chiếu."',
            keywords: ['Lí lẽ', 'chủ động đặt câu hỏi đúng', 'kiểm chứng độ tin cậy', 'kiến tạo hiểu biết nội tại'],
            passageAnchorIds: ['nl1-ll-p2'],
            examinerNote:
              'Trích đúng câu cắt nghĩa bản chất của tự học trong ngoặc kép; tránh chép nhầm câu luận điểm đầu đoạn thành lí lẽ.',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Chỉ ra đầy đủ 2 bằng chứng nguyên văn trong Đoạn 2',
            points: 0.25,
            answerText:
              'Bằng chứng gồm 2 dữ kiện xác thực: (1) "Báo cáo Tương lai Việc làm của Diễn đàn Kinh tế Thế giới (WEF) đã chỉ ra rằng gần 40% kỹ năng nghề nghiệp cốt lõi sẽ thay đổi mạnh mẽ trong vòng năm năm tới, đồng thời xếp tư duy phân tích và khả năng tự học suốt đời vào nhóm năng lực quan trọng bậc nhất."; (2) "nhà vật lí đoạt giải Nobel Richard Feynman cũng nổi tiếng với phương pháp tự học mang tên ông: luôn tự diễn giải lại những khái niệm phức tạp bằng ngôn ngữ giản dị nhất để tự soi chiếu và lấp đầy mọi lỗ hổng nhận thức của chính mình."',
            keywords: ['Bằng chứng', 'Diễn đàn Kinh tế Thế giới (WEF)', 'gần 40%', 'Richard Feynman'],
            passageAnchorIds: ['nl1-bc-wef', 'nl1-bc-feynman'],
            examinerNote:
              'Phải trích đủ cả 2 bằng chứng (số liệu báo cáo WEF và nhân vật Richard Feynman) nguyên văn trong ngoặc kép mới đạt trọn 0,25đ.',
          },
        ],
        commonMistakes: [
          'Nhầm câu luận điểm đầu đoạn thành lí lẽ hoặc nhầm lí lẽ thành bằng chứng.',
          'Chỉ trích dẫn chứng báo cáo WEF mà bỏ sót dẫn chứng nhà vật lí Richard Feynman.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-16'],
        prompt:
          'Phân tích mối quan hệ giữa luận điểm, lí lẽ và bằng chứng trong Đoạn 2 của văn bản.',
        formulaHint:
          'Áp dụng công thức 3 bước Dạng 16: Vai trò của lí lẽ (0,25đ) → Vai trò của bằng chứng kèm trích ngắn (0,25đ) → Mối quan hệ bổ trợ chặt chẽ làm sáng tỏ luận điểm trung tâm của Đoạn 2 và tác dụng lập luận (0,50đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Vai trò của lí lẽ',
            points: 0.25,
            answerText:
              'Vai trò của lí lẽ: Lí lẽ phân biệt tự học đích thực với việc thu nạp thụ động ("chủ động đặt câu hỏi đúng, biết kiểm chứng độ tin cậy của dữ liệu và tự kiến tạo hiểu biết nội tại") giúp cắt nghĩa sâu sắc bản chất của năng lực tự học và lí giải vì sao tự học gắn chặt với tư duy độc lập.',
            keywords: ['Vai trò của lí lẽ', 'cắt nghĩa', 'bản chất', 'kiến tạo hiểu biết nội tại'],
            passageAnchorIds: ['nl1-ll-p2'],
            examinerNote:
              'Tóm lược trúng nội dung lí lẽ để làm rõ chức năng cắt nghĩa bản chất vấn đề, không nói chung chung.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Vai trò của bằng chứng',
            points: 0.25,
            answerText:
              'Vai trò của bằng chứng: Hai dẫn chứng tiêu biểu từ báo cáo của Diễn đàn Kinh tế Thế giới (WEF) ("gần 40% kỹ năng nghề nghiệp cốt lõi sẽ thay đổi... xếp tư duy phân tích và khả năng tự học suốt đời vào nhóm năng lực quan trọng bậc nhất") cùng tấm gương nhà vật lí Richard Feynman đóng vai trò minh họa xác thực cả ở bình diện vĩ mô đương đại lẫn kinh nghiệm cá nhân kiệt xuất, mang lại tính cụ thể và độ tin cậy cao.',
            keywords: ['Vai trò của bằng chứng', 'Diễn đàn Kinh tế Thế giới (WEF)', 'Richard Feynman', 'tính cụ thể', 'độ tin cậy cao'],
            passageAnchorIds: ['nl1-bc-wef', 'nl1-bc-feynman'],
            examinerNote:
              'Bắt buộc trích ngắn cả bằng chứng số liệu và bằng chứng nhân vật để chỉ rõ giá trị kiểm chứng thực tiễn.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Mối quan hệ gắn kết & tác dụng chung đối với luận điểm',
            points: 0.5,
            answerText:
              'Mối quan hệ & tác dụng chung: Lí lẽ và bằng chứng gắn kết chặt chẽ, bổ trợ lẫn nhau (lí lẽ soi sáng bản chất nhận thức, bằng chứng xác thực bằng xu thế toàn cầu và tấm gương khoa học) nhằm làm sáng tỏ luận điểm trung tâm của Đoạn 2: "Năng lực tự học gắn liền với tư duy độc lập chính là nền tảng bền vững quyết định giá trị thật của mỗi cá nhân trong kỷ nguyên số." Sự phối hợp ấy giúp lập luận của tác giả trở nên sắc bén, logic, khách quan và giàu sức thuyết phục.',
            keywords: ['gắn kết chặt chẽ', 'bổ trợ lẫn nhau', 'luận điểm trung tâm', 'sắc bén, logic', 'giàu sức thuyết phục'],
            passageAnchorIds: ['nl1-ld-p2', 'nl1-ll-p2', 'nl1-bc-wef'],
            examinerNote:
              'Lớp ý quyết định 0,50đ: phải nêu đích danh luận điểm của Đoạn 2 mà lí lẽ và bằng chứng cùng phục vụ.',
          },
        ],
        commonMistakes: [
          'Chỉ liệt kê lại vị trí câu luận điểm, lí lẽ, bằng chứng như câu Nhận biết Dạng 9 mà không phân tích vai trò và mối quan hệ.',
          'Nói chung chung "giúp đoạn văn thuyết phục hơn" mà quên nêu rõ luận điểm được làm sáng tỏ là gì → mất 0,50đ.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        hasVietnameseTopic: 'loi-logic',
        linkedLessonIds: ['dang-16'],
        prompt:
          'Giả sử khi tóm tắt lập luận của văn bản trên, một học sinh viết câu: "Tuy nhiều bạn trẻ biết khai thác trí tuệ nhân tạo một cách chọn lọc và chủ động tự học mỗi ngày nhưng năng lực tư duy độc lập của họ ngày càng vững vàng." Hãy chỉ ra lỗi logic trong câu văn đó và viết lại câu đúng.',
        formulaHint:
          'Áp dụng Chuyên đề Lỗi logic (Phụ lục 6): Bước 1 gọi đúng 1 trong 4 kiểu lỗi logic (dùng sai quan hệ từ) kèm giải thích ngắn 1 dòng (0,50đ) → Bước 2 viết lại TRỌN VẸN cả câu mới hợp logic (0,50đ). Tuyệt đối không chỉ ghi "thay Tuy bằng Vì".',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Bước 1 — Chỉ ra đúng kiểu lỗi logic & lí giải ngắn gọn',
            points: 0.5,
            answerText:
              'Câu mắc lỗi logic: Dùng sai quan hệ từ (dùng cặp quan hệ từ tương phản "Tuy... nhưng..." cho hai vế câu có quan hệ nguyên nhân – kết quả thuận chiều). Việc "biết khai thác trí tuệ nhân tạo một cách chọn lọc và chủ động tự học mỗi ngày" là nguyên nhân tích cực trực tiếp dẫn đến kết quả "năng lực tư duy độc lập của họ ngày càng vững vàng", giữa hai vế không hề có sự đối lập.',
            keywords: ['Dùng sai quan hệ từ', 'tương phản', '"Tuy... nhưng..."', 'nguyên nhân – kết quả'],
            passageAnchorIds: ['nl1-khai-thac-ai'],
            examinerNote:
              'Gọi trúng tên kiểu lỗi trong 4 nhóm lỗi logic của Sở TP.HCM ("dùng sai quan hệ từ") và giải thích rõ quan hệ nhân quả thuận chiều giữa hai vế.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Bước 2 — Viết lại trọn vẹn câu đúng hợp logic',
            points: 0.5,
            answerText:
              'Câu viết lại hoàn chỉnh: "Vì nhiều bạn trẻ biết khai thác trí tuệ nhân tạo một cách chọn lọc và chủ động tự học mỗi ngày nên năng lực tư duy độc lập của họ ngày càng vững vàng." (Hoặc: "Nhờ biết khai thác trí tuệ nhân tạo một cách chọn lọc và chủ động tự học mỗi ngày nên năng lực tư duy độc lập của nhiều bạn trẻ ngày càng vững vàng.")',
            keywords: ['Câu viết lại hoàn chỉnh', 'Vì', 'nên', 'năng lực tư duy độc lập'],
            passageAnchorIds: ['nl1-khai-thac-ai'],
            examinerNote:
              'Nguyên tắc chấm Sở TP.HCM: bắt buộc viết lại TRỌN VẸN cả câu mới có chủ – vị rõ ràng và đúng cặp quan hệ từ nhân quả mới đạt 0,50đ.',
          },
        ],
        commonMistakes: [
          'Chỉ ghi tắt "sửa chữ Tuy thành Vì, chữ nhưng thành nên" mà không viết lại trọn vẹn câu mới → mất ngay 0,50đ.',
          'Gọi chung chung là "lỗi diễn đạt chưa hay" mà không chỉ rõ tên lỗi "dùng sai quan hệ từ".',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-18'],
        prompt:
          'Trong Đoạn 4, văn bản nhắc tới quan điểm: "Chỉ cần sử dụng thành thạo các công cụ trí tuệ nhân tạo, người trẻ chắc chắn sẽ nắm giữ lợi thế vượt trội và thành công trong tương lai." Anh/Chị có đồng tình với quan điểm trên không? Vì sao? (Trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 4 bước Dạng 18 theo hướng Đồng tình một phần (vì nhận định chứa từ khóa tuyệt đối "Chỉ cần... chắc chắn"): Chốt lập trường (0,25đ) → Lí giải chiều đúng với 2 lí lẽ (0,75đ) → Phản đề chỉ rõ giới hạn (0,50đ) → Liên hệ hành động cụ thể của bản thân (0,50đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Khẳng định rõ lập trường (Đồng tình một phần)',
            points: 0.25,
            answerText:
              'Em đồng tình một phần với quan điểm: "Chỉ cần sử dụng thành thạo các công cụ trí tuệ nhân tạo, người trẻ chắc chắn sẽ nắm giữ lợi thế vượt trội và thành công trong tương lai."',
            keywords: ['đồng tình một phần', 'công cụ trí tuệ nhân tạo', 'thành công trong tương lai'],
            passageAnchorIds: ['nl1-quan-diem'],
            examinerNote:
              'Nhận diện nhạy bén từ khóa tuyệt đối "Chỉ cần... chắc chắn" và chốt dứt khoát lập trường "đồng tình một phần" ngay câu mở đầu.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải chiều đúng (đủ 2 lí lẽ thuyết phục)',
            points: 0.75,
            answerText:
              'Ở khía cạnh hợp lí, làm chủ công cụ AI thực sự mang lại nhiều lợi thế đáng kể trong thế giới số. Thứ nhất, kỹ năng sử dụng AI thành thạo giúp người trẻ tăng tốc độ xử lí thông tin, tối ưu hóa hiệu suất học tập và sáng tạo, tiết kiệm thời gian cho những công việc đòi hỏi chiều sâu. Thứ hai, trên thị trường lao động toàn cầu đang chuyển dịch mạnh mẽ, khả năng tương tác tốt với công nghệ mới giúp cá nhân thích nghi nhanh, mở rộng cơ hội nghề nghiệp và nâng cao năng lực cạnh tranh.',
            keywords: ['Thứ nhất', 'hiệu suất học tập', 'Thứ hai', 'thích nghi nhanh', 'năng lực cạnh tranh'],
            passageAnchorIds: ['nl1-bc-wef', 'nl1-khai-thac-ai'],
            examinerNote:
              'Triển khai rõ 2 lí lẽ độc lập (hiệu suất cá nhân và khả năng cạnh tranh nghề nghiệp) đạt trọn 0,75đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Phản đề nhẹ / Chỉ rõ mặt hạn chế của quan điểm',
            points: 0.5,
            answerText:
              'Tuy nhiên, khẳng định "chỉ cần" thành thạo AI là "chắc chắn" thành công lại hết sức phiến diện và tuyệt đối hóa vai trò công cụ. Khi ai cũng có thể tiếp cận những mô hình AI giống nhau, lợi thế bền vững không nằm ở thao tác bấm lệnh mà nằm ở tư duy độc lập, năng lực tự học, trí tuệ cảm xúc, sự sáng tạo nguyên bản và đạo đức nghề nghiệp của chính con người. Nếu chỉ phụ thuộc vào AI mà thiếu nền tảng tri thức thật, người trẻ dễ rơi vào "ảo giác thông thái" và nhanh chóng bị đào thải khi công nghệ đổi mới.',
            keywords: ['Tuy nhiên', 'phiến diện', 'tư duy độc lập', 'đạo đức nghề nghiệp', 'ảo giác thông thái'],
            passageAnchorIds: ['nl1-ao-giac', 'nl1-luan-de-2'],
            examinerNote:
              'Xoáy trúng từ khóa "chỉ cần... chắc chắn", liên kết ngược khéo léo với cụm "ảo giác thông thái" trong bài để phản biện sắc sảo (0,50đ).',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Liên hệ bản thân & hành động cụ thể',
            points: 0.5,
            answerText:
              'Từ nhận thức đó, là học sinh lớp 12 chuẩn bị bước vào giảng đường đại học, em chọn xem AI là người hỗ trợ học tập chứ không phải công cụ làm thay. Trước mỗi bài tập hay đề văn, em luôn tự tư duy, tự lập dàn ý và giải quyết vấn đề trước; sau đó mới dùng AI để kiểm tra lỗ hổng kiến thức, gợi mở góc nhìn phản biện và đối chiếu lại nguồn thông tin tin cậy.',
            keywords: ['học sinh lớp 12', 'tự tư duy', 'tự lập dàn ý', 'kiểm tra lỗ hổng kiến thức'],
            passageAnchorIds: [],
            examinerNote:
              'Hành động học tập cụ thể, thiết thực, đúng tinh thần làm chủ AI của học sinh cuối cấp (0,50đ).',
          },
        ],
        commonMistakes: [
          'Chọn "hoàn toàn đồng tình" mà bỏ qua tính tuyệt đối của cụm từ "chỉ cần... chắc chắn" và chính lập luận phản biện trong Đoạn 4.',
          'Viết ngắn 3–4 dòng, thiếu bước phản đề hoặc phần liên hệ bản thân chung chung kiểu "em sẽ học tốt hơn".',
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2: BẢN SẮC CÁ NHÂN & ÁP LỰC ĐỒNG TRANG LỨA (PEER PRESSURE)
  // =========================================================================
  {
    id: 'de-nlxh-02',
    group: 'nlxh',
    format: 'prose',
    subGenre: 'Nghị luận xã hội (Bản sắc cá nhân & áp lực đồng trang lứa)',
    title: 'Giữ lấy bản sắc riêng trước cơn sóng áp lực đồng trang lứa',
    sourceNote:
      'Văn bản nghị luận xã hội biên soạn mới ngoài SGK về bản sắc cá nhân và áp lực đồng trang lứa (peer pressure), tích hợp Chuyên đề Tiếng Việt Lỗi câu mơ hồ theo chuẩn Sở GD&ĐT TP.HCM.',
    wordCount: 562,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Mở màn hình điện thoại vào một buổi tối bình thường, người trẻ hôm nay có thể lập tức bắt gặp hàng loạt tin vui của bạn bè cùng lứa: người vừa giành học bổng du học, người khởi nghiệp thành công ở tuổi đôi mươi, người khoe chứng chỉ ngoại ngữ đạt điểm tuyệt đối. Trong không gian kết nối dày đặc ấy, "áp lực đồng trang lứa" (peer pressure) không còn là khái niệm xa lạ mà đã trở thành nỗi trăn trở âm ỉ, đôi khi đẩy không ít bạn trẻ vào vòng xoáy tự ti và hoang mang về chính giá trị của bản thân.',
        highlights: [
          {
            anchorId: 'nl2-ptbd',
            phrase:
              'Trong không gian kết nối dày đặc ấy, "áp lực đồng trang lứa" (peer pressure) không còn là khái niệm xa lạ mà đã trở thành nỗi trăn trở âm ỉ, đôi khi đẩy không ít bạn trẻ vào vòng xoáy tự ti và hoang mang về chính giá trị của bản thân.',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'Áp lực đồng trang lứa không hoàn toàn là gánh nặng tiêu cực; nó trở thành ngọn gió nâng cánh hay cơn bão nhấn chìm bản sắc cá nhân phụ thuộc vào bản lĩnh tự nhận thức của mỗi người. Nếu nhìn nhận bằng tâm thế tỉnh táo, thành tựu của những người bạn xung quanh có thể đánh thức tinh thần cầu tiến, giúp ta thoát khỏi vùng an toàn trì trệ để học hỏi phương pháp làm việc khoa học và kỷ luật hơn. Trái lại, khi biến thành tích của người khác thành chiếc thước đo duy nhất để phán xét mình, áp lực ấy lập tức chuyển hóa thành nỗi mặc cảm nặng nề, khiến người trẻ dễ chạy theo những lựa chọn không thuộc về đam mê hay năng lực thật sự.',
        highlights: [
          {
            anchorId: 'nl2-ld-trung-tam',
            phrase:
              'Áp lực đồng trang lứa không hoàn toàn là gánh nặng tiêu cực; nó trở thành ngọn gió nâng cánh hay cơn bão nhấn chìm bản sắc cá nhân phụ thuộc vào bản lĩnh tự nhận thức của mỗi người.',
          },
          {
            anchorId: 'nl2-hai-mat',
            phrase:
              'thành tựu của những người bạn xung quanh có thể đánh thức tinh thần cầu tiến, giúp ta thoát khỏi vùng an toàn trì trệ',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Không ít bạn trẻ lầm tưởng rằng muốn được xã hội công nhận thì phải rập khuôn theo chuẩn mực thành công mà số đông đang tung hô. Quan niệm ấy thực chất hết sức phiến diện và nguy hiểm. Thực tế cuộc sống không chỉ có một tấm bản đồ duy nhất dành cho tất cả mọi người; mỗi cá nhân đều mang những tố chất, hoàn cảnh xuất phát và khát vọng riêng biệt. Việc cố ép mình chạy trên đường đua của người khác không hề chứng minh sự vượt trội, mà trái lại chỉ khiến ta bào mòn năng khiếu tự nhiên, kiệt quệ tinh thần và dần biến thành một bản sao mờ nhạt giữa đám đông.',
        highlights: [
          {
            anchorId: 'nl2-bac-bo-1',
            phrase:
              'Không ít bạn trẻ lầm tưởng rằng muốn được xã hội công nhận thì phải rập khuôn theo chuẩn mực thành công mà số đông đang tung hô. Quan niệm ấy thực chất hết sức phiến diện và nguy hiểm.',
          },
          {
            anchorId: 'nl2-bac-bo-2',
            phrase:
              'Việc cố ép mình chạy trên đường đua của người khác không hề chứng minh sự vượt trội, mà trái lại chỉ khiến ta bào mòn năng khiếu tự nhiên, kiệt quệ tinh thần và dần biến thành một bản sao mờ nhạt giữa đám đông.',
          },
        ],
      },
      {
        id: 'p4',
        label: 'Đoạn 4',
        text: 'Mỗi loài hoa có một mùa nở riêng; kẻ vội vã cắt bỏ rễ của mình để ghép vào tán cây nhà người khác sẽ chẳng bao giờ chạm tới bầu trời của chính mình. Trưởng thành không phải là cuộc thi xem ai cán đích sớm hơn theo tiêu chuẩn bề mặt, mà là hành trình kiên nhẫn thấu hiểu điểm mạnh, điểm yếu của bản thân để bồi đắp một bản sắc cá nhân độc đáo và bền vững. Khi biết tôn trọng nhịp đi riêng của chính mình, ta sẽ nhìn thấy thành công của bạn bè bằng sự chúc mừng chân thành thay vì nỗi đố kỵ hay lo âu kéo dài.',
        highlights: [
          {
            anchorId: 'nl2-cau-ham-suc',
            phrase:
              'Mỗi loài hoa có một mùa nở riêng; kẻ vội vã cắt bỏ rễ của mình để ghép vào tán cây nhà người khác sẽ chẳng bao giờ chạm tới bầu trời của chính mình.',
          },
          {
            anchorId: 'nl2-ban-sac',
            phrase:
              'hành trình kiên nhẫn thấu hiểu điểm mạnh, điểm yếu của bản thân để bồi đắp một bản sắc cá nhân độc đáo và bền vững',
          },
        ],
      },
      {
        id: 'p5',
        label: 'Đoạn 5',
        text: 'Bởi thế, trước cơn sóng áp lực đồng trang lứa của thời đại số, điều tuổi trẻ cần nhất không phải là đóng cửa tránh né thế giới, mà là xây dựng một chiếc la bàn giá trị vững vàng bên trong mình. Hãy lấy ánh sáng nỗ lực của bạn bè để soi rọi thêm động lực, nhưng luôn nhớ giữ trọn thanh âm riêng của chính mình giữa bản hòa ca rộng lớn của cuộc đời.',
        highlights: [
          {
            anchorId: 'nl2-thong-diep',
            phrase:
              'Hãy lấy ánh sáng nỗ lực của bạn bè để soi rọi thêm động lực, nhưng luôn nhớ giữ trọn thanh âm riêng của chính mình giữa bản hòa ca rộng lớn của cuộc đời.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-10'],
        prompt:
          'Xác định phương thức biểu đạt chính của văn bản trên và thao tác lập luận chính được sử dụng trong Đoạn 3.',
        formulaHint:
          'Áp dụng Dạng 10 — CHÚ Ý BẪY TỪ KHÓA "chính": Mỗi vế chỉ ghi DUY NHẤT 1 đáp án chuẩn, tuyệt đối không liệt kê nhiều tên hay trộn lẫn giữa 6 PTBĐ và 6 Thao tác lập luận.',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Xác định phương thức biểu đạt chính (duy nhất 1 đáp án)',
            points: 0.25,
            answerText: 'Phương thức biểu đạt chính của văn bản là: Nghị luận.',
            keywords: ['Phương thức biểu đạt chính', 'Nghị luận'],
            passageAnchorIds: ['nl2-ptbd'],
            examinerNote:
              'Chỉ ghi duy nhất 1 đáp án "Nghị luận"; nếu liệt kê thêm "biểu cảm, tự sự" dù đề hỏi "chính" sẽ mất điểm.',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Xác định thao tác lập luận chính trong Đoạn 3 (duy nhất 1 đáp án)',
            points: 0.25,
            answerText:
              'Thao tác lập luận chính trong Đoạn 3 là: Bác bỏ (chỉ rõ sự sai lầm, phiến diện của quan niệm "muốn được xã hội công nhận thì phải rập khuôn theo chuẩn mực thành công mà số đông đang tung hô" rồi dùng lí lẽ gạt bỏ nó).',
            keywords: ['Thao tác lập luận chính', 'Bác bỏ', 'phiến diện'],
            passageAnchorIds: ['nl2-bac-bo-1', 'nl2-bac-bo-2'],
            examinerNote:
              'Gọi đúng duy nhất thao tác "Bác bỏ" dựa vào dấu hiệu phủ nhận rõ rệt ("lầm tưởng", "hết sức phiến diện và nguy hiểm", "không hề chứng minh...").',
          },
        ],
        commonMistakes: [
          'Liệt kê 2–3 phương thức hoặc thao tác dù đề hỏi từ khóa "chính".',
          'Nhầm lẫn hệ khái niệm: ghi "Nghị luận" vào phần thao tác lập luận hoặc nhầm "Bác bỏ" thành "Giải thích".',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-09'],
        prompt: 'Chỉ ra luận điểm trung tâm của Đoạn 2 trong văn bản trên (trích nguyên văn).',
        formulaHint:
          'Áp dụng Dạng 9: Tìm câu nêu nhận định khái quát bao trùm toàn bộ Đoạn 2 (nằm ở vị trí câu mở đầu theo lối diễn dịch) và trích nguyên văn trong ngoặc kép "...".',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Trích nguyên văn luận điểm trung tâm Đoạn 2',
            points: 0.5,
            answerText:
              'Luận điểm trung tâm của Đoạn 2 là: "Áp lực đồng trang lứa không hoàn toàn là gánh nặng tiêu cực; nó trở thành ngọn gió nâng cánh hay cơn bão nhấn chìm bản sắc cá nhân phụ thuộc vào bản lĩnh tự nhận thức của mỗi người."',
            keywords: [
              'Áp lực đồng trang lứa không hoàn toàn là gánh nặng tiêu cực',
              'ngọn gió nâng cánh',
              'cơn bão nhấn chìm bản sắc cá nhân',
              'bản lĩnh tự nhận thức',
            ],
            passageAnchorIds: ['nl2-ld-trung-tam'],
            examinerNote:
              'Trích đầy đủ nguyên văn trọn vẹn câu chủ đề đầu Đoạn 2; không tự ý cắt mất vế sau ("phụ thuộc vào bản lĩnh tự nhận thức của mỗi người").',
          },
        ],
        commonMistakes: [
          'Chép nhầm câu lí lẽ thứ hai hoặc thứ ba thay vì câu luận điểm bao trùm ở đầu đoạn.',
          'Chỉ trích nửa đầu câu mà bỏ sót vế "phụ thuộc vào bản lĩnh tự nhận thức của mỗi người" → mất 0,25đ.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-14'],
        prompt:
          'Anh/Chị hiểu như thế nào về câu văn hàm súc ở Đoạn 4: "Mỗi loài hoa có một mùa nở riêng; kẻ vội vã cắt bỏ rễ của mình để ghép vào tán cây nhà người khác sẽ chẳng bao giờ chạm tới bầu trời của chính mình."',
        formulaHint:
          'Áp dụng công thức 3 bước Dạng 14: Bước 1 Nghĩa đen bề mặt các hình ảnh tự nhiên (0,25đ) → Bước 2 Nghĩa bóng ẩn dụ từng vế từ khóa gắn với áp lực đồng trang lứa và bản sắc cá nhân (0,50đ) → Bước 3 Khái quát giá trị biểu đạt & chủ đề văn bản (0,25đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Bước 1 — Giải thích nghĩa đen (bề mặt)',
            points: 0.25,
            answerText:
              'Nghĩa đen (bề mặt): Trong tự nhiên, mỗi loài hoa đều có thời điểm sinh trưởng và khoe sắc riêng; một cái cây chỉ có thể vươn cao đón nắng nhờ bộ rễ bám sâu của chính nó, nếu tự cắt bỏ gốc rễ để ghép gượng vào tán cây khác thì sẽ héo úa, không thể tự mình lớn lên.',
            keywords: ['Nghĩa đen', 'loài hoa', 'thời điểm sinh trưởng', 'bộ rễ'],
            passageAnchorIds: ['nl2-cau-ham-suc'],
            examinerNote:
              'Cắt nghĩa rõ hình ảnh tự nhiên bề mặt ("loài hoa có mùa nở riêng", "cắt bỏ rễ", "tán cây nhà người khác") trước khi chuyển sang tầng ẩn dụ.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Bước 2 — Giải mã nghĩa bóng (hàm ý sâu xa)',
            points: 0.5,
            answerText:
              'Nghĩa bóng (hàm ý): "Mùa nở riêng" ẩn dụ cho nhịp độ trưởng thành, năng lực và thời điểm tỏa sáng đặc thù của từng cá nhân; "rễ của mình" tượng trưng cho bản sắc, nền tảng nội lực và giá trị cốt lõi của mỗi người. Kẻ "vội vã cắt bỏ rễ của mình để ghép vào tán cây nhà người khác" chỉ những người vì nóng vội, tự ti trước áp lực đồng trang lứa mà chối bỏ cá tính thật, bắt chước mù quáng con đường của người khác; hệ quả tất yếu là họ sẽ đánh mất chính mình và không bao giờ đạt tới thành công đích thực hay hạnh phúc trọn vẹn ("bầu trời của chính mình").',
            keywords: ['Nghĩa bóng', 'nhịp độ trưởng thành', 'bản sắc', 'bắt chước mù quáng', 'thành công đích thực'],
            passageAnchorIds: ['nl2-cau-ham-suc', 'nl2-ban-sac'],
            examinerNote:
              'Giải mã đầy đủ cả 4 hình ảnh ẩn dụ trọng tâm ("mùa nở riêng", "rễ của mình", "ghép vào tán cây nhà người khác", "bầu trời của chính mình") đạt trọn 0,50đ.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Bước 3 — Khái quát giá trị biểu đạt & chủ đề văn bản',
            points: 0.25,
            answerText:
              'Khái quát giá trị: Bằng cách diễn đạt giàu hình ảnh, hàm súc và thấm thía, câu văn gói gọn chủ đề của văn bản về việc tôn trọng nhịp trưởng thành và giữ gìn bản sắc cá nhân trước áp lực đồng trang lứa, đồng thời khơi gợi ý thức tự tin, tỉnh táo nơi người đọc.',
            keywords: ['hàm súc', 'chủ đề', 'bản sắc cá nhân', 'áp lực đồng trang lứa'],
            passageAnchorIds: ['nl2-cau-ham-suc', 'nl2-thong-diep'],
            examinerNote:
              'Kết nối câu văn trở lại chủ đề toàn bài và thái độ nhắn nhủ sâu sắc của tác giả để đạt trọn 1,0đ.',
          },
        ],
        commonMistakes: [
          'Chỉ diễn xuôi đại khái "mỗi người đều khác nhau không nên bắt chước người khác" mà bỏ qua bước giải nghĩa đen và giải mã từng hình ảnh ẩn dụ.',
          'Quên bước 3 khái quát giá trị và kết nối chủ đề toàn văn bản → chỉ dừng ở 0,75/1,0đ.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        hasVietnameseTopic: 'cau-mo-ho',
        linkedLessonIds: ['dang-14'],
        prompt:
          'Giả sử khi bàn luận về vấn đề trong văn bản trên, một học sinh viết câu: "Bài viết phê phán lối sống chạy theo thành tích của bạn trẻ ấy thu hút rất nhiều bình luận." Hãy chỉ ra lỗi câu mơ hồ (nêu rõ 2 cách hiểu) và viết lại trọn vẹn câu đã sửa để câu chỉ còn một nghĩa duy nhất.',
        formulaHint:
          'Áp dụng công thức 3 bước Chuyên đề Lỗi câu mơ hồ (Phụ lục 6): Chỉ ra nguyên nhân mơ hồ cấu trúc ngữ pháp (0,25đ) → Tách rõ Cách hiểu 1 & Cách hiểu 2 (0,25đ) → Viết lại TRỌN VẸN cả câu mới chỉ còn 1 nghĩa duy nhất (0,50đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Bước 1 — Chỉ ra nguyên nhân gây mơ hồ',
            points: 0.25,
            answerText:
              'Câu mắc lỗi câu mơ hồ do cấu trúc ngữ pháp chưa tường minh ở cụm định ngữ "của bạn trẻ ấy", khiến người đọc không xác định được cụm từ này bổ nghĩa cho danh từ "Bài viết" hay bổ nghĩa cho cụm "lối sống chạy theo thành tích".',
            keywords: ['câu mơ hồ', 'cấu trúc ngữ pháp', '"của bạn trẻ ấy"', 'bổ nghĩa'],
            passageAnchorIds: ['nl2-bac-bo-1'],
            examinerNote:
              'Gọi đúng nguyên nhân trong 2 kiểu câu mơ hồ của Sở ("mơ hồ do cấu trúc ngữ pháp") và khoanh trúng cụm từ gây nhập nhằng.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Bước 2 — Tách bạch rõ Cách hiểu 1 và Cách hiểu 2',
            points: 0.25,
            answerText:
              'Sự mơ hồ tạo ra 2 cách hiểu khác nhau:\n• Cách hiểu 1: Bài viết do bạn trẻ ấy viết ra (có nội dung phê phán lối sống chạy theo thành tích) thu hút rất nhiều bình luận.\n• Cách hiểu 2: Bài viết (của một người khác) lên tiếng phê phán lối sống chạy theo thành tích của chính bạn trẻ ấy thu hút rất nhiều bình luận.',
            keywords: ['Cách hiểu 1', 'do bạn trẻ ấy viết ra', 'Cách hiểu 2', 'phê phán lối sống chạy theo thành tích của chính bạn trẻ ấy'],
            passageAnchorIds: ['nl2-bac-bo-1'],
            examinerNote:
              'Phải tách rõ 2 gạch đầu dòng Cách hiểu 1 và Cách hiểu 2 hoàn toàn phân biệt về chủ thể viết bài và đối tượng bị phê phán.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Bước 3 — Viết lại trọn vẹn câu đã sửa chỉ còn 1 nghĩa duy nhất',
            points: 0.5,
            answerText:
              'Câu viết lại hoàn chỉnh (chốt 1 nghĩa duy nhất): "Bài viết của bạn trẻ ấy nhằm phê phán lối sống chạy theo thành tích thu hút rất nhiều bình luận." (Hoặc theo cách hiểu 2: "Bài viết phê phán việc bạn trẻ ấy sống chạy theo thành tích thu hút rất nhiều bình luận.")',
            keywords: ['Câu viết lại hoàn chỉnh', '1 nghĩa duy nhất', 'Bài viết của bạn trẻ ấy', 'thu hút rất nhiều bình luận'],
            passageAnchorIds: ['nl2-bac-bo-1'],
            examinerNote:
              'Bắt buộc viết lại trọn vẹn câu mới đã loại bỏ hoàn toàn sự nhập nhằng cấu trúc mới đạt trọn 0,50đ.',
          },
        ],
        commonMistakes: [
          'Chỉ nhận xét "câu khó hiểu, mơ hồ" mà không tách rõ Cách hiểu 1 và Cách hiểu 2 → mất 0,25đ.',
          'Chỉ ghi hướng dẫn sửa tắt ("đảo cụm từ lên trước") mà không viết lại trọn vẹn câu mới → mất 0,50đ.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-19'],
        prompt:
          'Từ văn bản trên, hãy rút ra một thông điệp có ý nghĩa nhất đối với tuổi trẻ hôm nay và lí giải vì sao (trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 4 bước Dạng 19: Chọn duy nhất 1 thông điệp sắc nét (0,25đ) → Lí giải 2 chiều thuận – nghịch (1,00đ) → Gắn bối cảnh người trẻ hiện đại (0,25đ) → Đề xuất 2 hành động cụ thể của bản thân (0,50đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét cho tuổi trẻ',
            points: 0.25,
            answerText:
              'Thông điệp có ý nghĩa nhất đối với tuổi trẻ rút ra từ văn bản là: Hãy biết chuyển hóa áp lực đồng trang lứa thành động lực học hỏi lành mạnh và kiên định giữ gìn bản sắc cá nhân của riêng mình.',
            keywords: ['Thông điệp có ý nghĩa nhất', 'chuyển hóa áp lực đồng trang lứa', 'bản sắc cá nhân'],
            passageAnchorIds: ['nl2-ld-trung-tam', 'nl2-thong-diep'],
            examinerNote:
              'Chốt duy nhất 1 thông điệp sắc gọn, trúng trục tư tưởng của văn bản, tránh liệt kê 3–4 bài học rời rạc.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải tầm quan trọng theo 2 chiều (thuận – nghịch)',
            points: 1.0,
            answerText:
              'Thông điệp này đặc biệt sâu sắc bởi hai lẽ. Về chiều thuận, khi biết tự nhận thức điểm mạnh, điểm yếu và coi thành công của bạn bè là nguồn cảm hứng học hỏi thay vì thước đo phán xét, người trẻ sẽ nuôi dưỡng được tâm thế tự tin, phát huy đúng năng khiếu riêng, bền bỉ trưởng thành và tạo nên giá trị độc đáo không thể thay thế. Ngược lại, ở chiều nghịch, nếu chạy theo chuẩn mực hào nhoáng của số đông và so sánh mù quáng, ta rất dễ rơi vào mặc cảm tự ti, kiệt sức tinh thần, lựa chọn sai con đường và sống mờ nhạt như một bản sao của người khác.',
            keywords: ['chiều thuận', 'tự nhận thức', 'giá trị độc đáo', 'Ngược lại', 'mặc cảm tự ti', 'bản sao'],
            passageAnchorIds: ['nl2-hai-mat', 'nl2-bac-bo-2', 'nl2-ban-sac'],
            examinerNote:
              'Triển khai cân đối và thuyết phục cả hai chiều Thuận (ích lợi kiến tạo bản sắc) và Nghịch (hệ lụy khi đánh mất chính mình) để ăn trọn 1,00đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Gắn với bối cảnh người trẻ thời đại số',
            points: 0.25,
            answerText:
              'Trong bối cảnh thế hệ trẻ hiện nay liên tục tiếp xúc với mạng xã hội — nơi thành tích và vẻ ngoài hào nhoáng dễ bị khuếch đại — cùng áp lực chọn ngành, chọn trường gay gắt ở tuổi 18, thông điệp ấy càng trở thành chiếc la bàn tinh thần thiết yếu.',
            keywords: ['mạng xã hội', 'khuếch đại', 'chọn ngành, chọn trường', 'la bàn tinh thần'],
            passageAnchorIds: ['nl2-ptbd', 'nl2-thong-diep'],
            examinerNote:
              'Gắn sát hơi thở đời sống học sinh THPT trước áp lực mạng xã hội và hướng nghiệp tuổi 18.',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Đề xuất 2 hành động cụ thể của bản thân',
            points: 0.5,
            answerText:
              'Từ nhận thức đó, bản thân em sẽ bắt đầu bằng hai hành động thiết thực: trước hết trong học tập, em lập mục tiêu ôn thi dựa trên năng lực thực tế của mình và theo dõi sự tiến bộ của bản thân hôm nay so với hôm qua thay vì so bì điểm số cực đoan; đồng thời trong đời sống số, em chủ động chọn lọc tài khoản mạng xã hội lành mạnh để học hỏi phương pháp hay từ bạn bè giỏi bằng tâm thế cầu thị, biết mừng cho thành công của người khác.',
            keywords: ['hai hành động thiết thực', 'mục tiêu ôn thi', 'tiến bộ của bản thân', 'chọn lọc tài khoản mạng xã hội'],
            passageAnchorIds: [],
            examinerNote:
              'Nêu cụ thể đủ 2 việc làm khả thi (1 trong học tập, 1 trong đời sống số) đạt trọn 0,50đ.',
          },
        ],
        commonMistakes: [
          'Liệt kê cùng lúc 3–4 thông điệp chung chung làm loãng lập luận.',
          'Thiếu chiều phản chứng (chiều nghịch) hoặc chỉ nêu 1 lời hứa sáo rỗng thay vì 2 hành động cụ thể.',
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3: SỰ TỬ TẾ THẦM LẶNG & GIÁ TRỊ BỀN VỮNG GIỮA THẾ GIỚI TỐC ĐỘ
  // =========================================================================
  {
    id: 'de-nlxh-03',
    group: 'nlxh',
    format: 'prose',
    subGenre: 'Nghị luận xã hội (Sự tử tế thầm lặng & giá trị bền vững giữa thế giới tốc độ)',
    title: 'Sức mạnh của sự tử tế thầm lặng giữa thế giới tốc độ',
    sourceNote:
      'Văn bản nghị luận xã hội biên soạn mới ngoài SGK về sự tử tế thầm lặng và giá trị bền vững, tích hợp Chuyên đề Tiếng Việt Nghịch ngữ theo chuẩn Sở GD&ĐT TP.HCM.',
    wordCount: 551,
    passage: [
      {
        id: 'p1',
        label: 'Đoạn 1',
        text: 'Chúng ta đang sống trong một thế giới tôn thờ tốc độ, nơi mọi thành tựu thường được đo bằng những con số tăng trưởng tức thì và độ phủ sóng dày đặc trên các nền tảng truyền thông. Giữa dòng chảy hối hả ấy, nhiều người từng lo ngại rằng lòng tốt bình dị sẽ dần bị lãng quên. Thế nhưng, nhìn sâu vào đời sống xã hội hôm nay, ta càng thấm thía giá trị bền vững và sức mạnh nâng đỡ diệu kì của sự tử tế thầm lặng đối với con người và cộng đồng.',
        highlights: [
          {
            anchorId: 'nl3-luan-de-1',
            phrase:
              'giá trị bền vững và sức mạnh nâng đỡ diệu kì của sự tử tế thầm lặng đối với con người và cộng đồng',
          },
        ],
      },
      {
        id: 'p2',
        label: 'Đoạn 2',
        text: 'Sự tử tế thầm lặng không nằm trong những bản tuyên ngôn hoa mĩ mà hiện hữu sinh động ngay giữa nhịp sống thường ngày quanh ta. Đó là tủ bánh mì miễn phí được đặt gọn gàng nơi góc phố sớm cho người lao động nghèo, là bác thợ sửa xe ven đường lặng lẽ bơm vá không lấy tiền cho học sinh đi học gặp mưa, hay những thầy cô kiên trì bám lớp học tình thương buổi tối mà chẳng hề mong được nêu tên. Rộng hơn, giữa những giai đoạn thử thách cam go, chính những mô hình "ATM gạo" nghĩa tình khởi nguồn từ Thành phố Hồ Chí Minh hay hàng trăm "bếp ăn 0 đồng" đỏ lửa mỗi sáng trước cổng các bệnh viện lớn đã sưởi ấm hàng vạn phận người khốn khó. Tất cả minh chứng sống động cho nhận định sâu sắc của nhà bác học Albert Einstein: "Chỉ cuộc đời sống vì người khác mới là cuộc đời đáng sống."',
        highlights: [
          {
            anchorId: 'nl3-ha-doi-thuong',
            phrase:
              'tủ bánh mì miễn phí được đặt gọn gàng nơi góc phố sớm cho người lao động nghèo, là bác thợ sửa xe ven đường lặng lẽ bơm vá không lấy tiền cho học sinh đi học gặp mưa, hay những thầy cô kiên trì bám lớp học tình thương buổi tối mà chẳng hề mong được nêu tên',
          },
          {
            anchorId: 'nl3-dc-xa-hoi',
            phrase:
              'những mô hình "ATM gạo" nghĩa tình khởi nguồn từ Thành phố Hồ Chí Minh hay hàng trăm "bếp ăn 0 đồng" đỏ lửa mỗi sáng trước cổng các bệnh viện lớn đã sưởi ấm hàng vạn phận người khốn khó',
          },
          {
            anchorId: 'nl3-dc-einstein',
            phrase:
              'nhận định sâu sắc của nhà bác học Albert Einstein: "Chỉ cuộc đời sống vì người khác mới là cuộc đời đáng sống."',
          },
        ],
      },
      {
        id: 'p3',
        label: 'Đoạn 3',
        text: 'Giữa thế giới quay cuồng bởi cuộc đua lượt xem và những chiến dịch đánh bóng tên tuổi, có một nghịch lí thật đẹp: sự tử tế thầm lặng lại mang tiếng vang không lời bền bỉ hơn mọi khẩu hiệu ồn ào. Nó không cần ánh đèn sân khấu, không cần ống kính ghi hình, không cần những tràng pháo tay vang dội; nó âm thầm hiện diện như mạch nước ngầm nuôi xanh cánh rừng, như ngọn lửa nhỏ sưởi ấm đêm đông và như nhịp cầu nối liền những trái tim xa lạ.',
        highlights: [
          {
            anchorId: 'nl3-nghich-ngu',
            phrase: 'sự tử tế thầm lặng lại mang tiếng vang không lời bền bỉ hơn mọi khẩu hiệu ồn ào',
          },
          {
            anchorId: 'nl3-diep-liet-ke',
            phrase:
              'Nó không cần ánh đèn sân khấu, không cần ống kính ghi hình, không cần những tràng pháo tay vang dội',
          },
          {
            anchorId: 'nl3-mach-nuoc',
            phrase:
              'nó âm thầm hiện diện như mạch nước ngầm nuôi xanh cánh rừng, như ngọn lửa nhỏ sưởi ấm đêm đông và như nhịp cầu nối liền những trái tim xa lạ',
          },
        ],
      },
      {
        id: 'p4',
        label: 'Đoạn 4',
        text: 'Thật đáng buồn khi đâu đó vẫn xuất hiện lối ứng xử thực dụng, biến lòng thương người thành phông nền để quay clip câu lượt tương tác hay đánh bóng danh tiếng cá nhân; những hành động vụ lợi ấy sớm muộn cũng phơi bày sự hời hợt và làm rạn nứt niềm tin xã hội. Trái lại, càng trân quý biết bao những con người chọn gieo điều thiện từ trái tim chân thành, bởi họ hiểu rằng cho đi trong lặng lẽ không làm ta bé lại mà giúp nhân cách con người trở nên rộng lớn, sâu sắc hơn.',
        highlights: [
          {
            anchorId: 'nl3-thai-do-phe-phan',
            phrase:
              'Thật đáng buồn khi đâu đó vẫn xuất hiện lối ứng xử thực dụng, biến lòng thương người thành phông nền để quay clip câu lượt tương tác hay đánh bóng danh tiếng cá nhân',
          },
          {
            anchorId: 'nl3-thai-do-tran-quy',
            phrase:
              'càng trân quý biết bao những con người chọn gieo điều thiện từ trái tim chân thành',
          },
        ],
      },
      {
        id: 'p5',
        label: 'Đoạn 5',
        text: 'Tốc độ và công nghệ có thể tạo ra nhiều tiện nghi trước mắt, nhưng chính sự tử tế thầm lặng mới là sợi dây giữ lại phần người ấm áp và kiến tạo những giá trị bền vững vượt qua mọi biến động thời gian. Nuôi dưỡng lòng tử tế bắt đầu từ những cử chỉ nhỏ bé, chân thành mỗi ngày chính là cách đẹp đẽ nhất để mỗi chúng ta góp phần làm cho thế giới này đáng sống hơn.',
        highlights: [
          {
            anchorId: 'nl3-luan-de-2',
            phrase:
              'chính sự tử tế thầm lặng mới là sợi dây giữ lại phần người ấm áp và kiến tạo những giá trị bền vững vượt qua mọi biến động thời gian',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-08', 'dang-10'],
        prompt:
          'Xác định luận đề của văn bản trên và chỉ ra thao tác lập luận chính được sử dụng trong Đoạn 2.',
        formulaHint:
          'Áp dụng kết hợp Dạng 8 & Dạng 10: Gạch đầu dòng 1 nêu luận đề bằng cụm danh từ khái quát (0,25đ); gạch đầu dòng 2 gọi đúng DUY NHẤT 1 thao tác lập luận chính của Đoạn 2 (0,25đ).',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Xác định luận đề của văn bản',
            points: 0.25,
            answerText:
              'Luận đề của văn bản là: Giá trị bền vững và sức mạnh lan tỏa của sự tử tế thầm lặng giữa thế giới tốc độ (nhịp sống hiện đại).',
            keywords: ['Giá trị bền vững', 'sự tử tế thầm lặng', 'thế giới tốc độ'],
            passageAnchorIds: ['nl3-luan-de-1', 'nl3-luan-de-2'],
            examinerNote:
              'Gọi đúng luận đề thành cụm danh từ khái quát bám sát nhan đề, Đoạn 1 và Đoạn 5.',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Xác định thao tác lập luận chính trong Đoạn 2',
            points: 0.25,
            answerText:
              'Thao tác lập luận chính trong Đoạn 2 là: Chứng minh (tác giả đưa ra hệ thống dẫn chứng đời thường, các mô hình xã hội xác thực như "ATM gạo", "bếp ăn 0 đồng" và câu danh ngôn của Albert Einstein để khẳng định sự hiện hữu của sự tử tế thầm lặng).',
            keywords: ['Thao tác lập luận chính', 'Chứng minh', 'dẫn chứng'],
            passageAnchorIds: ['nl3-ha-doi-thuong', 'nl3-dc-xa-hoi', 'nl3-dc-einstein'],
            examinerNote:
              'Vì đề hỏi "chính", chỉ ghi duy nhất 1 thao tác lập luận là "Chứng minh" để đạt trọn 0,25đ.',
          },
        ],
        commonMistakes: [
          'Bỏ sót một trong hai vế câu hỏi (quên luận đề hoặc quên thao tác lập luận).',
          'Liệt kê cùng lúc 2–3 thao tác lập luận ở Đoạn 2 dù đề yêu cầu thao tác lập luận "chính".',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-07', 'dang-09'],
        prompt:
          'Chỉ ra đầy đủ các hình ảnh đời thường và dẫn chứng tiêu biểu về sự tử tế thầm lặng được tác giả nêu trong Đoạn 2 (trích nguyên văn).',
        formulaHint:
          'Áp dụng Dạng 7 & Dạng 9: Quét trọn Đoạn 2 từ đầu đến cuối, tách 2 nhóm rõ ràng và trích đầy đủ nguyên văn trong dấu ngoặc kép "...", không lược bỏ bất kì chi tiết nào.',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Các hình ảnh đời thường tiêu biểu ở Đoạn 2',
            points: 0.25,
            answerText:
              'Các hình ảnh đời thường tiêu biểu: "tủ bánh mì miễn phí được đặt gọn gàng nơi góc phố sớm cho người lao động nghèo"; "bác thợ sửa xe ven đường lặng lẽ bơm vá không lấy tiền cho học sinh đi học gặp mưa"; "những thầy cô kiên trì bám lớp học tình thương buổi tối mà chẳng hề mong được nêu tên".',
            keywords: ['tủ bánh mì miễn phí', 'bác thợ sửa xe', 'lớp học tình thương'],
            passageAnchorIds: ['nl3-ha-doi-thuong'],
            examinerNote:
              'Trích đầy đủ cả 3 hình ảnh bình dị gần gũi ở nửa đầu Đoạn 2 để ăn trọn 0,25đ.',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Các dẫn chứng xã hội & danh ngôn ở Đoạn 2',
            points: 0.25,
            answerText:
              'Các dẫn chứng xã hội và danh ngôn tiêu biểu: "những mô hình \'ATM gạo\' nghĩa tình khởi nguồn từ Thành phố Hồ Chí Minh"; "hàng trăm \'bếp ăn 0 đồng\' đỏ lửa mỗi sáng trước cổng các bệnh viện lớn"; và câu danh ngôn của nhà bác học Albert Einstein: "Chỉ cuộc đời sống vì người khác mới là cuộc đời đáng sống."',
            keywords: ['ATM gạo', 'bếp ăn 0 đồng', 'Albert Einstein'],
            passageAnchorIds: ['nl3-dc-xa-hoi', 'nl3-dc-einstein'],
            examinerNote:
              'Không bỏ sót mô hình thực tế tại TP.HCM ("ATM gạo", "bếp ăn 0 đồng") và trích dẫn danh ngôn của Albert Einstein.',
          },
        ],
        commonMistakes: [
          'Chỉ nêu 2–3 ví dụ đầu rồi dừng lại, bỏ sót dẫn chứng "ATM gạo", "bếp ăn 0 đồng" hoặc câu nói của Albert Einstein.',
          'Tóm tắt mơ hồ bằng lời riêng thay vì trích dẫn nguyên văn từ ngữ, chi tiết trong Đoạn 2.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        hasVietnameseTopic: 'nghich-ngu',
        linkedLessonIds: ['dang-11'],
        prompt:
          'Chỉ ra và phân tích tác dụng của biện pháp tu từ nghịch ngữ và điệp cấu trúc (kết hợp liệt kê) được sử dụng trong Đoạn 3 của văn bản.',
        formulaHint:
          'Áp dụng Chuyên đề Nghịch ngữ (Phụ lục 6) kết hợp công thức 3 lớp ý Dạng 11: Lớp 1 Chỉ ra cụm nghịch ngữ & cặp cực đối lập A–B cùng điệp cấu trúc/liệt kê nguyên văn (0,25đ) → Lớp 2 Tác dụng nghệ thuật cho từng biện pháp (0,25đ) → Lớp 3 Tác dụng nội dung & thái độ tác giả (0,50đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra nghịch ngữ (cặp yếu tố A–B) & điệp cấu trúc, liệt kê',
            points: 0.25,
            answerText:
              'Biện pháp tu từ nghịch ngữ nằm ở cụm từ "tiếng vang không lời" (kết hợp trực tiếp hai yếu tố đối lập: "tiếng vang" – âm thanh lan rộng, dội xa và "không lời" – tĩnh lặng, không phát ra tiếng nói). Kết hợp điệp cấu trúc "không cần..." và liệt kê qua chuỗi: "không cần ánh đèn sân khấu, không cần ống kính ghi hình, không cần những tràng pháo tay vang dội".',
            keywords: ['nghịch ngữ', '"tiếng vang không lời"', 'đối lập', 'điệp cấu trúc', '"không cần..."', 'liệt kê'],
            passageAnchorIds: ['nl3-nghich-ngu', 'nl3-diep-liet-ke'],
            examinerNote:
              'Bắt buộc chỉ rõ cả nghịch ngữ (tách rõ cặp cực "tiếng vang" – "không lời") lẫn điệp cấu trúc/liệt kê nguyên văn.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Tác dụng về mặt nghệ thuật',
            points: 0.25,
            answerText:
              'Nghịch ngữ tạo ấn tượng nghệ thuật mạnh mẽ, gây bất ngờ về mặt nhận thức và kích thích sự suy ngẫm sâu sắc; kết hợp điệp cấu trúc và liệt kê giúp tạo nhịp điệu dứt khoát, tăng sức nhấn mạnh, diễn tả đầy đủ và toàn diện những hào nhoáng bề ngoài mà lòng tử tế đích thực khước từ, khiến lời văn nghị luận thêm giàu sức thuyết phục và gợi cảm.',
            keywords: ['ấn tượng nghệ thuật mạnh mẽ', 'bất ngờ về mặt nhận thức', 'nhịp điệu dứt khoát', 'đầy đủ và toàn diện', 'sức thuyết phục'],
            passageAnchorIds: ['nl3-nghich-ngu', 'nl3-diep-liet-ke'],
            examinerNote:
              'Bao phủ chính xác bộ từ khóa nghệ thuật của Nghịch ngữ, Điệp cấu trúc và Liệt kê trong văn nghị luận.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Tác dụng về mặt nội dung & thái độ tác giả',
            points: 0.5,
            answerText:
              'Làm nổi bật nghịch lí đẹp đẽ và bản chất cao quý của lòng tử tế đích thực: càng lặng thầm, không phô trương, không vụ lợi lại càng có sức lan tỏa bền bỉ, thấm sâu và nuôi dưỡng cuộc sống như "mạch nước ngầm", "ngọn lửa nhỏ". Qua đó thể hiện thái độ trân trọng, ngợi ca sâu sắc và sự chiêm nghiệm tỉnh táo của tác giả đối với giá trị nhân văn chân thành giữa xã hội đề cao hình thức.',
            keywords: ['nghịch lí đẹp đẽ', 'không vụ lợi', 'lan tỏa bền bỉ', 'trân trọng, ngợi ca sâu sắc', 'chiêm nghiệm tỉnh táo'],
            passageAnchorIds: ['nl3-nghich-ngu', 'nl3-mach-nuoc'],
            examinerNote:
              'Lớp ý quyết định 0,50đ: giải mã trúng chiều sâu nghịch lí "tiếng vang không lời" và gọi đúng thái độ trân trọng, chiêm nghiệm của tác giả.',
          },
        ],
        commonMistakes: [
          'Chỉ phân tích điệp cấu trúc/liệt kê mà quên phân tích nghịch ngữ "tiếng vang không lời" (hoặc quên tách 2 yếu tố đối lập A–B).',
          'Nêu tác dụng nghệ thuật chung chung "làm câu văn hay hơn" mà không gắn với sức thuyết phục của văn nghị luận và thái độ tác giả.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-15'],
        prompt:
          'Nhận xét thái độ, tình cảm của tác giả được thể hiện qua văn bản trên (có dẫn chứng minh họa).',
        formulaHint:
          'Áp dụng công thức 3 bước Dạng 15 (chú ý thái độ kép của tác giả): Khái quát bằng 2–3 cụm tính từ chuẩn xác (0,50đ) → Chứng minh ngắn bằng trích dẫn nguyên văn trong ngoặc kép (0,25đ) → Khái quát ý nghĩa đối với tư tưởng văn bản (0,25đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Bước 1 — Khái quát nhận xét thái độ kép của tác giả',
            points: 0.5,
            answerText:
              'Tác giả thể hiện thái độ vừa trân trọng, ngợi ca sâu sắc, tin tưởng vào sức sống bền bỉ của lòng nhân ái chân thành; vừa thẳng thắn phê phán, buồn bã và không đồng tình trước lối sống thực dụng, phô trương, lợi dụng lòng tốt để đánh bóng tên tuổi.',
            keywords: ['trân trọng, ngợi ca sâu sắc', 'tin tưởng', 'thẳng thắn phê phán', 'thực dụng, phô trương'],
            passageAnchorIds: ['nl3-thai-do-phe-phan', 'nl3-thai-do-tran-quy'],
            examinerNote:
              'Nắm bắt đủ cả hai sắc thái trong thái độ kép của tác giả (trân trọng ngợi ca >< thẳng thắn phê phán) để đạt trọn 0,50đ.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Bước 2 — Chứng minh ngắn bằng dẫn chứng nguyên văn',
            points: 0.25,
            answerText:
              'Thái độ ấy thể hiện rõ qua các từ ngữ cảm thán và lập luận trực diện: sự xót xa, phê phán ở cụm "Thật đáng buồn khi đâu đó vẫn xuất hiện lối ứng xử thực dụng, biến lòng thương người thành phông nền để quay clip câu lượt tương tác", đối lập với niềm cảm phục tha thiết ở lời ngợi ca "càng trân quý biết bao những con người chọn gieo điều thiện từ trái tim chân thành".',
            keywords: ['Thật đáng buồn', 'phông nền để quay clip', 'càng trân quý biết bao', 'trái tim chân thành'],
            passageAnchorIds: ['nl3-thai-do-phe-phan', 'nl3-thai-do-tran-quy'],
            examinerNote:
              'Dạng 15 bắt buộc trích nguyên văn từ ngữ thể hiện thái độ trong ngoặc kép; thiếu dẫn chứng sẽ bị trừ 0,25đ.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Bước 3 — Khái quát ý nghĩa đối với tư tưởng văn bản',
            points: 0.25,
            answerText:
              'Ý nghĩa: Thái độ chân thành, nhân văn và tỉnh táo của tác giả góp phần làm sáng tỏ tư tưởng chủ đạo tôn vinh giá trị bền vững của sự tử tế thầm lặng, đồng thời đánh thức lương tri và ý thức sống vị tha nơi người đọc.',
            keywords: ['tư tưởng chủ đạo', 'giá trị bền vững', 'lương tri', 'sống vị tha'],
            passageAnchorIds: ['nl3-luan-de-2'],
            examinerNote:
              'Kết nối thái độ tác giả với tư tưởng nhân văn của văn bản để hoàn thiện đủ 3 bước Dạng 15.',
          },
        ],
        commonMistakes: [
          'Chỉ nêu một chiều "tác giả ca ngợi sự tử tế" mà bỏ sót thái độ buồn bã, phê phán lối làm từ thiện phô trương ở Đoạn 4.',
          'Nhận xét suông, hoàn toàn không trích dẫn chứng nguyên văn từ văn bản → mất 0,25đ.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-20'],
        prompt:
          'Hình ảnh và tư tưởng về "sự tử tế thầm lặng" trong văn bản trên gợi cho anh/chị liên tưởng đến trải nghiệm thực tế nào của bản thân (hoặc tác phẩm nào khác)? Hãy phân tích điểm tương đồng, nét riêng và nhận xét tác động của văn bản đến nhận thức, cảm xúc và hành động của bản thân anh/chị (trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 3 bước Dạng 20: Bước 1 Chỉ ra điểm kết nối / tương đồng với 1 trải nghiệm thực tế cụ thể (hoặc tác phẩm) (0,75đ) → Bước 2 Chỉ ra nét riêng độc đáo của văn bản đọc hiểu (0,50đ) → Bước 3 Đánh giá tác động qua 3 tầng Nhận thức – Cảm xúc – Hành động (0,75đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Chỉ ra điểm kết nối / tương đồng rõ ràng',
            points: 0.75,
            answerText:
              'Những hình ảnh bình dị về "sự tử tế thầm lặng" trong văn bản gợi cho em sự kết nối sâu sắc với một trải nghiệm có thật của bản thân trên con đường đi học mỗi ngày ở Thành phố Hồ Chí Minh: hình ảnh bác bảo vệ lớn tuổi gần cổng trường em luôn lặng lẽ đặt sẵn bình trà đá mát lạnh miễn phí cho người đi đường và sẵn sàng dắt xe, che ô giúp học sinh mỗi chiều mưa ngập mà chưa từng nhận lời cảm ơn ồn ào. Điểm tương đồng cốt lõi giữa văn bản và trải nghiệm thực tế ấy là vẻ đẹp của lòng tốt vô điều kiện: cho đi xuất phát từ sự chân thành, không cần ghi danh hay phô trương nhưng mang lại hơi ấm thiết thực cho cộng đồng.',
            keywords: ['sự kết nối sâu sắc', 'trải nghiệm có thật', 'Điểm tương đồng cốt lõi', 'lòng tốt vô điều kiện', 'sự chân thành'],
            passageAnchorIds: ['nl3-ha-doi-thuong', 'nl3-dc-xa-hoi'],
            examinerNote:
              'Liên hệ một trải nghiệm đời sống gần gũi, chân thật và chỉ rõ điểm gặp gỡ bản chất với văn bản đạt trọn 0,75đ.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Chỉ ra nét riêng / điểm khác biệt độc đáo của văn bản',
            points: 0.5,
            answerText:
              'Tuy vậy, văn bản đọc hiểu vẫn mang lại một nét riêng đầy chiều sâu khái quát: trong khi trải nghiệm cá nhân của em chỉ là một lát cắt đời thường đơn lẻ, thì tác giả đã đặt sự tử tế vào bức tranh đối chiếu rộng lớn với "thế giới tốc độ" và "cuộc đua lượt xem", đồng thời dùng hình ảnh nghịch ngữ "tiếng vang không lời" cùng ẩn dụ "mạch nước ngầm" để nâng lòng tốt bình dị lên thành nền tảng đạo đức bền vững chống lại sự vô cảm và thực dụng của thời đại.',
            keywords: ['nét riêng', 'thế giới tốc độ', '"tiếng vang không lời"', '"mạch nước ngầm"', 'nền tảng đạo đức bền vững'],
            passageAnchorIds: ['nl3-nghich-ngu', 'nl3-mach-nuoc', 'nl3-luan-de-2'],
            examinerNote:
              'Chỉ ra sắc thái nghệ thuật và tầm khái quát riêng của văn bản so với trải nghiệm cá nhân — đây là điểm phân hóa ăn trọn 0,50đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Đánh giá tác động qua 3 tầng Nhận thức – Cảm xúc – Hành động',
            points: 0.75,
            answerText:
              'Chính sự cộng hưởng ấy đã tác động mạnh mẽ đến bản thân em trên cả ba phương diện. Về nhận thức, em hiểu rõ hơn rằng giá trị bền vững của một việc tốt không đo bằng độ ồn ào hay lượt tương tác trên mạng mà nằm ở sự chân thành và ích lợi thật sự nó trao đi. Về cảm xúc, văn bản bồi đắp trong em niềm tin ấm áp vào lòng người và sự trân quý những nghĩa cử giản dị quanh mình. Từ đó, em điều chỉnh thái độ sống bằng những hành động cụ thể: chủ động lắng nghe, chia sẻ tài liệu ôn tập cho bạn bè gặp khó khăn, tham gia hoạt động thiện nguyện của trường bằng sự tận tâm và giữ nếp ứng xử tử tế, văn minh mỗi ngày ngay cả khi không ai dõi theo.',
            keywords: ['nhận thức', 'cảm xúc', 'niềm tin ấm áp', 'hành động cụ thể', 'ngay cả khi không ai dõi theo'],
            passageAnchorIds: ['nl3-thai-do-tran-quy', 'nl3-luan-de-2'],
            examinerNote:
              'Triển khai đủ kiềng 3 chân Nhận thức – Cảm xúc – Hành động thiết thực, tránh cảm thán chung chung (0,75đ).',
          },
        ],
        commonMistakes: [
          'Kể lể quá dài về trải nghiệm cá nhân mà bỏ trống Bước 2 (không chỉ ra nét riêng độc đáo của văn bản đọc hiểu) → mất 0,50đ.',
          'Đánh giá tác động sơ sài chỉ nói "em thấy rất xúc động và muốn sống tốt hơn" mà thiếu phân tách rõ Nhận thức – Cảm xúc – Hành động cụ thể.',
        ],
      },
    ],
  },
];
