/**
 * Ngân hàng Luyện tập Nhanh & Xưởng viết Câu 5 Đọc hiểu Ngữ văn 12 (Sở GD&ĐT TP.HCM).
 *
 * Gồm 3 nhóm bài tập chuyên sâu:
 * 1. `quickQuizzes` (20 câu): Trắc nghiệm phản xạ Nhận biết (D1–D10) & 4 Chuyên đề Tiếng Việt.
 * 2. `errorFixExercises` (16 bài): Thực hành chuyên sâu phủ đều 4 chuyên đề Tiếng Việt Phụ lục 6
 *    (4 Nói mỉa, 4 Nghịch ngữ, 4 Lỗi logic đủ 4 kiểu, 4 Câu mơ hồ đủ 2 kiểu).
 * 3. `essayPrompts` (6 đề): Xưởng luyện viết Câu 5 độc lập (2 đề/dạng cho D18, D19, D20),
 *    tổng điểm rubricSteps mỗi đề bằng đúng 2,0đ kèm bài mẫu 10–12 dòng đối chiếu từng bước.
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md`
 * Hợp đồng dữ liệu: `PracticeBank` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').PracticeBank} */
export const practiceBank = {
  /* ==========================================================================
     1. TRẮC NGHIỆM PHẢN XẠ NHẬN BIẾT & TIẾNG VIỆT (20 CÂU)
     ========================================================================== */
  quickQuizzes: [
    {
      id: 'qz-01',
      category: 'nhan-biet',
      subCategory: 'Ngôi kể (Bẫy lời thoại)',
      linkedLessonId: 'dang-01',
      context:
        'Bà cụ lặng lẽ vuốt lại vạt áo nâu đã sờn vai rồi khẽ bảo cháu: "Tôi sống từng này tuổi đầu, chỉ mong các cháu nên người." Nói xong, bà quay mặt ra khoảng sân đầy nắng chiều.',
      question: 'Đoạn trích trên sử dụng ngôi kể nào?',
      options: [
        'Ngôi thứ nhất vì có đại từ "Tôi" xuất hiện trong đoạn văn',
        'Ngôi thứ ba vì người kể giấu mình, gọi nhân vật là "bà cụ", "cháu"',
        'Ngôi thứ hai vì nhân vật đang trò chuyện trực tiếp với người cháu',
        'Kết hợp ngôi thứ nhất ở lời thoại và ngôi thứ ba ở lời kể',
      ],
      correctIndex: 1,
      explanation:
        'Chữ "Tôi" nằm trong dấu ngoặc kép của lời thoại nhân vật, không phải lời của người kể chuyện. Ở lời kể, người kể giấu mình và gọi nhân vật là "bà cụ", "cháu" → Ngôi kể thứ ba.',
    },
    {
      id: 'qz-02',
      category: 'nhan-biet',
      subCategory: 'Người kể chuyện toàn tri / hạn tri',
      linkedLessonId: 'dang-01',
      context:
        'Minh đặt chiếc cặp xuống bàn, lòng nặng trĩu vì bài kiểm tra chưa như ý. Ngoài hành lang, cô giáo chủ nhiệm cũng đang trầm ngâm lo lắng không biết dạo này cậu học trò ngoan của mình gặp chuyện gì ở nhà.',
      question: 'Người kể chuyện trong đoạn văn trên thuộc kiểu nào?',
      options: [
        'Người kể chuyện toàn tri (ngôi thứ ba)',
        'Người kể chuyện hạn tri (ngôi thứ nhất)',
        'Người kể chuyện là nhân vật chính xưng "tôi"',
        'Người kể chuyện là nhân vật phụ chứng kiến',
      ],
      correctIndex: 0,
      explanation:
        'Người kể chuyện giấu mình (ngôi thứ ba) và thấu suốt diễn biến nội tâm của cả hai nhân vật khác nhau ("Minh... lòng nặng trĩu" và "cô giáo... đang trầm ngâm lo lắng") → Người kể chuyện toàn tri.',
    },
    {
      id: 'qz-03',
      category: 'nhan-biet',
      subCategory: 'Điểm nhìn trần thuật',
      linkedLessonId: 'dang-02',
      context:
        'Con hẻm nhỏ vừa dứt cơn mưa chiều, mặt nhựa còn loang loáng ánh đèn đường. Trong mắt An, những vũng nước nhỏ kia bỗng hóa thành từng mảnh gương vỡ phản chiếu nỗi cô đơn mơ hồ mà cậu chưa từng dám gọi tên.',
      question: 'Đoạn trích trên thể hiện đặc điểm nào về điểm nhìn trần thuật?',
      options: [
        'Chỉ sử dụng thuần túy điểm nhìn bên ngoài, khách quan',
        'Điểm nhìn cố định của người kể chuyện xưng "tôi"',
        'Có sự dịch chuyển từ điểm nhìn bên ngoài của người kể sang điểm nhìn bên trong của nhân vật An',
        'Điểm nhìn luân phiên giữa nhiều nhân vật đối thoại',
      ],
      correctIndex: 2,
      explanation:
        'Câu 1 quan sát cảnh con hẻm từ điểm nhìn bên ngoài của người kể chuyện; câu 2 dịch chuyển trực tiếp vào ánh mắt và cảm nhận nội tâm ("Trong mắt An...", "nỗi cô đơn mơ hồ") → Dịch chuyển từ điểm nhìn bên ngoài của người kể sang điểm nhìn bên trong của nhân vật An.',
    },
    {
      id: 'qz-04',
      category: 'nhan-biet',
      subCategory: 'Bối cảnh không gian – thời gian',
      linkedLessonId: 'dang-03',
      context:
        'Đêm giao thừa năm 1998, trên sân ga nhỏ phủ đầy sương muối ở vùng biên giới phía Bắc, ông Tư vẫn ôm chặt chiếc đài cát-xét cũ chờ chuyến tàu muộn.',
      question: 'Cách trả lời nào sau đây đạt trọn 0,5 điểm cho câu hỏi xác định bối cảnh (không gian, thời gian)?',
      options: [
        'Không gian: nơi công cộng; Thời gian: ban đêm.',
        'Không gian: miền Bắc; Thời gian: cuối năm.',
        'Không gian: sân ga nhỏ phủ đầy sương muối ở vùng biên giới phía Bắc; Thời gian: đêm giao thừa năm 1998.',
        'Bối cảnh lạnh lẽo, buồn bã gợi cảm giác chờ đợi khắc khoải của ông Tư.',
      ],
      correctIndex: 2,
      explanation:
        'Theo Dạng 3, câu Nhận biết bối cảnh bắt buộc chép rõ địa điểm/môi trường cụ thể ("sân ga nhỏ phủ đầy sương muối ở vùng biên giới phía Bắc") và mốc thời gian chính xác ("đêm giao thừa năm 1998"), tránh ghi chung chung kiểu "ban đêm" hay "cuối năm".',
    },
    {
      id: 'qz-05',
      category: 'nhan-biet',
      subCategory: 'Yếu tố kì ảo (Truyện truyền kì)',
      linkedLessonId: 'dang-04',
      context:
        'Canh ba đêm ấy, bức tranh thủy mặc treo trên vách bỗng tỏa ánh trăng xanh dịu; từ trong làn khói mực, một vị tiên ông râu bạc bước ra trao cho chàng thư sinh chiếc bút lông phát sáng rồi tan biến theo tiếng gà gáy đầu tiên.',
      question: 'Lưu ý quan trọng nhất khi trả lời câu hỏi Nhận biết: "Chỉ ra các chi tiết kì ảo trong đoạn trích" là gì?',
      options: [
        'Chỉ cần chọn 1 chi tiết tiêu biểu nhất để tiết kiệm thời gian',
        'Tự tóm tắt ngắn lại bằng lời của mình, không cần trích dẫn',
        'Trích đầy đủ TẤT CẢ các chi tiết kì ảo xuất hiện trong đoạn văn và đặt nguyên văn trong ngoặc kép "..."',
        'Phân tích ngay ý nghĩa phê phán xã hội mà không cần liệt kê chi tiết',
      ],
      correctIndex: 2,
      explanation:
        'Theo Dạng 4 (Truyện truyền kì), đề Nhận biết 0,5đ chấm đủ số lượng chi tiết nguyên văn. Nếu bỏ sót "bức tranh... tỏa ánh trăng xanh", "tiên ông... bước ra", "chiếc bút lông phát sáng" hoặc "tan biến theo tiếng gà gáy" sẽ bị trừ điểm ngay.',
    },
    {
      id: 'qz-06',
      category: 'nhan-biet',
      subCategory: 'Xác định thể thơ (Tránh bẫy thuật ngữ)',
      linkedLessonId: 'dang-05',
      context:
        'Mùa thu đi qua rất khẽ\nTrên mái ngói rêu phong cũ kĩ của làng tôi\nCó tiếng chuông chùa buông dài\nNhư gọi về những mùa cốm cũ.',
      question: 'Đáp án nào dưới đây ghi đúng thể thơ của đoạn trích trên?',
      options: ['Thơ hiện đại', 'Thơ bảy chữ', 'Thơ trữ tình', 'Thơ tự do'],
      correctIndex: 3,
      explanation:
        'Số tiếng các dòng lần lượt là 6 – 10 – 6 – 7 (không đều nhau, nhịp vần linh hoạt) → Thể thơ: Thơ tự do. Tuyệt đối không ghi "Thơ hiện đại" hay "Thơ trữ tình" vì đó không phải tên thể thơ.',
    },
    {
      id: 'qz-07',
      category: 'nhan-biet',
      subCategory: 'Nhận diện 7 thể thơ phổ biến',
      linkedLessonId: 'dang-05',
      context:
        'Thuở trời đất nổi cơn gió bụi\nKhách má hồng nhiều nỗi truân chuyên\nXanh kia thăm thẳm tầng trên\nVì ai gây dựng cho nên nỗi này?',
      question: 'Dựa vào quy luật số chữ (7 – 7 – 6 – 8), đoạn thơ trên thuộc thể thơ nào?',
      options: [
        'Thơ lục bát',
        'Song thất lục bát',
        'Thất ngôn tứ tuyệt Đường luật',
        'Thơ bảy chữ hiện đại',
      ],
      correctIndex: 1,
      explanation:
        'Khổ thơ gồm 2 dòng bảy chữ (song thất) nối tiếp bằng 1 cặp lục bát (6 chữ – 8 chữ) → Thể thơ Song thất lục bát.',
    },
    {
      id: 'qz-08',
      category: 'nhan-biet',
      subCategory: 'Nhân vật trữ tình vs Đối tượng trữ tình',
      linkedLessonId: 'dang-06',
      context:
        'Con lớn lên từ dáng mẹ gầy nghiêng\nTừ gánh rau khuya ướt đẫm sương đêm\nMỗi sợi tóc bạc trên đầu mẹ hôm nay\nLà bao mùa mưa nắng đi qua đời con.',
      question: 'Xác định đúng cặp Nhân vật trữ tình và Đối tượng trữ tình trong đoạn thơ trên:',
      options: [
        'Nhân vật trữ tình: người mẹ; Đối tượng trữ tình: người con',
        'Nhân vật trữ tình: người con (xưng "con"); Đối tượng trữ tình: người mẹ',
        'Nhân vật trữ tình: ẩn mình; Đối tượng trữ tình: mùa mưa nắng',
        'Nhân vật trữ tình: gánh rau khuya; Đối tượng trữ tình: người con',
      ],
      correctIndex: 1,
      explanation:
        'Người TRỰC TIẾP cất tiếng bộc lộ cảm xúc là người con (xưng "con") → Nhân vật trữ tình. Người khơi nguồn cảm xúc biết ơn, xót thương là người mẹ → Đối tượng trữ tình. Tuyệt đối không đảo ngược hai khái niệm này.',
    },
    {
      id: 'qz-09',
      category: 'nhan-biet',
      subCategory: 'Nhân vật trữ tình ẩn mình',
      linkedLessonId: 'dang-06',
      context:
        'Sóng gợn tràng giang buồn điệp điệp,\nCon thuyền xuôi mái nước song song.\nThuyền về nước lại, sầu trăm ngả;\nCủi một cành khô lạc mấy dòng.',
      question: 'Trong khổ thơ không xuất hiện đại từ xưng hô trực tiếp như trên, nhân vật trữ tình được xác định như thế nào?',
      options: [
        'Không có nhân vật trữ tình',
        'Con thuyền và cành củi khô là nhân vật trữ tình',
        'Nhân vật trữ tình ẩn mình (chính là tác giả đứng ngắm cảnh sông dài mà bộc lộ nỗi sầu)',
        'Người lái đò trên sông',
      ],
      correctIndex: 2,
      explanation:
        'Khi bài thơ không xuất hiện đại từ xưng hô trực tiếp ("tôi, anh, em, con..."), nhân vật trữ tình ở dạng ẩn mình (chính là tác giả gửi gắm tâm trạng qua cảnh vật).',
    },
    {
      id: 'qz-10',
      category: 'nhan-biet',
      subCategory: 'Chỉ ra BPTT ở câu Nhận biết 0,5đ',
      linkedLessonId: 'dang-07',
      context:
        'Tuổi trẻ là ngọn gió đầu mùa, là trang giấy còn thơm mùi nắng mới, là khát vọng không chịu nằm yên sau ô cửa kính.',
      question: 'Nếu Câu 2 (0,5 điểm) hỏi "Chỉ ra biện pháp tu từ được sử dụng trong câu trên", cách viết nào đạt TRỌN 0,5đ?',
      options: [
        'Biện pháp tu từ so sánh và liệt kê.',
        'Biện pháp tu từ điệp cấu trúc "là..." kết hợp liệt kê ("ngọn gió đầu mùa", "trang giấy còn thơm mùi nắng mới", "khát vọng...") và so sánh ("Tuổi trẻ là...").',
        'Câu văn sử dụng nhiều hình ảnh đẹp làm tăng sức gợi hình, gợi cảm cho tuổi trẻ.',
        'Biện pháp tu từ nhân hóa vì tuổi trẻ biết khao khát.',
      ],
      correctIndex: 1,
      explanation:
        'Theo Dạng 7, câu Nhận biết BPTT (0,5đ) luôn chia 2 vế: gọi đúng tên BPTT (0,25đ) + trích dẫn cụm từ ngữ/hình ảnh nguyên văn trong ngoặc kép (0,25đ). Chỉ gọi tên mà không trích dẫn sẽ mất ngay 0,25đ.',
    },
    {
      id: 'qz-11',
      category: 'nhan-biet',
      subCategory: 'Xác định Luận đề (NLXH)',
      linkedLessonId: 'dang-08',
      context:
        'Nhan đề: "Đừng để thuật toán nghĩ thay bạn". Đoạn mở đầu bàn về việc người trẻ phụ thuộc quá mức vào công cụ gợi ý nội dung; đoạn kết khẳng định năng lực tự tư duy và phản biện độc lập là chiếc la bàn giữ vững bản lĩnh thời đại số.',
      question: 'Cách gọi tên Luận đề (vấn đề nghị luận) nào sau đây đạt chuẩn 0,5đ theo công thức Dạng 8?',
      options: [
        'Thuật toán.',
        'Vai trò của năng lực tư duy độc lập và phản biện đối với người trẻ trong thời đại số.',
        'Chép nguyên văn toàn bộ đoạn mở đầu và đoạn kết luận của văn bản.',
        'Tác hại của việc sử dụng điện thoại thông minh vào ban đêm.',
      ],
      correctIndex: 1,
      explanation:
        'Dạng 8 yêu cầu tổng hợp từ 3 vị trí vàng (nhan đề, câu đầu, câu kết) thành MỘT cụm danh từ khái quát nêu đúng trọng tâm — tránh quá cụt ngủn 1–2 chữ ("Thuật toán") hoặc chép lan man cả đoạn.',
    },
    {
      id: 'qz-12',
      category: 'nhan-biet',
      subCategory: 'Phân biệt Luận điểm – Lí lẽ – Bằng chứng',
      linkedLessonId: 'dang-09',
      context:
        '(1) Đọc sách sâu giúp con người rèn luyện khả năng tập trung bền bỉ. (2) Khác với những đoạn video ngắn kích thích tức thì, từng trang sách buộc não bộ phải chậm lại, kết nối dữ kiện và đối thoại với tác giả. (3) Theo khảo sát năm 2024 của Đại học Stanford, sinh viên duy trì thói quen đọc sách in 30 phút mỗi ngày cải thiện 28% khả năng phân tích văn bản phức tạp.',
      question: 'Nhận định nào phân loại CHÍNH XÁC ba câu (1), (2), (3) trong đoạn nghị luận trên?',
      options: [
        '(1) Bằng chứng – (2) Luận điểm – (3) Lí lẽ',
        '(1) Luận điểm – (2) Lí lẽ – (3) Bằng chứng',
        '(1) Lí lẽ – (2) Bằng chứng – (3) Luận điểm',
        '(1) Luận đề – (2) Bằng chứng – (3) Luận điểm',
      ],
      correctIndex: 1,
      explanation:
        'Câu (1) nêu nhận định chính của đoạn → Luận điểm; Câu (2) giải thích cơ chế "tại sao / như thế nào" → Lí lẽ; Câu (3) đưa nguồn khảo sát và số liệu cụ thể (Đại học Stanford, 2024, 28%) → Bằng chứng.',
    },
    {
      id: 'qz-13',
      category: 'nhan-biet',
      subCategory: '6 Thao tác lập luận',
      linkedLessonId: 'dang-10',
      context:
        'Nhiều người cho rằng thất bại đồng nghĩa với dấu chấm hết của tài năng. Thực tế đó là một quan niệm phiến diện và sai lầm, bởi lịch sử khoa học chứng minh hầu hết các phát minh lớn đều đi qua hàng trăm phép thử bất thành trước khi chạm tới chân lí.',
      question: 'Thao tác lập luận CHỦ YẾU được sử dụng trong đoạn văn trên là gì?',
      options: ['Giải thích', 'So sánh', 'Bác bỏ', 'Nghị luận'],
      correctIndex: 2,
      explanation:
        'Tác giả dẫn ra quan niệm sai lầm ("Nhiều người cho rằng..."), chỉ rõ đó là "quan niệm phiến diện và sai lầm" rồi dùng lí lẽ và thực tế để gạt bỏ → Thao tác lập luận Bác bỏ. (Lưu ý: "Nghị luận" là PTBĐ, không phải TTLL!).',
    },
    {
      id: 'qz-14',
      category: 'nhan-biet',
      subCategory: '6 Phương thức biểu đạt & Bẫy "chính/chủ yếu"',
      linkedLessonId: 'dang-10',
      context:
        'Đề thi cho một văn bản nghị luận xã hội bàn về giá trị của sự trung thực, trong đó tác giả có kể ngắn một câu chuyện về cậu bé trả lại ví tiền và bày tỏ niềm xúc động. Câu 1 hỏi: "Xác định phương thức biểu đạt chính của văn bản trên."',
      question: 'Thí sinh phải ghi đáp án như thế nào để KHÔNG bị mất điểm?',
      options: [
        'Nghị luận, tự sự và biểu cảm.',
        'Tự sự kết hợp biểu cảm.',
        'Nghị luận.',
        'Thuyết minh và nghị luận.',
      ],
      correctIndex: 2,
      explanation:
        'Nguyên tắc vàng Dạng 10: Hễ đề có từ khóa "chính" hoặc "chủ yếu", BẮT BUỘC chỉ ghi DUY NHẤT 1 đáp án. Văn bản NLXH lấy bàn luận, thuyết phục làm mục đích chủ đạo → chỉ ghi: Nghị luận.',
    },
    {
      id: 'qz-15',
      category: 'tieng-viet',
      subCategory: 'Nhận diện biện pháp Nói mỉa',
      vietnameseTopicId: 'noi-mia',
      context:
        'Ông chủ ấy quả là "rộng lượng": sau khi bắt nhân viên tăng ca suốt hai tuần không lương, ông hào phóng thưởng cho mỗi người một lời khen trong nhóm chat.',
      question: 'Biện pháp tu từ Tiếng Việt nổi bật nhất trong câu văn trên là gì?',
      options: [
        'Nghịch ngữ',
        'Nói mỉa',
        'Câu mơ hồ do từ đa nghĩa',
        'Lỗi logic dùng sai quan hệ từ',
      ],
      correctIndex: 1,
      explanation:
        'Từ khen đặt trong ngoặc kép ("rộng lượng") đi cùng từ "hào phóng" bề ngoài khen ngợi nhưng đặt cạnh hành vi bóc lột tăng ca không lương để châm biếm sự keo kiệt → Biện pháp tu từ Nói mỉa.',
    },
    {
      id: 'qz-16',
      category: 'tieng-viet',
      subCategory: 'Nhận diện biện pháp Nghịch ngữ',
      vietnameseTopicId: 'nghich-ngu',
      context:
        'Giữa thành phố triệu ánh đèn rực rỡ, nhiều người trẻ vẫn đang loay hoay trong một sự kết nối cô đơn trên màn hình điện thoại.',
      question: 'Cụm từ "sự kết nối cô đơn" sử dụng biện pháp tu từ nào trong Phụ lục 6?',
      options: [
        'Nói mỉa',
        'Lỗi logic mâu thuẫn ngữ nghĩa',
        'Nghịch ngữ',
        'Hoán dụ lấy bộ phận chỉ toàn thể',
      ],
      correctIndex: 2,
      explanation:
        '"Kết nối" (gắn kết, gần gũi) và "cô đơn" (lẻ loi, tách biệt) là hai yếu tố trái nghĩa được tác giả cố ý kết hợp trực tiếp trong cùng một cụm danh từ nhằm phơi bày nghịch lí đời sống số → Biện pháp tu từ Nghịch ngữ.',
    },
    {
      id: 'qz-17',
      category: 'tieng-viet',
      subCategory: 'Phân biệt Nói mỉa vs Nghịch ngữ',
      vietnameseTopicId: 'nghich-ngu',
      context:
        'So sánh hai ví dụ:\n(A) "Hạnh phúc của một tang gia" (Vũ Trọng Phụng).\n(B) "Đúng là một bậc trí thức mẫu mực: chưa đọc xong trang sách đã vội đăng bài giảng đạo lý khắp nơi."',
      question: 'Nhận định nào phân biệt CHÍNH XÁC biện pháp tu từ trong (A) và (B)?',
      options: [
        '(A) là Nói mỉa; (B) là Nghịch ngữ',
        '(A) là Nghịch ngữ (kết hợp hai yếu tố trái nghĩa trực tiếp trong cùng cụm từ); (B) là Nói mỉa (mượn lời khen bề mặt đối lập ngữ cảnh để châm biếm)',
        'Cả (A) và (B) đều là lỗi logic mâu thuẫn ngữ nghĩa cần sửa bỏ',
        'Cả (A) và (B) đều chỉ sử dụng biện pháp nói quá',
      ],
      correctIndex: 1,
      explanation:
        '(A) gộp hai yếu tố đối lập "hạnh phúc" >< "tang gia" trong cùng cụm danh từ → Nghịch ngữ. (B) mượn danh xưng khen ngợi "bậc trí thức mẫu mực" đặt cạnh ngữ cảnh lố bịch để châm biếm ngược lại → Nói mỉa.',
    },
    {
      id: 'qz-18',
      category: 'tieng-viet',
      subCategory: 'Lỗi logic (Bao hàm / bị bao hàm)',
      vietnameseTopicId: 'loi-logic',
      context:
        'Câu văn: "Nhà trường luôn chú trọng giáo dục kỹ năng sống cho học sinh lớp 12, học sinh THPT và thanh niên."',
      question: 'Câu trên mắc kiểu lỗi logic nào trong 4 kiểu lỗi trọng tâm?',
      options: [
        'Dùng sai quan hệ từ nhân quả',
        'Mâu thuẫn ngữ nghĩa giữa các vế câu',
        'Đánh đồng khái niệm bao hàm và bị bao hàm',
        'Liệt kê các khái niệm không cùng phạm trù tính cách và ngoại hình',
      ],
      correctIndex: 2,
      explanation:
        '"Học sinh lớp 12" nằm trong "học sinh THPT", và cả hai đều thuộc phạm vi "thanh niên"; đặt ngang hàng các cấp độ bao hàm – bị bao hàm như ba nhóm tách biệt gây lỗi logic bao hàm.',
    },
    {
      id: 'qz-19',
      category: 'tieng-viet',
      subCategory: 'Lỗi logic (Sai quan hệ từ)',
      vietnameseTopicId: 'loi-logic',
      context:
        'Câu văn: "Tuy các bạn trong lớp đã chuẩn bị kịch bản rất công phu nhưng buổi ngoại khóa diễn ra vô cùng thành công."',
      question: 'Câu văn trên mắc lỗi logic gì và cách sửa chuẩn xác nhất là gì?',
      options: [
        'Lỗi mơ hồ cấu trúc → Thêm dấu phẩy giữa hai vế.',
        'Lỗi dùng sai quan hệ từ (dùng "Tuy... nhưng..." cho quan hệ nhân quả) → Viết lại: "Vì (hoặc Nhờ) các bạn trong lớp đã chuẩn bị kịch bản rất công phu nên buổi ngoại khóa diễn ra vô cùng thành công."',
        'Lỗi bao hàm khái niệm → Bỏ cụm "trong lớp".',
        'Câu hoàn toàn đúng logic, không cần sửa.',
      ],
      correctIndex: 1,
      explanation:
        '"Chuẩn bị kịch bản rất công phu" là nguyên nhân thuận chiều dẫn đến kết quả "buổi ngoại khóa diễn ra vô cùng thành công". Dùng "Tuy... nhưng..." (tương phản) là sai quan hệ từ → phải đổi sang "Vì/Nhờ... nên..." và viết lại trọn câu.',
    },
    {
      id: 'qz-20',
      category: 'tieng-viet',
      subCategory: 'Lỗi câu mơ hồ (Cấu trúc ngữ pháp)',
      vietnameseTopicId: 'cau-mo-ho',
      context: 'Câu văn: "Bức thư của mẹ làm anh bật khóc."',
      question:
        'Vì sao câu văn trên có thể bị xem là câu mơ hồ về cấu trúc ngữ pháp khi đứng độc lập thiếu ngữ cảnh?',
      options: [
        'Vì từ "bật khóc" là từ đồng âm khác nghĩa',
        'Vì cụm "của mẹ" có thể hiểu theo 2 cách: bức thư DO mẹ viết gửi cho anh, hoặc bức thư viết VỀ mẹ (hoặc ai đó gửi cho mẹ)',
        'Vì câu thiếu thành phần chủ ngữ',
        'Vì câu dùng sai cặp quan hệ từ',
      ],
      correctIndex: 1,
      explanation:
        'Quan hệ từ "của" trong cấu trúc "bức thư của mẹ" thiếu tường minh về vai trò ngữ nghĩa (người viết thư vs người nhận/đối tượng của bức thư), tạo ra 2 cách hiểu → Cần sửa trọn câu (VD: "Bức thư do mẹ viết gửi lên thành phố làm anh bật khóc.").',
    },
  ],

  /* ==========================================================================
     2. BÀI TẬP TIẾNG VIỆT CHUYÊN SÂU — PHỦ ĐỦ 4 CHUYÊN ĐỀ (16 BÀI)
     ========================================================================== */
  errorFixExercises: [
    /* --- CHUYÊN ĐỀ 1: NÓI MỈA (4 bài) --- */
    {
      id: 'ef-nm-01',
      topicId: 'noi-mia',
      subType: 'Nói mỉa qua từ khen trong ngoặc kép',
      prompt:
        'Chỉ ra biểu hiện của biện pháp tu từ nói mỉa và phân tích ngắn gọn 3 tác dụng theo công thức Phụ lục 6.',
      faultySentence:
        'Anh ta đúng là một người bạn "tuyệt vời": lúc mình gặp khó khăn thì bặt vô âm tín, đến khi mình nhận thưởng lại xuất hiện sớm nhất để chụp ảnh chung.',
      hints: [
        'Tìm từ ngữ khen ngợi được đặt trong dấu ngoặc kép.',
        'Đối chiếu nghĩa bề mặt của lời khen với hành vi thực tế ở hai vế sau dấu hai chấm.',
        'Trình bày đủ: Chỉ ra + Tạo sắc thái châm biếm + Vạch trần bản chất + Thái độ tác giả.',
      ],
      checklistCriteria: [
        'Chỉ đúng từ nói mỉa "tuyệt vời" trong ngoặc kép.',
        'Nêu được sắc thái châm biếm, mỉa mai sâu cay.',
        'Chỉ rõ bản chất thực dụng, cơ hội, ích kỉ của nhân vật.',
        'Nêu rõ thái độ phê phán, không đồng tình của người viết.',
      ],
      modelAnswer:
        'Biện pháp tu từ nói mỉa thể hiện qua từ "tuyệt vời" đặt trong ngoặc kép. Cách nói này tạo sắc thái châm biếm, mỉa mai sâu cay, hài hước mà thấm thía; vạch trần bản chất thực dụng, cơ hội, "thấy sang bắt quàng làm họ" của người bạn giả tạo; qua đó thể hiện thái độ phê phán, khinh bỉ và không đồng tình của người viết.',
      analysis:
        'Giám khảo tách điểm rõ 4 ý (mỗi ý 0,25đ): gọi đúng + trích "tuyệt vời"; sắc thái châm biếm; vạch trần thói cơ hội; thái độ phê phán.',
    },
    {
      id: 'ef-nm-02',
      topicId: 'noi-mia',
      subType: 'Nói mỉa bằng giọng trang trọng đặt cạnh ngữ cảnh lố bịch',
      prompt:
        'Xác định dấu hiệu nói mỉa không dùng ngoặc kép trong câu văn sau và viết đoạn phân tích hoàn chỉnh theo công thức.',
      faultySentence:
        'Vị khách quý ung dung vứt vỏ lon nước xuống bãi cỏ xanh mướt của công viên rồi trịnh trọng bình luận về ý thức giữ gìn môi trường của giới trẻ hôm nay.',
      hints: [
        'Chú ý các từ ngữ mang sắc thái tôn kính, trang trọng ("Vị khách quý", "ung dung", "trịnh trọng").',
        'Đặt các từ ấy cạnh hành vi xả rác bừa bãi để thấy sự mỉa mai.',
      ],
      checklistCriteria: [
        'Trích đúng chuỗi từ ngữ trang trọng ("Vị khách quý", "ung dung", "trịnh trọng").',
        'Chỉ ra sự đối lập giữa lời giảng đạo đức và hành vi xả rác.',
        'Nêu đủ tác dụng châm biếm, vạch trần thói đạo đức giả và thái độ phê phán.',
      ],
      modelAnswer:
        'Biện pháp nói mỉa được thể hiện qua các từ ngữ trang trọng, tôn vinh quá mức ("Vị khách quý", "ung dung", "trịnh trọng") đặt cạnh hành vi xả rác xuống bãi cỏ công viên. Biện pháp này tạo giọng điệu châm biếm sắc sảo, hài hước mà thấm thía; vạch trần bản chất đạo đức giả, thói "nói hay làm dở" và sự thiếu ý thức cộng đồng của nhân vật; qua đó thể hiện thái độ phê phán, mỉa mai sâu cay của tác giả.',
      analysis:
        'Đề thi TP.HCM thường không đặt ngoặc kép sẵn để thử thách khả năng đọc hiểu ngữ cảnh. Cần quét các tính từ/danh xưng tôn kính đứng cạnh hành vi xấu.',
    },
    {
      id: 'ef-nm-03',
      topicId: 'noi-mia',
      subType: 'Nói mỉa trong nghị luận xã hội hiện đại',
      prompt:
        'Chỉ ra biện pháp nói mỉa trong câu văn nghị luận dưới đây và phân tích hiệu quả biểu đạt.',
      faultySentence:
        'Không ít "chuyên gia" mạng xã hội chỉ mất ba mươi giây xem một đoạn clip cắt ghép đã đủ tự tin mở phiên tòa đạo đức phán xét cả một gia đình.',
      hints: [
        'Tín hiệu hình thức: danh xưng trong ngoặc kép và cụm từ "đủ tự tin mở phiên tòa đạo đức".',
        'Liên hệ vấn đề bạo lực mạng và tâm lí phán xét vội vàng.',
      ],
      checklistCriteria: [
        'Trích dẫn đúng cụm "chuyên gia" (và ngữ cảnh "mở phiên tòa đạo đức").',
        'Nêu rõ sắc thái châm biếm, mỉa mai sâu cay.',
        'Làm rõ đối tượng bị vạch trần: thói phán xét hồ đồ, thiếu kiểm chứng trên mạng xã hội.',
        'Nêu rõ thái độ phê phán, cảnh tỉnh của tác giả.',
      ],
      modelAnswer:
        'Biện pháp nói mỉa thể hiện qua danh xưng "chuyên gia" đặt trong ngoặc kép cùng cụm "đủ tự tin mở phiên tòa đạo đức". Cách diễn đạt ấy tạo sắc thái châm biếm sâu cay, làm tăng sức công phá cho lập luận; vạch trần sự nông cạn, hồ đồ và thói thích phán xét vô căn cứ của một bộ phận người dùng mạng xã hội; đồng thời thể hiện thái độ phê phán gay gắt, cảnh tỉnh người đọc về văn hóa tiếp nhận thông tin.',
      analysis:
        'Khi nói mỉa xuất hiện trong văn bản NLXH, nhớ nhấn thêm hiệu quả "tăng sức sắc bén, thuyết phục cho lập luận" bên cạnh 3 tác dụng cốt lõi.',
    },
    {
      id: 'ef-nm-04',
      topicId: 'noi-mia',
      subType: 'Nói mỉa trong bối cảnh học đường – đời sống',
      prompt:
        'Phân tích biện pháp nói mỉa trong câu sau theo đầy đủ 4 bước (Chỉ ra + 3 tác dụng).',
      faultySentence:
        'Tinh thần "làm việc nhóm" của cậu ấy thật đáng khâm phục: giao phần việc từ đầu tuần, đến sát giờ thuyết trình cậu mới nhắn tin hỏi nhóm mình làm đề tài gì.',
      hints: [
        'Chú ý cả cụm trong ngoặc kép ("làm việc nhóm") lẫn lời khen bề mặt ("thật đáng khâm phục").',
        'Chỉ ra bản chất vô trách nhiệm, ỷ lại ẩn sau lời khen ngược.',
      ],
      checklistCriteria: [
        'Chỉ đúng cụm "làm việc nhóm" và lời khen ngược "thật đáng khâm phục".',
        'Nêu được giọng điệu hài hước mà châm biếm sâu cay.',
        'Vạch trần thói ỷ lại, thiếu trách nhiệm trong học tập tập thể.',
        'Thể hiện thái độ phê phán, không đồng tình của người nói.',
      ],
      modelAnswer:
        'Biện pháp nói mỉa thể hiện qua cụm từ "làm việc nhóm" đặt trong ngoặc kép kết hợp lời khen ngược "thật đáng khâm phục". Cách nói này tạo sắc thái hài hước mà châm biếm, mỉa mai thấm thía; vạch trần thái độ thờ ơ, vô trách nhiệm và thói ỷ lại vào công sức tập thể của nhân vật; qua đó bày tỏ thái độ phê phán, không đồng tình của người viết.',
      analysis:
        'Chỉ rõ cả từ trong ngoặc kép lẫn cụm khen đi kèm ("thật đáng khâm phục") cho thấy độ nhạy bén ngôn ngữ rất cao.',
    },

    /* --- CHUYÊN ĐỀ 2: NGHỊCH NGỮ (4 bài) --- */
    {
      id: 'ef-nn-01',
      topicId: 'nghich-ngu',
      subType: 'Nghịch ngữ trong văn xuôi trào phúng',
      prompt:
        'Chỉ ra cụm nghịch ngữ (tách rõ cặp yếu tố đối lập A – B) và nêu 3 tác dụng theo công thức Phụ lục 6.',
      faultySentence:
        'Buổi lễ trao giải khép lại bằng những tràng pháo tay vỡ òa, nhưng ai tinh ý cũng thấy đó là một chiến thắng thảm hại của sự giả dối.',
      hints: [
        'Tìm cụm danh từ ghép trực tiếp hai yếu tố trái nghĩa nhau.',
        'Tách rõ yếu tố A ("chiến thắng") và yếu tố B ("thảm hại").',
        'Áp dụng đủ 3 tác dụng: bất ngờ nhận thức + nghịch lí hiện thực + thái độ tác giả.',
      ],
      checklistCriteria: [
        'Chỉ đúng cụm nghịch ngữ "chiến thắng thảm hại" và tách rõ cặp đối lập A–B.',
        'Nêu tác dụng gây ấn tượng mạnh, bất ngờ nhận thức, kích thích suy ngẫm.',
        'Phân tích nghịch lí: thắng bề ngoài bằng gian dối nhưng thực chất đánh mất danh dự, đạo đức.',
        'Nêu thái độ châm biếm sắc bén, phê phán của tác giả.',
      ],
      modelAnswer:
        'Biện pháp tu từ nghịch ngữ nằm ở cụm từ "chiến thắng thảm hại" (kết hợp hai yếu tố đối lập là "chiến thắng" – đạt được thành quả vẻ vang và "thảm hại" – thất bại ê chề, đáng thương). Biện pháp này tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức, kích thích sự suy ngẫm; làm nổi bật nghịch lí trớ trêu của thứ thành công xây trên sự giả dối — thắng về danh nghĩa nhưng bại hoàn toàn về nhân cách; qua đó thể hiện thái độ châm biếm sắc bén, phê phán sâu sắc của tác giả.',
      analysis:
        'Luôn nhớ mở ngoặc tách rõ 2 cực đối lập A và B ngay câu Chỉ ra để lấy trọn 0,25đ lớp 1.',
    },
    {
      id: 'ef-nn-02',
      topicId: 'nghich-ngu',
      subType: 'Nghịch ngữ trong thơ hiện đại / tâm trạng',
      prompt:
        'Phân tích biện pháp tu từ nghịch ngữ trong dòng thơ sau theo đầy đủ công thức.',
      faultySentence:
        'Đêm thành phố chật ních ánh đèn, mà lòng người nghe rõ tiếng im lặng gào thét giữa những ô cửa đóng kín.',
      hints: [
        'Cụm nghịch ngữ kinh điển nằm ở sự kết hợp giữa trạng thái không âm thanh và âm thanh dữ dội.',
        'Gắn với trạng thái cô đơn, dồn nén nội tâm của con người đô thị hiện đại.',
      ],
      checklistCriteria: [
        'Chỉ đúng cụm "tiếng im lặng gào thét" (đối lập giữa "im lặng" và "tiếng... gào thét").',
        'Nêu tác dụng tạo ấn tượng mạnh, bất ngờ nhận thức, giàu sức ám ảnh.',
        'Làm nổi bật nghịch lí tâm trạng cô đơn, bức bối dữ dội ẩn sau vẻ ngoài yên ắng.',
        'Thể hiện thái độ xót xa, đồng cảm, chiêm nghiệm sâu sắc của tác giả.',
      ],
      modelAnswer:
        'Biện pháp nghịch ngữ nằm ở cụm từ "tiếng im lặng gào thét" (kết hợp hai yếu tố trái ngược nhau là "im lặng" – vắng bóng âm thanh và "gào thét" – âm thanh dữ dội, xé lòng). Cách kết hợp này tạo ấn tượng thẩm mĩ mạnh mẽ, gây bất ngờ về nhận thức và kích thích suy ngẫm sâu sắc; làm nổi bật nghịch lí tâm trạng cô đơn tột cùng, những giằng xé nội tâm dữ dội ẩn sau vỏ bọc tĩnh lặng của con người đô thị; qua đó thể hiện nỗi xót xa, thấu cảm và chiêm nghiệm sâu sắc của nhà thơ.',
      analysis:
        'Với nghịch ngữ trong thơ trữ tình, thái độ tác giả thường là "xót xa, đồng cảm, chiêm nghiệm sâu sắc" thay vì "châm biếm".',
    },
    {
      id: 'ef-nn-03',
      topicId: 'nghich-ngu',
      subType: 'Nghịch ngữ trong văn bản nghị luận xã hội',
      prompt:
        'Chỉ ra và phân tích tác dụng của biện pháp tu từ nghịch ngữ trong câu nghị luận sau.',
      faultySentence:
        'Chạy đua theo những trào lưu ảo trên mạng đôi khi chỉ đem lại cho người trẻ một sự đủ đầy trống rỗng.',
      hints: [
        'Xác định cặp tính từ đối lập đứng liền kề nhau ở cuối câu.',
        'Giải mã tầng nghĩa sâu: dư thừa lượt thích/vật chất bề ngoài nhưng nghèo nàn giá trị tinh thần bên trong.',
      ],
      checklistCriteria: [
        'Chỉ đúng cụm "sự đủ đầy trống rỗng" (đối lập "đủ đầy" >< "trống rỗng").',
        'Nêu tác dụng gây bất ngờ nhận thức, kích thích suy ngẫm.',
        'Phân tích nghịch lí: dồi dào giá trị ảo bề ngoài nhưng rỗng tuếch về đời sống nội tâm.',
        'Nêu thái độ tỉnh táo, chiêm nghiệm sâu sắc và lời cảnh tỉnh của tác giả.',
      ],
      modelAnswer:
        'Biện pháp nghịch ngữ nằm ở cụm từ "sự đủ đầy trống rỗng" (kết hợp trực tiếp hai yếu tố đối lập là "đủ đầy" – tràn ngập, dư dả và "trống rỗng" – hư vô, thiếu vắng). Cách kết hợp này tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức và buộc người đọc phải dừng lại suy ngẫm; làm nổi bật nghịch lí đáng buồn của lối sống chạy theo hào quang ảo — dồi dào lượt tương tác, vật chất bên ngoài nhưng lại cạn kiệt ý nghĩa và bình an bên trong; qua đó thể hiện thái độ chiêm nghiệm sâu sắc, cảnh tỉnh người trẻ của tác giả.',
      analysis:
        'Nghịch ngữ rất hay xuất hiện ở Câu 3 trong đề NLXH (Phụ lục 6) để kiểm tra khả năng đọc sâu lớp nghĩa triết lí.',
    },
    {
      id: 'ef-nn-04',
      topicId: 'nghich-ngu',
      subType: 'Nghịch ngữ tôn vinh phẩm giá nhân văn',
      prompt:
        'Xác định nghịch ngữ trong câu văn sau và phân tích đầy đủ hiệu quả nghệ thuật, nội dung.',
      faultySentence:
        'Dù bàn tay trắng trơn giữa mùa đông giá rét, cụ già nhường tấm áo ấm cuối cùng cho em nhỏ ấy vẫn là kẻ ăn mày giàu có nhất góc phố.',
      hints: [
        'Nhận diện cụm nghịch ngữ kinh điển "kẻ ăn mày giàu có".',
        'Đối chiếu hai thước đo giàu – nghèo: vật chất bề ngoài >< lòng nhân hậu bên trong.',
      ],
      checklistCriteria: [
        'Chỉ đúng cụm "kẻ ăn mày giàu có" và tách cặp đối lập "kẻ ăn mày" >< "giàu có".',
        'Nêu tác dụng tạo ấn tượng mạnh, gây bất ngờ về nhận thức.',
        'Khẳng định nghịch lí nhân văn: nghèo vật chất nhưng giàu có về lòng nhân ái và phẩm giá.',
        'Thể hiện thái độ trân trọng, ngợi ca và chiêm nghiệm sâu sắc của tác giả.',
      ],
      modelAnswer:
        'Biện pháp nghịch ngữ nằm ở cụm từ "kẻ ăn mày giàu có" (kết hợp hai yếu tố trái ngược là "kẻ ăn mày" – tận cùng thiếu thốn vật chất và "giàu có" – dư dả, sung túc). Cách diễn đạt này tạo ấn tượng mạnh mẽ, gây bất ngờ nhận thức và kích thích suy ngẫm; làm nổi bật nghịch lí nhân văn sâu sắc rằng sự giàu có đích thực không đo bằng tiền bạc mà đo bằng tấm lòng nhân ái, biết sẻ chia; qua đó thể hiện thái độ trân trọng, ngợi ca và chiêm nghiệm sâu sắc của tác giả.',
      analysis:
        'Thuộc lòng 5 cụm nghịch ngữ kinh điển trong cẩm nang gốc sẽ giúp bạn phản xạ nhận diện trong chưa đầy 5 giây.',
    },

    /* --- CHUYÊN ĐỀ 3: LỖI LOGIC VÀ CÁCH SỬA (4 bài phủ đủ 4 kiểu) --- */
    {
      id: 'ef-ll-01',
      topicId: 'loi-logic',
      subType: 'Kiểu 1 — Đánh đồng khái niệm bao hàm và bị bao hàm',
      prompt:
        'Chỉ rõ kiểu lỗi logic trong câu văn sau và viết lại TRỌN VẸN câu mới đã sửa hợp logic.',
      faultySentence:
        'Trong đợt quyên góp sách cũ, các bạn học sinh, đoàn viên và thanh niên toàn quận đã gửi tặng hơn năm nghìn bản sách.',
      hints: [
        'Kiểm tra quan hệ giữa "học sinh (THPT), đoàn viên" với "thanh niên".',
        'Bắt buộc viết lại trọn vẹn cả câu mới (có thể thêm từ "khác" hoặc sắp xếp lại quan hệ bao hàm).',
      ],
      checklistCriteria: [
        'Gọi đúng tên lỗi: đánh đồng khái niệm bao hàm và bị bao hàm.',
        'Giải thích ngắn gọn: học sinh THPT và đoàn viên vốn thuộc tập hợp bao hàm "thanh niên".',
        'Viết lại TRỌN VẸN cả câu mới đúng ngữ pháp và hợp logic.',
      ],
      modelAnswer:
        'Lỗi logic: Câu mắc lỗi đánh đồng khái niệm bao hàm và bị bao hàm vì "học sinh (THPT), đoàn viên" vốn là bộ phận nằm trong khái niệm rộng "thanh niên", không thể liệt kê ngang hàng.\nCâu sửa hoàn chỉnh: Trong đợt quyên góp sách cũ, các bạn học sinh, đoàn viên và các tầng lớp thanh niên khác toàn quận đã gửi tặng hơn năm nghìn bản sách.',
      analysis:
        'Tuyệt đối không viết tắt "Thêm chữ khác sau thanh niên". Giám khảo chỉ chấm 0,50đ phần sửa khi câu mới được viết trọn vẹn.',
    },
    {
      id: 'ef-ll-02',
      topicId: 'loi-logic',
      subType: 'Kiểu 2 — Liệt kê các khái niệm không cùng phạm trù',
      prompt:
        'Phát hiện lỗi logic trong câu văn dưới đây, giải thích ngắn gọn và viết lại TRỌN VẸN câu đúng.',
      faultySentence:
        'Nhân vật chính trong truyện ngắn ấy hiện lên là một cô gái kiên cường, nhân hậu, biết hi sinh và cao một mét sáu lăm.',
      hints: [
        'Quan sát 4 yếu tố trong chuỗi liệt kê: 3 yếu tố đầu thuộc phạm trù nào, yếu tố cuối thuộc phạm trù nào?',
        'Tách yếu tố ngoại hình ra khỏi chuỗi liệt kê phẩm chất tính cách rồi viết lại nguyên câu.',
      ],
      checklistCriteria: [
        'Gọi đúng tên lỗi: liệt kê các khái niệm không cùng phạm trù.',
        'Chỉ rõ: "kiên cường, nhân hậu, biết hi sinh" thuộc phẩm chất tính cách, còn "cao một mét sáu lăm" thuộc đặc điểm ngoại hình.',
        'Viết lại TRỌN VẸN câu mới tách rõ hai phạm trù (hoặc thống nhất cùng một phạm trù).',
      ],
      modelAnswer:
        'Lỗi logic: Câu mắc lỗi liệt kê các khái niệm không cùng phạm trù vì đặt chung phẩm chất tính cách ("kiên cường, nhân hậu, biết hi sinh") với đặc điểm ngoại hình ("cao một mét sáu lăm") trong cùng một chuỗi liệt kê.\nCâu sửa hoàn chỉnh: Nhân vật chính trong truyện ngắn ấy là một cô gái cao một mét sáu lăm, đồng thời mang vẻ đẹp tâm hồn kiên cường, nhân hậu và giàu đức hi sinh.',
      analysis:
        'Cách sửa giữ nguyên toàn bộ thông tin gốc nhưng tách vế ngoại hình và vế phẩm chất là cách sửa tinh tế, an toàn điểm nhất.',
    },
    {
      id: 'ef-ll-03',
      topicId: 'loi-logic',
      subType: 'Kiểu 3 — Mâu thuẫn ngữ nghĩa giữa các vế câu',
      prompt:
        'Chỉ ra lỗi logic trong câu sau và viết lại TRỌN VẸN câu mới đảm bảo mạch thông tin nhất quán.',
      faultySentence:
        'Tất cả thành viên câu lạc bộ đều nhất trí phương án tổ chức trại sáng tác vào chủ nhật, nhưng do quá nửa số bạn không đồng tình nên kế hoạch phải hoãn lại.',
      hints: [
        'So sánh lượng từ ở vế 1 ("Tất cả... đều nhất trí") với dữ kiện ở vế 2 ("quá nửa số bạn không đồng tình").',
        'Điều chỉnh lại một trong hai vế để thông tin không tự phủ định lẫn nhau.',
      ],
      checklistCriteria: [
        'Gọi đúng tên lỗi: mâu thuẫn ngữ nghĩa giữa các vế câu.',
        'Giải thích rõ sự phủ định giữa "tất cả đều nhất trí" và "quá nửa không đồng tình".',
        'Viết lại TRỌN VẸN câu mới có lượng từ và kết quả thống nhất.',
      ],
      modelAnswer:
        'Lỗi logic: Câu mắc lỗi mâu thuẫn ngữ nghĩa giữa các vế câu vì vế đầu khẳng định "tất cả thành viên đều nhất trí" nhưng vế sau lại nêu "quá nửa số bạn không đồng tình".\nCâu sửa hoàn chỉnh: Ban đầu nhiều thành viên câu lạc bộ ủng hộ phương án tổ chức trại sáng tác vào chủ nhật, nhưng sau khi bàn bạc lại, do quá nửa số bạn không thể sắp xếp thời gian nên kế hoạch phải hoãn lại.',
      analysis:
        'Mỗi khi thấy các từ tuyệt đối như "tất cả", "mọi người", "hoàn toàn", "không ai", hãy kiểm tra ngay vế sau xem có bị mâu thuẫn lượng từ không.',
    },
    {
      id: 'ef-ll-04',
      topicId: 'loi-logic',
      subType: 'Kiểu 4 — Dùng sai quan hệ từ (nhân quả / tương phản)',
      prompt:
        'Xác định lỗi logic trong câu nghị luận sau và viết lại TRỌN VẸN câu mới đúng quan hệ lập luận.',
      faultySentence:
        'Tuy người trẻ ngày nay được tiếp cận kho tri thức nhân loại chỉ qua một cú nhấp chuột nhưng cơ hội tự học mở rộng chưa từng có.',
      hints: [
        'Xét quan hệ thực tế giữa hai vế: thuận chiều (nguyên nhân → kết quả) hay trái chiều (tương phản)?',
        'Thay cặp quan hệ từ sai bằng cặp quan hệ từ tương ứng và chép lại trọn câu.',
      ],
      checklistCriteria: [
        'Gọi đúng tên lỗi: dùng sai quan hệ từ.',
        'Giải thích: hai vế có quan hệ nhân quả thuận chiều nhưng câu lại dùng cặp quan hệ từ tương phản "Tuy... nhưng...".',
        'Viết lại TRỌN VẸN câu mới với cặp "Vì... nên..." hoặc "Nhờ... nên...".',
      ],
      modelAnswer:
        'Lỗi logic: Câu mắc lỗi dùng sai quan hệ từ vì hai vế biểu thị quan hệ nguyên nhân – kết quả thuận chiều nhưng lại dùng cặp quan hệ từ tương phản "Tuy... nhưng...".\nCâu sửa hoàn chỉnh: Nhờ được tiếp cận kho tri thức nhân loại chỉ qua một cú nhấp chuột nên cơ hội tự học của người trẻ ngày nay mở rộng chưa từng có.',
      analysis:
        'Đề NLXH rất hay gài bẫy cặp "Tuy... nhưng..." cho câu nhân quả hoặc "Vì... nên..." cho câu tương phản — đọc chậm hai vế là phát hiện ngay.',
    },

    /* --- CHUYÊN ĐỀ 4: LỖI CÂU MƠ HỒ VÀ CÁCH SỬA (4 bài phủ đủ 2 kiểu) --- */
    {
      id: 'ef-mh-01',
      topicId: 'cau-mo-ho',
      subType: 'Kiểu 1 — Mơ hồ do cấu trúc ngữ pháp (quan hệ từ "của")',
      prompt:
        'Chỉ ra nguyên nhân gây mơ hồ, tách rõ 2 cách hiểu và viết lại TRỌN VẸN câu mới chỉ còn 1 nghĩa duy nhất.',
      faultySentence: 'Bài phê bình của nhà văn trẻ ấy gây tranh luận sôi nổi suốt tuần qua.',
      hints: [
        'Chú ý cụm danh từ "Bài phê bình của nhà văn trẻ ấy" có thể hiểu hai vai trò khác nhau cho nhà văn trẻ.',
        'Viết rõ Cách hiểu 1 (tác giả bài viết) vs Cách hiểu 2 (đối tượng bị phê bình).',
        'Viết lại trọn câu bằng cách thay "của" bằng "do... viết" hoặc "viết về...".',
      ],
      checklistCriteria: [
        'Chỉ đúng nguyên nhân: mơ hồ do cấu trúc ngữ pháp ở cụm "của nhà văn trẻ ấy".',
        'Tách rõ Cách hiểu 1 và Cách hiểu 2.',
        'Viết lại TRỌN VẸN câu mới chỉ còn duy nhất 1 nghĩa tường minh.',
      ],
      modelAnswer:
        'Nguyên nhân: Câu mắc lỗi mơ hồ do cấu trúc ngữ pháp ở cụm "Bài phê bình của nhà văn trẻ ấy", tạo ra 2 cách hiểu:\n- Cách hiểu 1: Bài phê bình do chính nhà văn trẻ ấy chấp bút đã gây tranh luận sôi nổi.\n- Cách hiểu 2: Bài phê bình của người khác viết về tác phẩm của nhà văn trẻ ấy gây tranh luận sôi nổi.\nCâu sửa hoàn chỉnh (chốt 1 nghĩa): Bài phê bình do nhà văn trẻ ấy viết đã gây tranh luận sôi nổi suốt tuần qua.',
      analysis:
        'Cấu trúc "[Danh từ chỉ sản phẩm tinh thần] + của + [Tên người]" (bức ảnh của Lan, bài phê bình của X, cuốn sách của Y) là mẫu câu mơ hồ cấu trúc kinh điển.',
    },
    {
      id: 'ef-mh-02',
      topicId: 'cau-mo-ho',
      subType: 'Kiểu 1 — Mơ hồ do cấu trúc ngữ pháp (phạm vi bổ nghĩa)',
      prompt:
        'Bóc tách 2 cách hiểu của câu mơ hồ sau và viết lại TRỌN VẸN một câu tường minh.',
      faultySentence: 'Ban tổ chức chỉ trao giấy chứng nhận cho học sinh và giáo viên đạt giải Nhất.',
      hints: [
        'Cụm định ngữ "đạt giải Nhất" đang đứng sau tổ hợp "học sinh và giáo viên".',
        'Hỏi thử: chỉ "giáo viên đạt giải Nhất" hay cả "học sinh" lẫn "giáo viên" đều phải đạt giải Nhất?',
      ],
      checklistCriteria: [
        'Chỉ rõ nguyên nhân mơ hồ cấu trúc ngữ pháp ở phạm vi bổ nghĩa của cụm "đạt giải Nhất".',
        'Tách rạch ròi Cách hiểu 1 và Cách hiểu 2.',
        'Viết lại TRỌN VẸN câu đã sửa chỉ còn 1 nghĩa duy nhất.',
      ],
      modelAnswer:
        'Nguyên nhân: Câu bị mơ hồ do cấu trúc ngữ pháp vì không rõ định ngữ "đạt giải Nhất" bổ nghĩa cho cả "học sinh và giáo viên" hay chỉ riêng "giáo viên", dẫn đến 2 cách hiểu:\n- Cách hiểu 1: Ban tổ chức trao giấy chứng nhận cho cả học sinh đạt giải Nhất và giáo viên đạt giải Nhất.\n- Cách hiểu 2: Ban tổ chức trao giấy chứng nhận cho tất cả học sinh tham dự và những giáo viên đạt giải Nhất.\nCâu sửa hoàn chỉnh (chốt 1 nghĩa): Ban tổ chức chỉ trao giấy chứng nhận cho những học sinh đạt giải Nhất và các giáo viên đạt giải Nhất.',
      analysis:
        'Lặp lại định ngữ hoặc đảo trật tự danh từ là cách triệt tiêu mơ hồ phạm vi bổ nghĩa hiệu quả nhất.',
    },
    {
      id: 'ef-mh-03',
      topicId: 'cau-mo-ho',
      subType: 'Kiểu 2 — Mơ hồ do từ đa nghĩa / đồng âm thiếu ngữ cảnh',
      prompt:
        'Chỉ ra nguyên nhân mơ hồ, nêu đủ 2 cách hiểu và viết lại TRỌN VẸN câu mới chỉ còn 1 nghĩa.',
      faultySentence: 'Bác ấy vừa mới mua hai cân đường.',
      hints: [
        'Chú ý từ đồng âm "cân": vừa có thể là đơn vị đo khối lượng (ki-lô-gam), vừa có thể là danh từ chỉ dụng cụ dùng để cân.',
        'Đặt hai cách hiểu cạnh nhau ("hai ki-lô-gam đường" vs "hai chiếc cân dùng cân đường"), sau đó thay từ đơn nghĩa và thêm ngữ cảnh để chốt 1 nghĩa duy nhất.',
      ],
      checklistCriteria: [
        'Chỉ rõ nguyên nhân mơ hồ do từ đồng âm / đa nghĩa "cân" thiếu ngữ cảnh (hoặc cấu trúc cụm "hai cân đường").',
        'Tách rõ Cách hiểu 1 và Cách hiểu 2.',
        'Viết lại TRỌN VẸN câu mới chỉ còn 1 nghĩa duy nhất.',
      ],
      modelAnswer:
        'Nguyên nhân: Câu bị mơ hồ do từ đồng âm "cân" (đơn vị khối lượng ki-lô-gam vs dụng cụ đo trọng lượng) đặt trong câu ngắn thiếu ngữ cảnh, tạo ra 2 cách hiểu:\n- Cách hiểu 1: Bác ấy vừa mua hai ki-lô-gam đường (đường ăn).\n- Cách hiểu 2: Bác ấy vừa mua hai chiếc cân chuyên dùng để cân đường.\nCâu sửa hoàn chỉnh (chốt 1 nghĩa): Bác ấy vừa mới mua hai ki-lô-gam đường trắng để nấu chè.',
      analysis:
        'Với từ đồng âm/đa nghĩa ("cân", "đá", "ngân hàng", "bạc", "lợi"), thay bằng từ đơn nghĩa ("ki-lô-gam") và thêm ngữ cảnh ("để nấu chè") sẽ khóa chặt 100% một nghĩa.',
    },
    {
      id: 'ef-mh-04',
      topicId: 'cau-mo-ho',
      subType: 'Kiểu 2 — Mơ hồ do từ đa nghĩa thiếu ngữ cảnh',
      prompt:
        'Giải thích sự mơ hồ trong câu sau bằng cách tách 2 cách hiểu và viết lại TRỌN VẸN câu mới rõ nghĩa.',
      faultySentence: 'Cửa hàng này bán rất nhiều bạc.',
      hints: [
        'Xem xét các nghĩa khác nhau của từ "bạc" (kim loại quý/trang sức bạc vs tiền bạc giả/vàng mã, hoặc "đồ trang sức bằng bạc").',
        'Bổ sung định ngữ và ngữ cảnh cụ thể để câu chỉ còn một nghĩa tường minh.',
      ],
      checklistCriteria: [
        'Chỉ đúng nguyên nhân mơ hồ do từ đa nghĩa/đồng âm "bạc" thiếu ngữ cảnh.',
        'Nêu rõ Cách hiểu 1 và Cách hiểu 2.',
        'Viết lại TRỌN VẸN câu mới chốt duy nhất 1 nghĩa.',
      ],
      modelAnswer:
        'Nguyên nhân: Câu bị mơ hồ do từ "bạc" có nhiều nghĩa và cách dùng khác nhau khi đứng độc lập thiếu ngữ cảnh, dẫn đến 2 cách hiểu:\n- Cách hiểu 1: Cửa hàng này kinh doanh rất nhiều đồ trang sức làm bằng kim loại bạc.\n- Cách hiểu 2: Cửa hàng này bán rất nhiều tiền vàng mã (vàng bạc đốt cúng) hoặc linh kiện bạc đạn cơ khí.\nCâu sửa hoàn chỉnh (chốt 1 nghĩa): Cửa hàng này chuyên bán rất nhiều mẫu dây chuyền và nhẫn làm bằng bạc nguyên chất.',
      analysis:
        'Khi sửa câu mơ hồ do từ đa nghĩa, luôn ưu tiên bổ sung danh từ trung tâm cụ thể ("dây chuyền và nhẫn làm bằng bạc nguyên chất") thay vì giữ nguyên từ ngắn dễ gây hiểu lầm.',
    },
  ],

  /* ==========================================================================
     3. XƯỞNG LUYỆN VIẾT CÂU 5 ĐỘC LẬP — 6 ĐỀ (2 ĐỀ/DẠNG CHO D18, D19, D20)
     ========================================================================== */
  essayPrompts: [
    /* --- DẠNG 18 — ĐỀ 1 (Đồng tình một phần với nhận định tuyệt đối) --- */
    {
      id: 'es-01',
      lessonId: 'dang-18',
      title: 'Tư duy độc lập và việc ghi nhớ kiến thức trong kỷ nguyên AI',
      excerpt:
        'Trước sự bùng nổ của trí tuệ nhân tạo có thể tra cứu mọi dữ kiện trong tích tắc, có ý kiến cho rằng: "Trong thời đại AI, việc tự ghi nhớ kiến thức nền tảng đã trở nên hoàn toàn thừa thãi."',
      prompt:
        'Anh/Chị có đồng tình với ý kiến "Trong thời đại AI, việc tự ghi nhớ kiến thức nền tảng đã trở nên hoàn toàn thừa thãi" không? Vì sao? (Trình bày khoảng 10–12 dòng).',
      targetLines: [10, 12],
      rubricSteps: [
        {
          id: 'es01-s1',
          label: 'Bước 1 — Khẳng định rõ quan điểm',
          points: 0.25,
          guide: 'Chốt lập trường dứt khoát ngay câu đầu tiên (khuyên dùng "không đồng tình" hoặc "chỉ đồng tình một phần rất nhỏ / không đồng tình với từ hoàn toàn thừa thãi").',
          keywords: ['không đồng tình', 'đồng tình một phần', 'kiến thức nền tảng'],
        },
        {
          id: 'es01-s2',
          label: 'Bước 2 — Lí giải chiều chính (2 lí lẽ độc lập)',
          points: 0.75,
          guide: 'Đưa ít nhất 2 lí lẽ thuyết phục chứng minh vai trò không thể thay thế của kiến thức nền trong bộ nhớ con người (làm gốc cho tư duy phản biện & kiểm chứng thông tin AI).',
          keywords: ['Thứ nhất', 'Thứ hai', 'tư duy phản biện', 'kiểm chứng'],
        },
        {
          id: 'es01-s3',
          label: 'Bước 3 — Mở rộng / Phản đề nhẹ',
          points: 0.5,
          guide: 'Nhìn đa chiều: thừa nhận sự thay đổi cách học (không cần học vẹt máy móc số liệu vụn vặt, biết tận dụng AI như trợ lí) để lập luận cân bằng, tránh bảo thủ.',
          keywords: ['Tuy nhiên', 'học vẹt', 'trợ lí', 'cân bằng'],
        },
        {
          id: 'es01-s4',
          label: 'Bước 4 — Liên hệ bản thân & hành động cụ thể',
          points: 0.5,
          guide: 'Chốt 1–2 hành động thiết thực của học sinh lớp 12 trong việc học tập cùng AI mà vẫn làm chủ tri thức.',
          keywords: ['bản thân em', 'học sinh lớp 12', 'chủ động'],
        },
      ],
      modelEssay: {
        text: 'Em không đồng tình với ý kiến cho rằng "trong thời đại AI, việc tự ghi nhớ kiến thức nền tảng đã trở nên hoàn toàn thừa thãi". Thứ nhất, kiến thức nền tảng lưu giữ trong trí nhớ chính là nguyên liệu cốt lõi để con người tư duy, liên kết ý tưởng và đặt ra những câu hỏi sắc bén; nếu đầu óc hoàn toàn trống rỗng, ta thậm chí không biết nên hỏi AI điều gì cho đúng trọng tâm. Thứ hai, trí tuệ nhân tạo vẫn có thể tạo ra thông tin sai lệch hoặc thiên kiến, nên chỉ những người có phông kiến thức vững chắc mới đủ năng lực kiểm chứng, phản biện và làm chủ công cụ thay vì bị công cụ dẫn dắt. Tuy nhiên, nhìn ở góc độ linh hoạt hơn, sự xuất hiện của AI cũng nhắc chúng ta từ bỏ lối học vẹt máy móc những con số rời rạc, mà cần chuyển sang ghi nhớ bản chất, quy luật và tận dụng công nghệ như một người trợ lí thông minh. Là học sinh lớp 12 đang chuẩn bị cho kỳ thi chung, bản thân em chọn nắm chắc hệ thống công thức, kiến thức cốt lõi bằng sơ đồ tư duy trước khi dùng AI để gợi ý thêm góc nhìn phản biện và tự kiểm tra lại bài làm của mình.',
        lineCount: 11,
        breakdown: [
          {
            stepId: 'es01-s1',
            quote:
              'Em không đồng tình với ý kiến cho rằng "trong thời đại AI, việc tự ghi nhớ kiến thức nền tảng đã trở nên hoàn toàn thừa thãi".',
            note: 'Chốt lập trường trực diện ngay câu 1, bám trúng từ khóa tuyệt đối "hoàn toàn thừa thãi".',
          },
          {
            stepId: 'es01-s2',
            quote:
              'Thứ nhất, kiến thức nền tảng lưu giữ trong trí nhớ chính là nguyên liệu cốt lõi để con người tư duy... Thứ hai, trí tuệ nhân tạo vẫn có thể tạo ra thông tin sai lệch... mới đủ năng lực kiểm chứng, phản biện',
            note: 'Đủ 2 lí lẽ độc lập, rõ ràng với từ nối "Thứ nhất... Thứ hai..." đánh trúng bản chất học tập thời AI.',
          },
          {
            stepId: 'es01-s3',
            quote:
              'Tuy nhiên, nhìn ở góc độ linh hoạt hơn, sự xuất hiện của AI cũng nhắc chúng ta từ bỏ lối học vẹt máy móc... tận dụng công nghệ như một người trợ lí thông minh.',
            note: 'Mở rộng sắc sảo, không cực đoan bài xích công nghệ — ăn trọn 0,50đ phản biện.',
          },
          {
            stepId: 'es01-s4',
            quote:
              'Là học sinh lớp 12 đang chuẩn bị cho kỳ thi chung, bản thân em chọn nắm chắc hệ thống công thức, kiến thức cốt lõi bằng sơ đồ tư duy trước khi dùng AI...',
            note: 'Hành động cụ thể, sát thực tế học sinh THPT.',
          },
        ],
      },
    },

    /* --- DẠNG 18 — ĐỀ 2 (Hoàn toàn đồng tình có mở rộng chừng mực) --- */
    {
      id: 'es-02',
      lessonId: 'dang-18',
      title: 'Dũng cảm đối diện vấp ngã để trưởng thành',
      excerpt:
        'Trong cuộc đời, điều đáng sợ nhất không phải là một lần bước hụt, mà là nỗi ám ảnh khiến ta không còn dám bước tiếp. Chỉ khi dám đối diện trung thực với vấp ngã của chính mình, con người mới thực sự bắt đầu trưởng thành.',
      prompt:
        'Anh/Chị có đồng tình với quan điểm "Chỉ khi dám đối diện trung thực với vấp ngã của chính mình, con người mới thực sự bắt đầu trưởng thành" không? Vì sao? (Trình bày khoảng 10–12 dòng).',
      targetLines: [10, 12],
      rubricSteps: [
        {
          id: 'es02-s1',
          label: 'Bước 1 — Khẳng định rõ quan điểm',
          points: 0.25,
          guide: 'Khẳng định lập trường (hoàn toàn đồng tình hoặc đồng tình một phần) ngay câu mở đầu.',
          keywords: ['đồng tình', 'đối diện trung thực', 'vấp ngã'],
        },
        {
          id: 'es02-s2',
          label: 'Bước 2 — Lí giải chiều chính (2 lí lẽ thuyết phục)',
          points: 0.75,
          guide: 'Phân tích 2 giá trị của việc trung thực nhìn thẳng vào sai lầm: nhận diện giới hạn để sửa đổi & tôi luyện bản lĩnh tinh thần.',
          keywords: ['Thứ nhất', 'Thứ hai', 'rút kinh nghiệm', 'bản lĩnh'],
        },
        {
          id: 'es02-s3',
          label: 'Bước 3 — Mở rộng / Phản đề nhẹ',
          points: 0.5,
          guide: 'Lưu ý tránh hai thái cực: lấy vấp ngã làm cái cớ buông xuôi/tự dằn vặt quá mức, đồng thời thấy rằng con người cũng có thể trưởng thành từ sự học hỏi kinh nghiệm của người đi trước.',
          keywords: ['Tuy nhiên', 'tránh cực đoan', 'dằn vặt', 'học hỏi'],
        },
        {
          id: 'es02-s4',
          label: 'Bước 4 — Liên hệ bản thân & hành động cụ thể',
          points: 0.5,
          guide: 'Nêu hành động cụ thể của bản thân trước những điểm yếu hay thất bại nhỏ trong học tập lớp 12.',
          keywords: ['bản thân em', 'sổ ghi lỗi sai', 'cải thiện'],
        },
      ],
      modelEssay: {
        text: 'Em hoàn toàn đồng tình với quan điểm: "Chỉ khi dám đối diện trung thực với vấp ngã của chính mình, con người mới thực sự bắt đầu trưởng thành." Thứ nhất, sự trung thực nhìn thẳng vào sai lầm giúp mỗi người nhận diện chính xác điểm yếu, lỗ hổng trong tư duy và cách làm, từ đó rút ra bài học xương máu thay vì lặp lại vết xe đổ cũ. Thứ hai, vượt qua nỗi xấu hổ để nhận trách nhiệm về bản thân mà không đổ lỗi cho hoàn cảnh chính là phép thử tôi luyện bản lĩnh, giúp tâm thế con người vững vàng và bao dung hơn trước những biến cố lớn hơn của xã hội. Tuy nhiên, cần vận dụng quan điểm này một cách tỉnh táo để tránh hai thái cực: hoặc tự dằn vặt, chìm đắm trong mặc cảm thất bại đến mức đánh mất niềm tin, hoặc cổ súy việc cứ liều lĩnh sai lầm trong khi ta hoàn toàn có thể chủ động trưởng thành qua việc học hỏi kinh nghiệm từ người đi trước. Với bản thân em trong năm học cuối cấp, mỗi khi đạt điểm chưa tốt ở một bài kiểm tra, em tập thói quen ghi lại rõ nguyên nhân mất điểm vào sổ tay lỗi sai để khắc phục ngay ở lần làm bài kế tiếp thay vì giấu bài hay né tránh.',
        lineCount: 11,
        breakdown: [
          {
            stepId: 'es02-s1',
            quote:
              'Em hoàn toàn đồng tình với quan điểm: "Chỉ khi dám đối diện trung thực với vấp ngã của chính mình, con người mới thực sự bắt đầu trưởng thành."',
            note: 'Chốt dứt khoát lập trường đồng tình ngay câu đầu tiên.',
          },
          {
            stepId: 'es02-s2',
            quote:
              'Thứ nhất, sự trung thực nhìn thẳng vào sai lầm giúp mỗi người nhận diện chính xác điểm yếu... Thứ hai, vượt qua nỗi xấu hổ để nhận trách nhiệm... chính là phép thử tôi luyện bản lĩnh',
            note: 'Hai lí lẽ tách bạch giữa phương diện nhận thức – cải thiện năng lực và phương diện rèn bản lĩnh nhân cách.',
          },
          {
            stepId: 'es02-s3',
            quote:
              'Tuy nhiên, cần vận dụng quan điểm này một cách tỉnh táo để tránh hai thái cực: hoặc tự dằn vặt... hoặc cổ súy việc cứ liều lĩnh sai lầm',
            note: 'Mở rộng chừng mực, cực kì sâu sắc khi chọn lập trường hoàn toàn đồng tình.',
          },
          {
            stepId: 'es02-s4',
            quote:
              'mỗi khi đạt điểm chưa tốt ở một bài kiểm tra, em tập thói quen ghi lại rõ nguyên nhân mất điểm vào sổ tay lỗi sai để khắc phục ngay',
            note: 'Liên hệ hành động thực tế, đo đếm được, tránh sáo rỗng.',
          },
        ],
      },
    },

    /* --- DẠNG 19 — ĐỀ 3 (Thông điệp — Bản sắc cá nhân & áp lực đồng trang lứa) --- */
    {
      id: 'es-03',
      lessonId: 'dang-19',
      title: 'Giữ vững nhịp đi riêng trước áp lực đồng trang lứa',
      excerpt:
        'Mỗi loài cây trong rừng đều có mùa nở hoa và độ cao riêng của nó. Nếu cây thông cứ sốt ruột vì mình không tỏa hương sớm như nhành mai đầu xuân, nó sẽ quên mất nhiệm vụ cắm rễ sâu để đứng vững qua mùa đông gió bấc.',
      prompt:
        'Từ đoạn trích trên, hãy rút ra MỘT thông điệp có ý nghĩa nhất đối với bản thân anh/chị và lí giải vì sao. (Trình bày khoảng 10–12 dòng).',
      targetLines: [10, 12],
      rubricSteps: [
        {
          id: 'es03-s1',
          label: 'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét',
          points: 0.25,
          guide: 'Chốt 1 thông điệp duy nhất thành câu khẳng định/khuyên nhủ rõ ràng (tránh liệt kê 3–4 bài học).',
          keywords: ['thông điệp ý nghĩa nhất', 'nhịp đi riêng', 'giá trị bản thân'],
        },
        {
          id: 'es03-s2',
          label: 'Bước 2 — Lí giải tầm quan trọng theo 2 chiều thuận – nghịch',
          points: 1.0,
          guide: 'Phân tích đủ Chiều thuận (hiểu mình, đi đúng nhịp → cắm rễ bền vững, phát huy thế mạnh) và Chiều nghịch (chạy theo so sánh → lo âu, đánh mất bản sắc).',
          keywords: ['chiều thuận', 'phát huy thế mạnh', 'Ngược lại', 'đánh mất bản sắc'],
        },
        {
          id: 'es03-s3',
          label: 'Bước 3 — Gắn bối cảnh hiện đại của người trẻ',
          points: 0.25,
          guide: 'Đặt thông điệp vào bối cảnh mạng xã hội và áp lực đồng trang lứa (peer pressure) hiện nay.',
          keywords: ['mạng xã hội', 'áp lực đồng trang lứa', 'người trẻ'],
        },
        {
          id: 'es03-s4',
          label: 'Bước 4 — Nêu 2 hành động cụ thể (học tập & đời sống)',
          points: 0.5,
          guide: 'Chỉ rõ 1 hành động cụ thể trong học tập và 1 hành động trong đời sống hằng ngày.',
          keywords: ['học tập', 'đời sống', 'lộ trình', 'so sánh'],
        },
      ],
      modelEssay: {
        text: 'Từ hình ảnh giàu suy ngẫm trong đoạn trích, thông điệp có ý nghĩa nhất đối với em là: mỗi người cần tôn trọng nhịp đi riêng và kiên trì bồi đắp nội lực của bản thân thay vì sốt ruột so sánh mình với người khác. Khi thấu hiểu thế mạnh và lộ trình riêng, ta sẽ giữ được sự điềm tĩnh để "cắm rễ sâu", tập trung rèn luyện năng lực cốt lõi và tỏa sáng đúng thời điểm bằng bản sắc không thể trộn lẫn. Ngược lại, nếu chỉ mải chạy theo thước đo thành công của người bên cạnh, con người rất dễ rơi vào trạng thái lo âu triền miên, kiệt sức về tinh thần và đánh mất chính mình. Thông điệp này càng cấp thiết với thế hệ trẻ ngày nay khi mạng xã hội liên tục phô bày những thành tích hào nhoáng, tạo nên áp lực đồng trang lứa nặng nề sau mỗi lần lướt màn hình. Để biến nhận thức thành hành động, trong học tập em sẽ lập kế hoạch ôn thi bám sát mục tiêu và năng lực thực tế của bản thân, đo tiến bộ hôm nay với chính mình của hôm qua; còn trong đời sống hằng ngày, em chủ động giảm thời gian xem nội dung gây tự ti trên mạng xã hội và dành thời gian nuôi dưỡng sở thích lành mạnh giúp tinh thần cân bằng.',
        lineCount: 11,
        breakdown: [
          {
            stepId: 'es03-s1',
            quote:
              'thông điệp có ý nghĩa nhất đối với em là: mỗi người cần tôn trọng nhịp đi riêng và kiên trì bồi đắp nội lực của bản thân thay vì sốt ruột so sánh mình với người khác.',
            note: 'Chốt gọn DUY NHẤT 1 thông điệp sắc nét ngay câu đầu.',
          },
          {
            stepId: 'es03-s2',
            quote:
              'Khi thấu hiểu thế mạnh và lộ trình riêng, ta sẽ giữ được sự điềm tĩnh để "cắm rễ sâu"... Ngược lại, nếu chỉ mải chạy theo thước đo thành công của người bên cạnh, con người rất dễ rơi vào trạng thái lo âu triền miên... đánh mất chính mình.',
            note: 'Cặp lí giải 2 chiều Thuận – Nghịch cực kì cân xứng, chiếm trọn 1,00đ.',
          },
          {
            stepId: 'es03-s3',
            quote:
              'Thông điệp này càng cấp thiết với thế hệ trẻ ngày nay khi mạng xã hội liên tục phô bày những thành tích hào nhoáng, tạo nên áp lực đồng trang lứa nặng nề',
            note: 'Gắn trực tiếp vào đời sống người trẻ thời mạng xã hội.',
          },
          {
            stepId: 'es03-s4',
            quote:
              'trong học tập em sẽ lập kế hoạch ôn thi bám sát mục tiêu... đo tiến bộ hôm nay với chính mình của hôm qua; còn trong đời sống hằng ngày, em chủ động giảm thời gian xem nội dung gây tự ti',
            note: 'Tách rõ 2 hành động cụ thể (1 học tập + 1 đời sống).',
          },
        ],
      },
    },

    /* --- DẠNG 19 — ĐỀ 4 (Thông điệp — Trân trọng sự bình dị & yêu thương gia đình) --- */
    {
      id: 'es-04',
      lessonId: 'dang-19',
      title: 'Trân trọng những bữa cơm ấm áp và yêu thương gần kề',
      excerpt:
        'Người ta thường mải miết đi tìm những điều kỳ vĩ ở cuối chân trời mà quên mất tiếng gọi ăn cơm mỗi chiều của mẹ, hay ánh đèn sáng chờ cửa của cha, mới chính là phép màu lặng lẽ giữ mình bình yên qua giông bão.',
      prompt:
        'Thông điệp nào trong đoạn văn trên khiến anh/chị tâm đắc nhất? Hãy trình bày lí do lựa chọn thông điệp đó trong khoảng 10–12 dòng.',
      targetLines: [10, 12],
      rubricSteps: [
        {
          id: 'es04-s1',
          label: 'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét',
          points: 0.25,
          guide: 'Nêu rõ 1 thông điệp duy nhất về việc biết trân trọng yêu thương bình dị và gia đình ngay từ hiện tại.',
          keywords: ['thông điệp tâm đắc nhất', 'trân trọng', 'gia đình'],
        },
        {
          id: 'es04-s2',
          label: 'Bước 2 — Lí giải tầm quan trọng theo 2 chiều thuận – nghịch',
          points: 1.0,
          guide: 'Chiều thuận: trân trọng điều bình dị giúp nuôi dưỡng lòng biết ơn, điểm tựa tinh thần vững chắc. Chiều nghịch: thờ ơ, trì hoãn yêu thương sẽ để lại nỗi ân hận muộn màng khi thời gian trôi qua.',
          keywords: ['điểm tựa tinh thần', 'Ngược lại', 'ân hận muộn màng'],
        },
        {
          id: 'es04-s3',
          label: 'Bước 3 — Gắn bối cảnh hiện đại của người trẻ',
          points: 0.25,
          guide: 'Gắn với nhịp sống vội vã, lịch học dày đặc và thói quen "ở cùng nhà nhưng mỗi người một màn hình điện thoại".',
          keywords: ['nhịp sống vội vã', 'màn hình điện thoại', 'thế hệ trẻ'],
        },
        {
          id: 'es04-s4',
          label: 'Bước 4 — Nêu 2 hành động cụ thể (học tập & đời sống)',
          points: 0.5,
          guide: 'Nêu 2 việc làm thiết thực: 1 trong học tập/rèn luyện và 1 trong sinh hoạt gia đình hằng ngày.',
          keywords: ['đặt điện thoại xuống', 'bữa cơm gia đình', 'học tập'],
        },
      ],
      modelEssay: {
        text: 'Từ những lời nhắc nhở thấm thía của đoạn trích, thông điệp khiến em tâm đắc nhất là: hãy biết trân trọng và gìn giữ những yêu thương bình dị bên gia đình ngay từ hôm nay, đừng đợi đến khi mất đi mới tiếc nuối. Khi biết nâng niu từng bữa cơm chung, lời hỏi thăm giản dị của cha mẹ, mỗi người sẽ có một điểm tựa tinh thần ấm áp để vững vàng bước ra thế giới rộng lớn và sống giàu lòng biết ơn hơn. Ngược lại, nếu mãi chạy theo những mục tiêu xa xôi mà thờ ơ với người thân ngay bên cạnh, tâm hồn ta sẽ dần trở nên khô cứng và rất dễ phải mang theo nỗi ân hận muộn màng khi thời gian không chờ đợi ai. Trong nhịp sống đô thị vội vã ngày nay, nhiều bạn trẻ dù ở chung một mái nhà nhưng lại tách biệt nhau sau màn hình điện thoại, khiến sự gắn kết gia đình ngày càng mỏng manh. Vì vậy, trong đời sống hằng ngày, em tự nhắc mình luôn đặt điện thoại xuống trong mỗi bữa cơm tối để lắng nghe và chia sẻ câu chuyện của ba mẹ; còn trong học tập, em nỗ lực sắp xếp thời gian ôn thi khoa học để vừa đạt kết quả tốt làm cha mẹ an lòng, vừa không đẩy bản thân vào guồng quay căng thẳng mà cáu gắt với người thân.',
        lineCount: 11,
        breakdown: [
          {
            stepId: 'es04-s1',
            quote:
              'thông điệp khiến em tâm đắc nhất là: hãy biết trân trọng và gìn giữ những yêu thương bình dị bên gia đình ngay từ hôm nay, đừng đợi đến khi mất đi mới tiếc nuối.',
            note: 'Chốt đúng 1 thông điệp rõ ràng, giàu cảm xúc.',
          },
          {
            stepId: 'es04-s2',
            quote:
              'Khi biết nâng niu từng bữa cơm chung... mỗi người sẽ có một điểm tựa tinh thần ấm áp... Ngược lại, nếu mãi chạy theo những mục tiêu xa xôi mà thờ ơ... mang theo nỗi ân hận muộn màng',
            note: 'Đủ 2 chiều thuận – nghịch mạch lạc, giàu sức thuyết phục.',
          },
          {
            stepId: 'es04-s3',
            quote:
              'Trong nhịp sống đô thị vội vã ngày nay, nhiều bạn trẻ dù ở chung một mái nhà nhưng lại tách biệt nhau sau màn hình điện thoại',
            note: 'Bối cảnh thời đại sắc nét, gần gũi với học sinh TP.HCM.',
          },
          {
            stepId: 'es04-s4',
            quote:
              'trong đời sống hằng ngày, em tự nhắc mình luôn đặt điện thoại xuống trong mỗi bữa cơm tối... còn trong học tập, em nỗ lực sắp xếp thời gian ôn thi khoa học',
            note: 'Đủ 2 hành động thiết thực cho cả đời sống và học tập.',
          },
        ],
      },
    },

    /* --- DẠNG 20 — ĐỀ 5 (Tác động văn bản & kết nối trải nghiệm bản thân) --- */
    {
      id: 'es-05',
      lessonId: 'dang-20',
      title: 'Ký ức quê hương và lòng biết ơn cội nguồn',
      excerpt:
        'Dù đi qua bao đại lộ rực sáng đèn màu, chỉ cần nghe thoảng mùi khói bếp chiều hay tiếng rao đêm quen thuộc nơi con hẻm nhỏ, lòng người xa xứ lại dịu xuống như vừa được chạm tay vào cội rễ của chính mình.',
      prompt:
        'Đoạn văn trên gợi cho anh/chị nhớ đến trải nghiệm nào của bản thân và mang lại những tác động gì đối với nhận thức, cảm xúc cũng như thái độ sống của anh/chị? (Trình bày khoảng 10–12 dòng).',
      targetLines: [10, 12],
      rubricSteps: [
        {
          id: 'es05-s1',
          label: 'Bước 1 — Chỉ ra điểm kết nối / tương đồng với trải nghiệm bản thân',
          points: 0.75,
          guide: 'Nêu rõ chi tiết trong văn bản ("mùi khói bếp chiều", "tiếng rao đêm nơi con hẻm nhỏ") gợi nhớ một trải nghiệm cụ thể của bản thân và chỉ rõ điểm giống nhau.',
          keywords: ['gợi nhớ', 'điểm tương đồng', 'cội rễ', 'trải nghiệm'],
        },
        {
          id: 'es05-s2',
          label: 'Bước 2 — Chỉ ra nét riêng / điểm độc đáo của văn bản đọc hiểu',
          points: 0.5,
          guide: 'Phân tích sắc thái độc đáo về hình ảnh hoặc tư tưởng của đoạn trích (sự đối lập giữa đại lộ rực sáng với mùi khói bếp, tiếng rao bình dị nâng lên thành "cội rễ").',
          keywords: ['nét riêng', 'độc đáo', 'đối lập', 'cội rễ'],
        },
        {
          id: 'es05-s3',
          label: 'Bước 3 — Đánh giá tác động 3 tầng (Nhận thức – Cảm xúc – Hành động)',
          points: 0.75,
          guide: 'Trình bày rõ văn bản làm thay đổi nhận thức, bồi đắp cảm xúc và điều chỉnh thái độ/hành động sống ra sao.',
          keywords: ['nhận thức', 'cảm xúc', 'hành động', 'gìn giữ'],
        },
      ],
      modelEssay: {
        text: 'Chi tiết "mùi khói bếp chiều" và "tiếng rao đêm quen thuộc nơi con hẻm nhỏ" trong đoạn văn gợi cho em sự đồng điệu sâu sắc với kỷ niệm mỗi dịp hè về thăm nhà ngoại ở vùng quê ven sông. Điểm tương đồng lớn nhất giữa trải nghiệm ấy với văn bản nằm ở sức mạnh kỳ diệu của những giác quan bình dị: chỉ một mùi thơm mộc mạc hay âm thanh đời thường cũng đủ xoa dịu mọi mệt mỏi và nhắc ta nhớ mình thuộc về đâu. Tuy nhiên, nét riêng đầy tinh tế của đoạn trích là đặt hai không gian tương phản — "đại lộ rực sáng đèn màu" hiện đại cạnh "con hẻm nhỏ" — để nâng những ký ức đời thường ấy thành biểu tượng của "cội rễ" nuôi dưỡng tâm hồn con người giữa dòng chảy đô thị hóa. Từ đó, đoạn văn đã tạo ra tác động sâu sắc trên cả ba phương diện đối với bản thân em: về nhận thức, em hiểu rằng bản sắc quê hương không nằm ở những khẩu hiệu xa vời mà ẩn ngay trong từng nếp sống giản dị; về cảm xúc, lòng em thêm ấm áp, tự hào và biết ơn những người đã gìn giữ ký ức tuổi thơ cho mình; về hành động, em tự nhủ sẽ lưu giữ những câu chuyện của ông bà, trân trọng tiếng nói, phong tục gia đình và góp phần gìn giữ vẻ đẹp văn hóa địa phương bằng lối sống tử tế mỗi ngày.',
        lineCount: 12,
        breakdown: [
          {
            stepId: 'es05-s1',
            quote:
              'Chi tiết "mùi khói bếp chiều" và "tiếng rao đêm quen thuộc nơi con hẻm nhỏ"... gợi cho em sự đồng điệu sâu sắc với kỷ niệm mỗi dịp hè về thăm nhà ngoại... Điểm tương đồng lớn nhất...',
            note: 'Kết nối tự nhiên với trải nghiệm thật và chỉ rõ điểm tương đồng.',
          },
          {
            stepId: 'es05-s2',
            quote:
              'Tuy nhiên, nét riêng đầy tinh tế của đoạn trích là đặt hai không gian tương phản — "đại lộ rực sáng đèn màu" hiện đại cạnh "con hẻm nhỏ" — để nâng những ký ức đời thường ấy thành biểu tượng của "cội rễ"',
            note: 'Phân tích trúng nét độc đáo của văn bản đọc hiểu — ăn trọn 0,50đ Bước 2 (bước hay bị quên nhất!).',
          },
          {
            stepId: 'es05-s3',
            quote:
              'về nhận thức, em hiểu rằng...; về cảm xúc, lòng em thêm ấm áp, tự hào và biết ơn...; về hành động, em tự nhủ sẽ lưu giữ những câu chuyện của ông bà',
            note: 'Tách mạch lạc 3 tầng tác động Nhận thức – Cảm xúc – Hành động.',
          },
        ],
      },
    },

    /* --- DẠNG 20 — ĐỀ 6 (So sánh ngắn với tác phẩm khác & đánh giá tác động) --- */
    {
      id: 'es-06',
      lessonId: 'dang-20',
      title: 'Ánh sáng niềm tin và khát vọng vươn lên trong nghịch cảnh',
      excerpt:
        'Ngọn cỏ mọc trên kẽ đá khô cằn chẳng bao giờ than trách vì sao mảnh đất dưới chân mình quá chật hẹp; nó chỉ lặng lẽ chắt chiu từng giọt sương mai để giữ trọn màu xanh giữa nắng gió.',
      prompt:
        'Hình ảnh "ngọn cỏ mọc trên kẽ đá" trong đoạn trích gợi cho anh/chị liên tưởng đến tác phẩm văn học hoặc tấm gương thực tế nào? Hãy chỉ ra điểm gặp gỡ, nét riêng và tác động của đoạn trích đối với bản thân. (Trình bày khoảng 10–12 dòng).',
      targetLines: [10, 12],
      rubricSteps: [
        {
          id: 'es06-s1',
          label: 'Bước 1 — Chỉ ra điểm kết nối / tương đồng với tác phẩm hoặc tấm gương khác',
          points: 0.75,
          guide: 'Liên hệ một tác phẩm văn học quen thuộc (VD: sức sống bền bỉ trong "Mùa xuân nho nhỏ", "Vợ chồng A Phủ", hoặc tấm gương vượt khó) và chỉ rõ điểm tương đồng.',
          keywords: ['liên tưởng', 'điểm gặp gỡ', 'nghị lực', 'vượt lên nghịch cảnh'],
        },
        {
          id: 'es06-s2',
          label: 'Bước 2 — Chỉ ra nét riêng / sắc thái độc đáo của đoạn trích',
          points: 0.5,
          guide: 'Phân tích nét riêng của đoạn trích: dùng hình ảnh ẩn dụ thiên nhiên cô đọng, giọng điệu điềm tĩnh ("chẳng bao giờ than trách", "lặng lẽ chắt chiu") để ca ngợi sự kiên cường thầm lặng.',
          keywords: ['nét riêng', 'ẩn dụ', 'lặng lẽ', 'không than trách'],
        },
        {
          id: 'es06-s3',
          label: 'Bước 3 — Đánh giá tác động 3 tầng (Nhận thức – Cảm xúc – Hành động)',
          points: 0.75,
          guide: 'Chỉ rõ đoạn văn giúp thay đổi nhận thức, bồi đắp cảm xúc và điều chỉnh hành động sống của bản thân trước áp lực học tập.',
          keywords: ['nhận thức', 'cảm xúc', 'hành động', 'kiên trì'],
        },
      ],
      modelEssay: {
        text: 'Hình ảnh "ngọn cỏ mọc trên kẽ đá khô cằn" trong đoạn trích gợi cho em liên tưởng sâu sắc đến sức sống tiềm tàng, mãnh liệt của nhân vật Mị trong truyện ngắn "Vợ chồng A Phủ" (Tô Hoài) — người con gái bị vùi dập giữa nhà thống lí vẫn âm thầm nuôi ngọn lửa khát vọng tự do. Điểm gặp gỡ lớn nhất giữa hai hình tượng là niềm tin bền bỉ vào nghị lực sống: nghịch cảnh càng khắc nghiệt, khát vọng vươn lên và giữ trọn phẩm giá của sự sống lại càng tỏa sáng. Song nét riêng độc đáo của đoạn trích đọc hiểu nằm ở lối viết ẩn dụ cô đọng, mượn hình ảnh tự nhiên bình dị cùng thái độ sống điềm tĩnh — "chẳng bao giờ than trách", "lặng lẽ chắt chiu từng giọt sương mai" — để nhấn mạnh vẻ đẹp của sự bền bỉ âm thầm chứ không cần ồn ào. Chính sắc thái ấy đã tác động mạnh mẽ đến em trên ba tầng ý nghĩa: về nhận thức, em hiểu rằng thái độ chủ động tận dụng nguồn lực nhỏ nhất quan trọng hơn việc chờ đợi hoàn cảnh hoàn hảo; về cảm xúc, đoạn văn tiếp thêm cho em sự lắng dịu và niềm tin lạc quan trước áp lực năm cuối cấp; về hành động, em sẽ thôi than phiền trước những đề thi khó hay lịch học dày, thay vào đó kiên trì tích lũy từng kỹ năng nhỏ mỗi ngày để vững bước tới mục tiêu đại học.',
        lineCount: 12,
        breakdown: [
          {
            stepId: 'es06-s1',
            quote:
              'gợi cho em liên tưởng sâu sắc đến sức sống tiềm tàng, mãnh liệt của nhân vật Mị trong truyện ngắn "Vợ chồng A Phủ" (Tô Hoài)... Điểm gặp gỡ lớn nhất giữa hai hình tượng là niềm tin bền bỉ vào nghị lực sống',
            note: 'Liên hệ tác phẩm chính xác, nêu rõ điểm gặp gỡ cốt lõi.',
          },
          {
            stepId: 'es06-s2',
            quote:
              'Song nét riêng độc đáo của đoạn trích đọc hiểu nằm ở lối viết ẩn dụ cô đọng, mượn hình ảnh tự nhiên bình dị cùng thái độ sống điềm tĩnh — "chẳng bao giờ than trách", "lặng lẽ chắt chiu từng giọt sương mai"',
            note: 'Chỉ rõ sắc thái nghệ thuật và tư tưởng riêng của văn bản đọc hiểu.',
          },
          {
            stepId: 'es06-s3',
            quote:
              'về nhận thức, em hiểu rằng...; về cảm xúc, đoạn văn tiếp thêm cho em sự lắng dịu và niềm tin lạc quan...; về hành động, em sẽ thôi than phiền... kiên trì tích lũy từng kỹ năng nhỏ mỗi ngày',
            note: 'Đủ 3 tầng tác động Nhận thức – Cảm xúc – Hành động gắn sát học sinh lớp 12.',
          },
        ],
      },
    },
  ],
};
