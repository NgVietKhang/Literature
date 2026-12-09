/**
 * PHASE 6 — Bộ 3 Đề Đọc hiểu Mẫu hoàn chỉnh: Nhóm 2 — THƠ.
 *
 * Phủ trọn 3 sắc thái thơ trọng tâm trong ma trận Sở GD&ĐT TP.HCM (HK1 2026–2027):
 * 1. `de-tho-01`: Thơ tự do hiện đại (chủ đề quê hương / ký ức gia đình) — D5, D6, D11, D17, D19
 * 2. `de-tho-02`: Thơ có yếu tố tượng trưng (thơ bảy chữ) — D5, D7, Chuyên đề Nghịch ngữ (`nghich-ngu`) + D11, D14, D20
 * 3. `de-tho-03`: Thơ có yếu tố siêu thực / chiêm nghiệm hiện đại — D7, D6, D11, D15 + D17, D18
 *
 * Mọi ngữ liệu thơ đều được biên soạn mới ngoài SGK, trình bày chuẩn theo từng khổ thơ,
 * đảm bảo độ dài <= 700 chữ, 5 câu – tổng đúng 5,0 điểm, mọi `anchorId` nguyên văn không chồng lấn,
 * tuân thủ tuyệt đối hợp đồng schema `ExamPaper`.
 */

export const examsTho = [
  // =========================================================================
  // ĐỀ 1: THƠ TỰ DO HIỆN ĐẠI (CHỦ ĐỀ QUÊ HƯƠNG / KÝ ỨC GIA ĐÌNH)
  // =========================================================================
  {
    id: 'de-tho-01',
    group: 'tho',
    format: 'poem',
    subGenre: 'Thơ tự do hiện đại (chủ đề quê hương / ký ức gia đình)',
    title: 'Ngọn đèn dầu bên hiên tháng Chạp',
    sourceNote:
      'Bài thơ tự do biên soạn mới ngoài SGK về chủ đề quê hương và ký ức gia đình, phục vụ luyện thi Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM.',
    wordCount: 245,
    passage: [
      {
        id: 'k1',
        label: 'Khổ 1',
        text: 'Tháng Chạp về trên mái ngói rêu\nGió bấc luồn qua kẽ lá hàng cau cuối ngõ\nCon dừng bước trước hiên nhà\nNghe ánh đèn dầu hắt qua song cửa gỗ\nẤm như lời gọi nhỏ từ những mùa đã xa.',
        highlights: [
          {
            anchorId: 'th1-the-tho-1',
            phrase: 'Tháng Chạp về trên mái ngói rêu\nGió bấc luồn qua kẽ lá hàng cau cuối ngõ',
          },
          {
            anchorId: 'th1-nvtt-con',
            phrase: 'Con dừng bước trước hiên nhà',
          },
          {
            anchorId: 'th1-den-dau-1',
            phrase: 'Nghe ánh đèn dầu hắt qua song cửa gỗ',
          },
        ],
      },
      {
        id: 'k2',
        label: 'Khổ 2',
        text: 'Ngày thơ bé những đêm đông rét ngọt\nMẹ ngồi bên ngọn đèn dầu bấc nhỏ\nKhâu lại mảnh áo sờn vai, hong khô từng nắm thóc giống\nBóng mẹ nghiêng trên vách vôi loang lổ\nChở che giấc ngủ con tròn đầy hương rạ mới.',
        highlights: [
          {
            anchorId: 'th1-dttt-me-1',
            phrase: 'Mẹ ngồi bên ngọn đèn dầu bấc nhỏ',
          },
          {
            anchorId: 'th1-dttt-me-2',
            phrase: 'Khâu lại mảnh áo sờn vai, hong khô từng nắm thóc giống',
          },
          {
            anchorId: 'th1-bong-me',
            phrase: 'Bóng mẹ nghiêng trên vách vôi loang lổ',
          },
        ],
      },
      {
        id: 'k3',
        label: 'Khổ 3',
        text: 'Con lớn lên từ tiếng chày giã gạo ban mai\nCon lớn lên từ giọt mồ hôi mặn chát trên vai áo mẹ\nCon lớn lên từ mùa tóc bạc lặng lẽ rơi giữa hiên chiều\nĐể hiểu rằng mỗi bước chân đi xa\nĐều mang theo vị phù sa của đất quê và lòng mẹ.',
        highlights: [
          {
            anchorId: 'th1-diep-1',
            phrase: 'Con lớn lên từ tiếng chày giã gạo ban mai',
          },
          {
            anchorId: 'th1-diep-2',
            phrase: 'Con lớn lên từ giọt mồ hôi mặn chát trên vai áo mẹ',
          },
          {
            anchorId: 'th1-diep-3',
            phrase: 'Con lớn lên từ mùa tóc bạc lặng lẽ rơi giữa hiên chiều',
          },
          {
            anchorId: 'th1-an-du-phu-sa',
            phrase: 'Đều mang theo vị phù sa của đất quê và lòng mẹ.',
          },
        ],
      },
      {
        id: 'k4',
        label: 'Khổ 4',
        text: 'Giữa phố thị rực sáng nghìn ánh đèn cao áp\nĐôi khi con thấy mình bé lại giữa dòng người vội vã\nChỉ muốn quay về ngồi cạnh mẹ bên thềm cũ\nChạm vào đôi bàn tay gầy guộc vết thời gian\nNghe tiếng gió quê thổi dịu những mỏi mệt lòng mình.',
        highlights: [
          {
            anchorId: 'th1-pho-thi',
            phrase: 'Giữa phố thị rực sáng nghìn ánh đèn cao áp',
          },
          {
            anchorId: 'th1-ban-tay-me',
            phrase: 'Chạm vào đôi bàn tay gầy guộc vết thời gian',
          },
        ],
      },
      {
        id: 'k5',
        label: 'Khổ 5',
        text: 'Đêm nay tháng Chạp lại sang\nNgọn đèn dầu thuở xưa vẫn cháy bền bỉ trong ký ức con\nDẫu mai này đi qua bao miền gió lạ\nÁnh lửa nhỏ bên hiên nhà vẫn là phương hướng\nGiữ con không lạc lối giữa biển người mênh mông.',
        highlights: [
          {
            anchorId: 'th1-den-dau-2',
            phrase: 'Ngọn đèn dầu thuở xưa vẫn cháy bền bỉ trong ký ức con',
          },
          {
            anchorId: 'th1-anh-lua-phuong-huong',
            phrase: 'Ánh lửa nhỏ bên hiên nhà vẫn là phương hướng\nGiữ con không lạc lối giữa biển người mênh mông.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-05'],
        prompt: 'Xác định thể thơ của văn bản trên.',
        formulaHint:
          'Áp dụng Dạng 5: Đếm số tiếng (chữ) ở 4–6 dòng thơ đầu (7 – 10 – 6 – 9 – 10 chữ), đối chiếu dấu hiệu số chữ không đều để gọi chính xác tên thể thơ.',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Gọi chính xác tên thể thơ',
            points: 0.5,
            answerText:
              'Thể thơ của văn bản là: Thơ tự do (số tiếng trong các dòng thơ không đều nhau: 7 – 10 – 6 – 9 – 10 tiếng..., ngắt nhịp và gieo vần linh hoạt theo mạch cảm xúc).',
            keywords: ['Thơ tự do', 'số tiếng', 'không đều nhau'],
            passageAnchorIds: ['th1-the-tho-1'],
            examinerNote:
              'Chỉ cần gọi chính xác tên "Thơ tự do" đạt trọn 0,5đ; tuyệt đối không viết sai thuật ngữ thành "thơ hiện đại" hay "thơ trữ tình".',
          },
        ],
        commonMistakes: [
          'Trả lời "thơ hiện đại" hoặc "thơ trữ tình" thay vì gọi đúng tên thể thơ "Thơ tự do".',
          'Đoán vội là thơ tám chữ mà không đếm kỹ ít nhất 4–6 dòng đầu.',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-06'],
        prompt:
          'Xác định nhân vật trữ tình và đối tượng trữ tình trong bài thơ trên.',
        formulaHint:
          'Áp dụng Dạng 6: Tách rạch ròi 2 gạch đầu dòng — Nhân vật trữ tình là người trực tiếp cất tiếng nói bộc lộ cảm xúc (xưng "con"), còn Đối tượng trữ tình là người/hình ảnh khơi nguồn cảm xúc (người mẹ, mái ấm quê hương).',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Xác định nhân vật trữ tình',
            points: 0.25,
            answerText:
              'Nhân vật trữ tình: Người con (xuất hiện trực tiếp qua đại từ xưng hô "con" xuyên suốt bài thơ).',
            keywords: ['Nhân vật trữ tình', 'Người con', '"con"'],
            passageAnchorIds: ['th1-nvtt-con'],
            examinerNote:
              'Phải xác định đúng người trực tiếp bộc lộ cảm xúc là người con (xưng "con") để đạt 0,25đ.',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Xác định đối tượng trữ tình',
            points: 0.25,
            answerText:
              'Đối tượng trữ tình: Người mẹ tảo tần gắn liền với ngọn đèn dầu, mái nhà xưa và những ký ức quê hương gia đình.',
            keywords: ['Đối tượng trữ tình', 'Người mẹ', 'ngọn đèn dầu', 'ký ức quê hương'],
            passageAnchorIds: ['th1-dttt-me-1', 'th1-dttt-me-2'],
            examinerNote:
              'Phân biệt rạch ròi đối tượng trữ tình (người mẹ, quê hương) với nhân vật trữ tình (người con), không đảo ngược hai khái niệm.',
          },
        ],
        commonMistakes: [
          'Đánh tráo nhân vật trữ tình thành người mẹ hoặc ngọn đèn dầu.',
          'Chỉ nêu nhân vật trữ tình mà quên vế đối tượng trữ tình khiến mất 0,25đ.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-11'],
        prompt:
          'Chỉ ra và phân tích tác dụng của biện pháp tu từ điệp cấu trúc (kết hợp ẩn dụ) được sử dụng trong Khổ 3 của bài thơ.',
        formulaHint:
          'Áp dụng công thức 3 lớp ý bất bại Dạng 11: Chỉ ra cấu trúc lặp + hình ảnh ẩn dụ nguyên văn (0,25đ) → Tác dụng nghệ thuật (0,25đ) → Tác dụng nội dung & tình cảm tác giả (0,50đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra biện pháp tu từ nguyên văn',
            points: 0.25,
            answerText:
              'Biện pháp tu từ điệp cấu trúc thể hiện qua cụm từ lặp ba lần ở đầu ba dòng thơ: "Con lớn lên từ..." ("Con lớn lên từ tiếng chày giã gạo ban mai", "Con lớn lên từ giọt mồ hôi mặn chát trên vai áo mẹ", "Con lớn lên từ mùa tóc bạc lặng lẽ rơi giữa hiên chiều"), kết hợp ẩn dụ qua hình ảnh "mùa tóc bạc lặng lẽ rơi" (sự già đi, hi sinh âm thầm của mẹ) và "vị phù sa của đất quê và lòng mẹ" (tình yêu thương, giá trị tinh thần nuôi dưỡng tâm hồn).',
            keywords: ['điệp cấu trúc', '"Con lớn lên từ..."', 'ẩn dụ', 'vị phù sa'],
            passageAnchorIds: ['th1-diep-1', 'th1-diep-2', 'th1-diep-3', 'th1-an-du-phu-sa'],
            examinerNote:
              'Gọi đúng tên biện pháp điệp cấu trúc (kết hợp ẩn dụ) và trích nguyên văn cụm lặp cùng hình ảnh tiêu biểu ở Khổ 3.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Tác dụng về mặt nghệ thuật',
            points: 0.25,
            answerText:
              'Tạo nhịp điệu thiết tha, ngân vang, dồn nén cảm xúc theo chiều tăng tiến; tăng sức nhấn mạnh, tính liên kết cho lời thơ, đồng thời giúp diễn đạt thêm sinh động, gợi hình, gợi cảm và giàu sức liên tưởng sâu sắc.',
            keywords: ['nhịp điệu', 'tăng tiến', 'tăng sức nhấn mạnh', 'gợi hình, gợi cảm'],
            passageAnchorIds: ['th1-diep-1', 'th1-diep-3'],
            examinerNote:
              'Phối hợp chuẩn từ khóa nghệ thuật của cả nhóm điệp cấu trúc (nhịp điệu, nhấn mạnh) và nhóm ẩn dụ (gợi hình, gợi cảm, liên tưởng).',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Tác dụng về mặt nội dung & tình cảm tác giả',
            points: 0.5,
            answerText:
              'Nhấn mạnh và khắc sâu nguồn cội nuôi dưỡng sự trưởng thành của người con không chỉ từ lao động bình dị của quê hương mà còn từ bao vất vả, mồ hôi và tuổi xuân mẹ đã lặng thầm đánh đổi. Qua đó thể hiện tình yêu thương tha thiết, lòng biết ơn sâu nặng và sự trân trọng thiêng liêng của người con đối với mẹ và quê hương.',
            keywords: ['nguồn cội', 'trưởng thành', 'lòng biết ơn sâu nặng', 'trân trọng'],
            passageAnchorIds: ['th1-diep-2', 'th1-an-du-phu-sa'],
            examinerNote:
              'Lớp ý quyết định 0,5đ: làm rõ nội dung cốt lõi (sự trưởng thành gắn với hi sinh của mẹ và quê hương) kèm tình cảm tri ân của nhân vật trữ tình.',
          },
        ],
        commonMistakes: [
          'Chỉ gọi tên "điệp ngữ" chung chung mà không trích đủ 3 dòng chứa cấu trúc "Con lớn lên từ...".',
          'Bỏ qua lớp tác dụng nghệ thuật hoặc chỉ ghi mơ hồ "làm câu thơ hay hơn, sinh động hơn".',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-17'],
        prompt:
          'Nhận xét về cấu tứ và mạch cảm xúc của bài thơ "Ngọn đèn dầu bên hiên tháng Chạp".',
        formulaHint:
          'Áp dụng Khung B (Cấu tứ thơ) của Dạng 17: Chỉ rõ cách tổ chức mạch cảm xúc & hình tượng trung tâm từ mở đầu đến kết bài (0,50đ) → Đánh giá tác dụng nghệ thuật và tư tưởng chủ đạo của cấu tứ (0,50đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Lớp 1 — Cách tổ chức cấu tứ và mạch cảm xúc xuyên suốt',
            points: 0.5,
            answerText:
              'Bài thơ được triển khai theo cấu tứ xoay quanh hình ảnh trung tâm "ngọn đèn dầu" kết hợp mạch vận động tự nhiên từ ngoại cảnh đến nội tâm và theo trục thời gian (hiện tại trở về – hồi ức quá khứ – hiện tại chiêm nghiệm hướng tới tương lai): mở đầu bằng khung cảnh chiều tháng Chạp và ánh đèn hắt qua song cửa (Khổ 1), lắng sâu về hồi ức đêm đông mẹ tảo tần và nhận thức về cội nguồn nuôi dưỡng (Khổ 2–3), đối chiếu với sự vội vã của phố thị để thêm thương đôi bàn tay mẹ (Khổ 4) và khép lại bằng sự thăng hoa của ánh đèn dầu thành ngọn lửa dẫn đường bất diệt trong tâm hồn (Khổ 5).',
            keywords: ['hình ảnh trung tâm', 'từ ngoại cảnh đến nội tâm', 'trục thời gian', 'thăng hoa'],
            passageAnchorIds: ['th1-den-dau-1', 'th1-bong-me', 'th1-pho-thi', 'th1-den-dau-2'],
            examinerNote:
              'Phải chỉ rõ mô hình cấu tứ (xoay quanh "ngọn đèn dầu", từ ngoại cảnh vào nội tâm, theo dòng thời gian) và lộ trình phát triển từ Khổ 1 đến Khổ 5.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Lớp 2 — Tác dụng nghệ thuật & làm nổi bật tư tưởng chủ đạo',
            points: 0.5,
            answerText:
              'Cấu tứ chặt chẽ, liền mạch, đầu cuối tương ứng (từ ánh đèn bên hiên tháng Chạp ở Khổ 1 đến "ánh lửa nhỏ... là phương hướng" ở Khổ 5) giúp nâng một vật dụng đời thường thành biểu tượng giàu chiều sâu của mái ấm gia đình; qua đó làm nổi bật chủ đề ngợi ca tình mẫu tử thiêng liêng, tình yêu quê hương bền chặt và tạo dư âm xúc động, lắng đọng nơi người đọc.',
            keywords: ['liền mạch', 'đầu cuối tương ứng', 'biểu tượng', 'tình mẫu tử', 'dư âm'],
            passageAnchorIds: ['th1-den-dau-1', 'th1-anh-lua-phuong-huong'],
            examinerNote:
              'Khẳng định hiệu quả thẩm mĩ của cấu tứ (đầu cuối tương ứng, nâng tầm biểu tượng) gắn chặt với tư tưởng chủ đạo bài thơ.',
          },
        ],
        commonMistakes: [
          'Nhầm sang liệt kê thể thơ hoặc phân tích lẻ tẻ từng biện pháp tu từ thay vì chỉ ra cách tổ chức toàn bài.',
          'Chỉ ghi "đi từ ngoại cảnh đến nội tâm" một câu ngắn ngủi mà không chỉ rõ mạch chuyển giữa các khổ và tác dụng tư tưởng.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-19'],
        prompt:
          'Từ bài thơ trên, hãy rút ra một thông điệp có ý nghĩa nhất đối với bản thân anh/chị và lí giải vì sao (trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 4 bước Dạng 19: Chọn duy nhất 1 thông điệp sắc nét (0,25đ) → Lí giải 2 chiều thuận – nghịch (1,0đ) → Gắn bối cảnh người trẻ thời hiện đại (0,25đ) → Nêu 2 hành động cụ thể của bản thân (0,50đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Chọn duy nhất 1 thông điệp sắc nét',
            points: 0.25,
            answerText:
              'Thông điệp có ý nghĩa nhất mà em rút ra từ bài thơ là: Dù đi xa đến đâu giữa cuộc đời rộng lớn, mỗi người cần luôn trân trọng, khắc ghi cội nguồn gia đình và lấy tình yêu thương của cha mẹ làm điểm tựa tinh thần vững chắc.',
            keywords: ['Thông điệp có ý nghĩa nhất', 'cội nguồn gia đình', 'điểm tựa tinh thần'],
            passageAnchorIds: ['th1-an-du-phu-sa', 'th1-anh-lua-phuong-huong'],
            examinerNote:
              'Chốt duy nhất 1 thông điệp rõ ràng, có chiều sâu ngay câu mở đầu; tránh liệt kê 3–4 bài học làm loãng đoạn văn.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải tầm quan trọng theo 2 chiều (thuận – nghịch)',
            points: 1.0,
            answerText:
              'Thông điệp ấy mang giá trị vô cùng sâu sắc. Về chiều thuận, khi luôn mang trong lòng tình thương của gia đình và quê hương như "ánh lửa nhỏ" soi đường, con người sẽ có thêm nội lực ấm áp để vượt qua vấp ngã, giữ được bản sắc lương thiện và sống có trách nhiệm, hiếu thảo hơn. Ngược lại, nếu chỉ mải miết chạy theo ánh hào quang phố thị mà thờ ơ với sự hi sinh lặng thầm của người thân, ta rất dễ đánh mất phương hướng, rơi vào cảm giác trống rỗng và phải hối tiếc muộn màng khi thời gian không chờ đợi ai.',
            keywords: ['chiều thuận', 'nội lực', 'hiếu thảo', 'Ngược lại', 'hối tiếc muộn màng'],
            passageAnchorIds: ['th1-ban-tay-me', 'th1-anh-lua-phuong-huong'],
            examinerNote:
              'Lí giải sâu sắc cả hai chiều thuận (lợi ích khi giữ cội nguồn) và nghịch (hệ quả nếu lãng quên gia đình) để đạt trọn 1,0đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Gắn với bối cảnh người trẻ hiện đại',
            points: 0.25,
            answerText:
              'Trong bối cảnh người trẻ hôm nay sớm rời vòng tay gia đình đi học, đi làm và dễ bị cuốn vào nhịp sống số, mạng xã hội cùng áp lực đồng trang lứa, việc giữ gìn kết nối với mái ấm gia đình càng trở nên cấp thiết.',
            keywords: ['người trẻ', 'nhịp sống số', 'mạng xã hội', 'áp lực đồng trang lứa'],
            passageAnchorIds: ['th1-pho-thi'],
            examinerNote:
              'Đặt thông điệp đúng nhịp sống của thế hệ trẻ hiện nay để bài viết mang hơi thở thực tiễn.',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Đề xuất 2 hành động cụ thể của bản thân',
            points: 0.5,
            answerText:
              'Từ đó, bản thân em chọn thực hiện hai hành động thiết thực: thứ nhất, chủ động sắp xếp thời gian trò chuyện, phụ giúp công việc nhà và quan tâm sức khỏe cha mẹ mỗi ngày thay vì chỉ dán mắt vào điện thoại; thứ hai, nỗ lực học tập nghiêm túc ở năm cuối cấp để từng bước trưởng thành xứng đáng với những vất vả của gia đình.',
            keywords: ['hai hành động thiết thực', 'quan tâm sức khỏe cha mẹ', 'học tập nghiêm túc'],
            passageAnchorIds: [],
            examinerNote:
              'Nêu cụ thể đủ 2 việc làm thiết thực phù hợp lứa tuổi học sinh lớp 12, tránh hô khẩu hiệu chung chung.',
          },
        ],
        commonMistakes: [
          'Liệt kê nhiều thông điệp rời rạc thay vì chọn 1 thông điệp tâm đắc nhất để đào sâu.',
          'Thiếu chiều lập luận phản chứng (chiều nghịch) hoặc thiếu 2 hành động cụ thể của bản thân.',
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2: THƠ CÓ YẾU TỐ TƯỢNG TRƯNG (THƠ BẢY CHỮ)
  // =========================================================================
  {
    id: 'de-tho-02',
    group: 'tho',
    format: 'poem',
    subGenre: 'Thơ có yếu tố tượng trưng (thơ bảy chữ)',
    title: 'Khúc thu bên bến sương',
    sourceNote:
      'Bài thơ bảy chữ có yếu tố tượng trưng biên soạn mới ngoài SGK, tích hợp Chuyên đề Tiếng Việt Nghịch ngữ theo ma trận Sở GD&ĐT TP.HCM.',
    wordCount: 112,
    passage: [
      {
        id: 'k1',
        label: 'Khổ 1',
        text: 'Chiều buông mảnh nắng úa qua rèm\nGió khẽ lay hàng liễu rũ êm\nMặt nước gương soi vầng nguyệt vỡ\nThuyền neo lặng lẽ bến sương mềm.',
        highlights: [
          {
            anchorId: 'th2-the-tho',
            phrase: 'Chiều buông mảnh nắng úa qua rèm\nGió khẽ lay hàng liễu rũ êm',
          },
          {
            anchorId: 'th2-bt-nguyet-vo',
            phrase: 'Mặt nước gương soi vầng nguyệt vỡ',
          },
          {
            anchorId: 'th2-bt-ben-suong',
            phrase: 'Thuyền neo lặng lẽ bến sương mềm.',
          },
        ],
      },
      {
        id: 'k2',
        label: 'Khổ 2',
        text: 'Hàng cây đứng giữ bóng thời gian\nChiếc lá rơi nghiêng giấc mộng tàn\nCánh hạc bay vào miền khói trắng\nBỏ lại dòng sông nhịp thở khoan.',
        highlights: [
          {
            anchorId: 'th2-bt-bong-tg',
            phrase: 'Hàng cây đứng giữ bóng thời gian',
          },
          {
            anchorId: 'th2-bt-giac-mong',
            phrase: 'Chiếc lá rơi nghiêng giấc mộng tàn',
          },
          {
            anchorId: 'th2-bt-khoi-trang',
            phrase: 'Cánh hạc bay vào miền khói trắng',
          },
        ],
      },
      {
        id: 'k3',
        label: 'Khổ 3',
        text: 'Ta đứng một mình giữa cõi hoang\nCó tiếng lặng im cứ gào vang\nTrong ngực trái tim như ngọn nến\nCháy giữa mùa đông lạnh ngỡ ngàng.',
        highlights: [
          {
            anchorId: 'th2-nghich-ngu',
            phrase: 'Có tiếng lặng im cứ gào vang',
          },
          {
            anchorId: 'th2-ngon-nen',
            phrase: 'Trong ngực trái tim như ngọn nến\nCháy giữa mùa đông lạnh ngỡ ngàng.',
          },
        ],
      },
      {
        id: 'k4',
        label: 'Khổ 4',
        text: 'Giọt chuông chiều tím ngát bờ sương\nThức dậy trong ta vạn nẻo đường\nCàng đi qua những miền phai nhạt\nCàng thấy lòng trong một ánh hương.',
        highlights: [
          {
            anchorId: 'th2-dong-tuong-giao',
            phrase: 'Giọt chuông chiều tím ngát bờ sương',
          },
          {
            anchorId: 'th2-anh-huong',
            phrase: 'Càng thấy lòng trong một ánh hương.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-05'],
        prompt: 'Xác định thể thơ của bài thơ trên.',
        formulaHint:
          'Áp dụng Dạng 5: Đếm số tiếng trong từng dòng ở Khổ 1 và rà soát toàn bài (cả 16 dòng đều 7 tiếng, chia 4 khổ hiện đại không theo niêm đối Đường luật).',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Gọi chính xác tên thể thơ',
            points: 0.5,
            answerText:
              'Thể thơ của bài thơ là: Thơ bảy chữ (mỗi dòng thơ đều gồm đúng 7 tiếng xuyên suốt cả 4 khổ).',
            keywords: ['Thơ bảy chữ', '7 tiếng'],
            passageAnchorIds: ['th2-the-tho'],
            examinerNote:
              'Gọi đúng "Thơ bảy chữ" đạt trọn 0,5đ; không nhầm sang "Thất ngôn bát cú Đường luật" vì bài gồm 4 khổ (16 dòng) theo cấu trúc thơ hiện đại.',
          },
        ],
        commonMistakes: [
          'Nhầm bài thơ bảy chữ nhiều khổ hiện đại thành "Thất ngôn bát cú" hoặc "Thất ngôn tứ tuyệt Đường luật".',
          'Trả lời "thơ tượng trưng" thay vì tên thể thơ "Thơ bảy chữ".',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-07'],
        prompt:
          'Chỉ ra những hình ảnh mang tính biểu tượng về sự trôi chảy, mong manh của thời gian và cõi mộng xuất hiện trong Khổ 1 và Khổ 2 của bài thơ (trích nguyên văn).',
        formulaHint:
          'Áp dụng Dạng 7 (Trường hợp A): Rà soát kĩ Khổ 1 và Khổ 2, trích đầy đủ các cụm hình ảnh biểu tượng nguyên văn trong ngoặc kép "...".',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Các hình ảnh biểu tượng ở Khổ 1',
            points: 0.25,
            answerText:
              'Ở Khổ 1 gồm các hình ảnh biểu tượng: "mảnh nắng úa", "vầng nguyệt vỡ", "bến sương mềm".',
            keywords: ['"mảnh nắng úa"', '"vầng nguyệt vỡ"', '"bến sương mềm"'],
            passageAnchorIds: ['th2-the-tho', 'th2-bt-nguyet-vo', 'th2-bt-ben-suong'],
            examinerNote:
              'Trích chính xác, nguyên văn các hình ảnh biểu tượng gợi sự phai tàn, mong manh ở Khổ 1.',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Các hình ảnh biểu tượng ở Khổ 2',
            points: 0.25,
            answerText:
              'Ở Khổ 2 gồm các hình ảnh biểu tượng: "bóng thời gian", "Chiếc lá rơi nghiêng giấc mộng tàn", "Cánh hạc bay vào miền khói trắng".',
            keywords: ['"bóng thời gian"', '"Chiếc lá rơi nghiêng giấc mộng tàn"', '"Cánh hạc bay vào miền khói trắng"'],
            passageAnchorIds: ['th2-bt-bong-tg', 'th2-bt-giac-mong', 'th2-bt-khoi-trang'],
            examinerNote:
              'Trích đầy đủ cả hai khổ đề yêu cầu; nếu chỉ trích Khổ 1 mà bỏ sót Khổ 2 sẽ mất 0,25đ.',
          },
        ],
        commonMistakes: [
          'Chỉ nêu 1–2 hình ảnh tiêu biểu rồi dừng lại, bỏ sót các hình ảnh ở Khổ 2.',
          'Tóm tắt ý bằng lời của mình thay vì trích dẫn nguyên văn trong ngoặc kép.',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        hasVietnameseTopic: 'nghich-ngu',
        linkedLessonIds: ['dang-11'],
        prompt:
          'Chỉ ra và phân tích tác dụng của biện pháp tu từ nghịch ngữ được sử dụng trong dòng thơ: "Có tiếng lặng im cứ gào vang" (Khổ 3).',
        formulaHint:
          'Áp dụng Chuyên đề Nghịch ngữ (Phụ lục 6) kết hợp công thức 3 lớp ý Dạng 11: Chỉ ra cụm nghịch ngữ & cặp yếu tố đối lập A–B (0,25đ) → Tác dụng nghệ thuật tạo cú sốc nhận thức (0,25đ) → Làm nổi bật nghịch lí tâm trạng & thái độ chiêm nghiệm của tác giả (0,50đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra cụm nghịch ngữ & hai yếu tố đối lập A – B',
            points: 0.25,
            answerText:
              'Biện pháp tu từ nghịch ngữ nằm ở cụm từ "tiếng lặng im cứ gào vang", kết hợp trực tiếp hai yếu tố có nghĩa đối lập hoàn toàn: "lặng im" (sự tĩnh lặng tuyệt đối, không phát ra âm thanh) và "tiếng... gào vang" (âm thanh dữ dội, vang động mạnh mẽ).',
            keywords: ['nghịch ngữ', '"tiếng lặng im cứ gào vang"', 'đối lập', '"lặng im"', '"tiếng... gào vang"'],
            passageAnchorIds: ['th2-nghich-ngu'],
            examinerNote:
              'Bắt buộc chỉ rõ cụm nghịch ngữ nguyên văn và gọi tên cặp cực nghĩa đối lập [A] – [B] ngay trong lớp Chỉ ra.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Tác dụng nghệ thuật & kích thích nhận thức',
            points: 0.25,
            answerText:
              'Tạo ấn tượng nghệ thuật mạnh mẽ, gây bất ngờ về mặt nhận thức (tưởng vô lí ở bề mặt nhưng rất có lí ở tầng nghĩa sâu), tạo âm hưởng dội vang và kích thích sự suy ngẫm sâu sắc nơi người đọc.',
            keywords: ['ấn tượng nghệ thuật mạnh mẽ', 'bất ngờ về mặt nhận thức', 'kích thích sự suy ngẫm'],
            passageAnchorIds: ['th2-nghich-ngu'],
            examinerNote:
              'Sử dụng đúng bộ từ khóa nghệ thuật đặc trưng của chuyên đề Nghịch ngữ trong Phụ lục 6.',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Làm nổi bật nghịch lí tâm trạng & thái độ tác giả',
            points: 0.5,
            answerText:
              'Làm nổi bật sự mâu thuẫn trớ trêu, nghịch lí sâu sắc trong trạng thái tâm lí của nhân vật trữ tình: bề ngoài không gian cô tịch, tĩnh lặng tuyệt đối, nhưng bên trong nội tâm lại chất chứa nỗi cô đơn dữ dội, những đợt sóng suy tư và khát khao mãnh liệt đang dội vang không yên. Qua đó thể hiện cái nhìn tinh tế, sự thấu cảm và thái độ chiêm nghiệm sâu sắc của tác giả trước chiều sâu bí ẩn của tâm hồn con người.',
            keywords: ['nghịch lí sâu sắc', 'nỗi cô đơn', 'nội tâm', 'chiêm nghiệm sâu sắc'],
            passageAnchorIds: ['th2-nghich-ngu', 'th2-ngon-nen'],
            examinerNote:
              'Giải mã thuyết phục vì sao sự tĩnh lặng lại "gào vang" trong tâm hồn và chốt đúng sắc thái chiêm nghiệm sâu sắc của tác giả.',
          },
        ],
        commonMistakes: [
          'Nhầm nghịch ngữ thành lỗi diễn đạt vô lí hoặc chỉ gọi tên chung chung là "tương phản" mà không phân tích sự kết hợp hai cực trái nghĩa trong cùng cụm từ.',
          'Quên nêu thái độ chiêm nghiệm, thấu cảm của tác giả nên bị mất 0,25đ ở lớp nội dung.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-14'],
        prompt:
          'Giải thích ý nghĩa của dòng thơ biểu tượng: "Giọt chuông chiều tím ngát bờ sương" (Khổ 4).',
        formulaHint:
          'Áp dụng công thức 3 bước Dạng 14 cho thơ tượng trưng: Nghĩa đen bề mặt (0,25đ) → Nghĩa bóng & sự tương giao giác quan giữa ngoại cảnh và tâm hồn (0,50đ) → Khái quát giá trị biểu đạt & chủ đề (0,25đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Bước 1 — Nghĩa đen (bề mặt)',
            points: 0.25,
            answerText:
              'Về nghĩa đen: Dòng thơ gợi khung cảnh buổi chiều muộn bên bờ sông bảng lảng sương khói, tiếng chuông chiều ngân lên từng nhịp chậm rãi như đọng thành từng giọt, hòa quyện trong sắc tím hoàng hôn và làn hương thoang thoảng lan tỏa khắp không gian.',
            keywords: ['nghĩa đen', 'tiếng chuông chiều', 'sắc tím hoàng hôn', 'bờ sông'],
            passageAnchorIds: ['th2-dong-tuong-giao'],
            examinerNote:
              'Luôn giải nghĩa bề mặt gắn với từng từ khóa ("giọt chuông", "chiều tím", "ngát", "bờ sương") trước khi bước sang tầng tượng trưng.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Bước 2 — Nghĩa bóng & sự tương giao tượng trưng',
            points: 0.5,
            answerText:
              'Về nghĩa bóng: Bằng bút pháp ẩn dụ chuyển đổi cảm giác và sự tương giao đa giác quan đặc trưng của thơ tượng trưng (thính giác "chuông chiều" chuyển hóa thành hình khối thị giác "giọt", sắc màu "tím" và khứu giác "ngát"), dòng thơ biểu trưng cho khoảnh khắc giao hòa huyền diệu giữa thế giới vật chất và thế giới tinh thần. Tiếng chuông trở thành tín hiệu thức tỉnh nội tâm, xoa dịu những xao động cô đơn để tâm hồn bước vào trạng thái lắng sâu, thanh lọc và hoài niệm dịu dàng.',
            keywords: ['nghĩa bóng', 'tương giao', 'ẩn dụ chuyển đổi cảm giác', 'thế giới tinh thần', 'thanh lọc'],
            passageAnchorIds: ['th2-dong-tuong-giao', 'th2-anh-huong'],
            examinerNote:
              'Chìa khóa ăn trọn 0,5đ ở Dạng 14 với thơ tượng trưng: chỉ rõ sự tương giao giác quan và cầu nối giữa ngoại cảnh với cõi tinh thần.',
          },
          {
            id: 'q4-s3',
            layerLabel: 'Bước 3 — Khái quát giá trị nghệ thuật & chủ đề',
            points: 0.25,
            answerText:
              'Dòng thơ kết tinh vẻ đẹp hàm súc, giàu nhạc tính và sức gợi đa thanh của ngôn ngữ tượng trưng; đồng thời gói gọn chủ đề của bài thơ: đi qua những phai nhạt và cô đơn của thời gian, con người vẫn tìm thấy sự trong trẻo, an nhiên trong chiều sâu tâm hồn.',
            keywords: ['hàm súc', 'ngôn ngữ tượng trưng', 'chủ đề', 'trong trẻo'],
            passageAnchorIds: ['th2-dong-tuong-giao', 'th2-anh-huong'],
            examinerNote:
              'Chốt giá trị khái quát của dòng thơ trong việc nâng đỡ chủ đề chung toàn bài.',
          },
        ],
        commonMistakes: [
          'Bỏ qua bước giải nghĩa đen bề mặt hoặc diễn xuôi dòng thơ mà không gọi ra sự tương giao giác quan.',
          'Hiểu dòng thơ hoàn toàn theo hướng bi lụy, không nhận ra độ lắng trong trẻo kết nối với câu kết "Càng thấy lòng trong một ánh hương".',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-20'],
        prompt:
          'Bài thơ "Khúc thu bên bến sương" gợi cho anh/chị liên tưởng đến tác phẩm thơ nào khác (hoặc trải nghiệm thực tế nào của bản thân)? Hãy chỉ ra điểm tương đồng, nét riêng và nhận xét tác động của bài thơ đối với nhận thức, cảm xúc của anh/chị (trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 3 bước Dạng 20: Bước 1 Điểm kết nối / tương đồng với một tác phẩm thơ tượng trưng hoặc trải nghiệm cụ thể (0,75đ) → Bước 2 Nét riêng độc đáo của bài thơ này (0,50đ) → Bước 3 Đánh giá tác động về nhận thức, cảm xúc và thái độ sống (0,75đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Chỉ ra điểm kết nối / tương đồng',
            points: 0.75,
            answerText:
              'Bài thơ "Khúc thu bên bến sương" gợi cho em liên tưởng sâu sắc đến bài thơ "Đây mùa thu tới" của Xuân Diệu. Điểm tương đồng nổi bật giữa hai thi phẩm là cùng mang đậm yếu tố tượng trưng qua những hình ảnh thu mong manh (hàng liễu rũ, chiếc lá rơi, nắng úa, sương mờ), cùng sử dụng bút pháp gợi tả tinh vi bước đi vô hình của thời gian và bộc lộ nỗi cô đơn, nhạy cảm của cái tôi trữ tình trước sự phai tàn của tạo vật.',
            keywords: ['Đây mùa thu tới', 'Xuân Diệu', 'Điểm tương đồng', 'yếu tố tượng trưng', 'thời gian'],
            passageAnchorIds: ['th2-the-tho', 'th2-bt-bong-tg'],
            examinerNote:
              'Chỉ đúng tác phẩm so sánh cùng trường thẩm mĩ tượng trưng và phân tích rõ sự tương đồng cả về hình ảnh lẫn cảm thức thời gian (0,75đ).',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Chỉ ra nét riêng / điểm khác biệt',
            points: 0.5,
            answerText:
              'Tuy nhiên, "Khúc thu bên bến sương" vẫn tạo nên nét riêng đầy lắng đọng: nếu "Đây mùa thu tới" nghiêng về nỗi buồn tê tái, rợn ngợp trước sự chia lìa và cái lạnh đang xâm lấn không gian, thì bài thơ này lại đẩy cảm xúc qua cú sốc nghịch ngữ "tiếng lặng im cứ gào vang" để rồi khép lại bằng sự tỉnh thức, thanh lọc và vẻ đẹp trong trẻo của "một ánh hương" bên trong tâm hồn.',
            keywords: ['nét riêng', 'nỗi buồn tê tái', 'nghịch ngữ', 'tỉnh thức', 'trong trẻo'],
            passageAnchorIds: ['th2-nghich-ngu', 'th2-anh-huong'],
            examinerNote:
              'So sánh trúng sắc thái riêng ở điểm kết bài giúp câu trả lời sắc sảo, tránh nhận xét chung chung.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Đánh giá tác động đến nhận thức, cảm xúc & thái độ sống',
            points: 0.75,
            answerText:
              'Về cảm xúc, bài thơ đánh thức trong em khả năng rung động tinh tế trước những khoảnh khắc tưởng chừng tĩnh lặng của thiên nhiên và đời sống. Về nhận thức, thi phẩm giúp em hiểu rằng nỗi cô đơn hay những mất mát theo thời gian không chỉ để buồn bã mà còn là khoảng lặng quý giá giúp con người đối diện và thanh lọc chính mình. Từ đó, em tự điều chỉnh thái độ sống: biết chậm lại giữa nhịp sống ồn ào, trân trọng từng khoảnh khắc hiện tại và giữ cho tâm hồn mình một "ngọn nến" ấm áp, trong sáng.',
            keywords: ['cảm xúc', 'nhận thức', 'thanh lọc chính mình', 'thái độ sống', 'trân trọng'],
            passageAnchorIds: ['th2-ngon-nen', 'th2-anh-huong'],
            examinerNote:
              'Phân tích đầy đủ cả 3 tầng tác động (cảm xúc – nhận thức – điều chỉnh thái độ sống) đạt trọn 0,75đ.',
          },
        ],
        commonMistakes: [
          'Chỉ kể tên tác phẩm khác hoặc nhắc qua trải nghiệm mà không chỉ rõ điểm giống và nét khác biệt.',
          'Phân tích tác động quá sơ sài, chỉ nói "em thấy bài thơ rất hay và buồn" mà thiếu sự chuyển biến về nhận thức và thái độ sống.',
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3: THƠ CÓ YẾU TỐ SIÊU THỰC / CHIÊM NGHIỆM HIỆN ĐẠI
  // =========================================================================
  {
    id: 'de-tho-03',
    group: 'tho',
    format: 'poem',
    subGenre: 'Thơ có yếu tố siêu thực / chiêm nghiệm hiện đại',
    title: 'Chiếc cầu thang đi ngược vào đêm',
    sourceNote:
      'Bài thơ tự do có yếu tố siêu thực và chiêm nghiệm hiện đại biên soạn mới ngoài SGK, phục vụ luyện thi Đọc hiểu Ngữ văn 12 Sở GD&ĐT TP.HCM.',
    wordCount: 168,
    passage: [
      {
        id: 'k1',
        label: 'Khổ 1',
        text: 'Đêm xuống trên đại lộ gương\nNhững chiếc đồng hồ chảy giọt xuống lòng đường nhựa ướt\nTôi nhìn thấy những ô cửa sổ biết thở dài bằng ánh đèn xanh\nVà một đàn chim giấy bay ra từ ngực người mất ngủ.',
        highlights: [
          {
            anchorId: 'th3-sr-1',
            phrase: 'Những chiếc đồng hồ chảy giọt xuống lòng đường nhựa ướt',
          },
          {
            anchorId: 'th3-nvtt-toi',
            phrase: 'Tôi nhìn thấy',
          },
          {
            anchorId: 'th3-sr-2',
            phrase: 'những ô cửa sổ biết thở dài bằng ánh đèn xanh',
          },
          {
            anchorId: 'th3-sr-3',
            phrase: 'một đàn chim giấy bay ra từ ngực người mất ngủ',
          },
        ],
      },
      {
        id: 'k2',
        label: 'Khổ 2',
        text: 'Trong căn phòng bốn bức tường im tiếng\nBóng tối gập mình thành chiếc cầu thang đi ngược vào ký ức\nTôi bước chậm trên từng bậc sương mờ\nGặp lại đứa trẻ thuở nào ôm chiếc bóng của chính mình ngồi khóc.',
        highlights: [
          {
            anchorId: 'th3-sr-4',
            phrase: 'Bóng tối gập mình thành chiếc cầu thang đi ngược vào ký ức',
          },
          {
            anchorId: 'th3-sr-5',
            phrase: 'Tôi bước chậm trên từng bậc sương mờ',
          },
          {
            anchorId: 'th3-dua-tre',
            phrase: 'Gặp lại đứa trẻ thuở nào ôm chiếc bóng của chính mình ngồi khóc.',
          },
        ],
      },
      {
        id: 'k3',
        label: 'Khổ 3',
        text: 'Ta đã đổi bao nhiêu phút giây tỉnh thức\nĐể mua về những tiếng vỗ tay rỗng tuếch giữa đám đông?\nGiữa thành phố nghìn tầng ánh sáng lạnh\nSao lòng người vẫn khát một đốm lửa nhỏ nhoi?',
        highlights: [
          {
            anchorId: 'th3-chtt-1',
            phrase: 'Ta đã đổi bao nhiêu phút giây tỉnh thức\nĐể mua về những tiếng vỗ tay rỗng tuếch giữa đám đông?',
          },
          {
            anchorId: 'th3-chtt-2',
            phrase: 'Giữa thành phố nghìn tầng ánh sáng lạnh\nSao lòng người vẫn khát một đốm lửa nhỏ nhoi?',
          },
        ],
      },
      {
        id: 'k4',
        label: 'Khổ 4',
        text: 'Tôi nhẹ tay khép cánh cửa ồn ào lại\nLắng nghe hạt mầm xanh tự gọi tên mình trong giấc mơ yên ả\nBởi chỉ khi bước ra khỏi những ồn ào bên ngoài\nCon người mới thực sự tìm thấy chính mình.',
        highlights: [
          {
            anchorId: 'th3-hat-mam',
            phrase: 'Lắng nghe hạt mầm xanh tự gọi tên mình trong giấc mơ yên ả',
          },
          {
            anchorId: 'th3-quan-diem',
            phrase: 'Bởi chỉ khi bước ra khỏi những ồn ào bên ngoài\nCon người mới thực sự tìm thấy chính mình.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-07'],
        prompt:
          'Chỉ ra đầy đủ các hình ảnh mang yếu tố siêu thực, độc đáo xuất hiện trong Khổ 1 và Khổ 2 của bài thơ (trích nguyên văn).',
        formulaHint:
          'Áp dụng Dạng 7: Tìm những kết hợp hình ảnh lạ hóa, vượt khỏi logic vật lí thông thường mở vào thế giới tiềm thức ở cả Khổ 1 và Khổ 2, trích nguyên văn trong ngoặc kép "...".',
        rubricSegments: [
          {
            id: 'q1-s1',
            layerLabel: 'Lớp 1 — Các hình ảnh siêu thực ở Khổ 1',
            points: 0.25,
            answerText:
              'Các hình ảnh siêu thực ở Khổ 1 gồm: "Những chiếc đồng hồ chảy giọt xuống lòng đường nhựa ướt"; "những ô cửa sổ biết thở dài bằng ánh đèn xanh"; "một đàn chim giấy bay ra từ ngực người mất ngủ".',
            keywords: ['đồng hồ chảy giọt', 'ô cửa sổ biết thở dài bằng ánh đèn xanh', 'đàn chim giấy bay ra từ ngực'],
            passageAnchorIds: ['th3-sr-1', 'th3-sr-2', 'th3-sr-3'],
            examinerNote:
              'Trích đầy đủ cả 3 hình ảnh lạ hóa đặc trưng của bút pháp siêu thực ở Khổ 1.',
          },
          {
            id: 'q1-s2',
            layerLabel: 'Lớp 2 — Các hình ảnh siêu thực ở Khổ 2',
            points: 0.25,
            answerText:
              'Các hình ảnh siêu thực ở Khổ 2 gồm: "Bóng tối gập mình thành chiếc cầu thang đi ngược vào ký ức"; "bước chậm trên từng bậc sương mờ" (và hình ảnh "đứa trẻ thuở nào ôm chiếc bóng của chính mình ngồi khóc").',
            keywords: ['Bóng tối gập mình thành chiếc cầu thang', 'từng bậc sương mờ', 'ôm chiếc bóng của chính mình'],
            passageAnchorIds: ['th3-sr-4', 'th3-sr-5', 'th3-dua-tre'],
            examinerNote:
              'Không bỏ sót Khổ 2; trích nguyên văn trong ngoặc kép giúp giữ trọn từ khóa ăn điểm.',
          },
        ],
        commonMistakes: [
          'Chỉ trích 1–2 hình ảnh đầu ở Khổ 1 rồi dừng lại, bỏ sót hình ảnh "chiếc cầu thang đi ngược vào ký ức" ở Khổ 2.',
          'Tóm tắt ý bằng lời riêng thay vì trích dẫn nguyên văn từ bài thơ.',
        ],
      },
      {
        number: 2,
        level: 'nhan-biet',
        points: 0.5,
        linkedLessonIds: ['dang-06'],
        prompt:
          'Xác định nhân vật trữ tình và nêu các sắc thái cảm xúc chính của nhân vật trữ tình trong bài thơ.',
        formulaHint:
          'Áp dụng Dạng 6: Gạch đầu dòng 1 gọi rõ nhân vật trữ tình (xưng "tôi" / "ta") (0,25đ); gạch đầu dòng 2 nêu đủ các sắc thái cảm xúc vận động từ băn khoăn, cô đơn đến lắng dịu, thức tỉnh (0,25đ).',
        rubricSegments: [
          {
            id: 'q2-s1',
            layerLabel: 'Lớp 1 — Xác định nhân vật trữ tình',
            points: 0.25,
            answerText:
              'Nhân vật trữ tình: Người xưng "tôi" (có lúc hòa nhập thành "ta" mang tính khái quát) — chủ thể đang trực tiếp quan sát đô thị về đêm và đối thoại với thế giới nội tâm của chính mình.',
            keywords: ['Nhân vật trữ tình', 'xưng "tôi"', '"ta"'],
            passageAnchorIds: ['th3-nvtt-toi', 'th3-chtt-1'],
            examinerNote:
              'Gọi chính xác nhân vật trữ tình xưng "tôi" (mở rộng sang "ta" ở Khổ 3) để đạt 0,25đ.',
          },
          {
            id: 'q2-s2',
            layerLabel: 'Lớp 2 — Nêu sắc thái cảm xúc chính',
            points: 0.25,
            answerText:
              'Sắc thái cảm xúc chính: Vận động từ nỗi cô đơn, xót xa, trăn trở, day dứt trước sự lạc lõng giữa phố thị ồn ào đến tâm thế lắng dịu, thanh thản và tỉnh thức khi quay về lắng nghe bản thể chân thật bên trong mình.',
            keywords: ['cô đơn', 'trăn trở', 'day dứt', 'lắng dịu', 'tỉnh thức'],
            passageAnchorIds: ['th3-dua-tre', 'th3-chtt-2', 'th3-hat-mam'],
            examinerNote:
              'Nêu được đầy đủ sự chuyển biến cảm xúc (trăn trở, cô đơn → lắng dịu, tỉnh thức) thay vì chỉ ghi một tính từ đơn lẻ.',
          },
        ],
        commonMistakes: [
          'Bỏ sót vế nêu sắc thái cảm xúc hoặc chỉ nêu một chiều "buồn bã" mà quên sắc thái tỉnh thức ở Khổ 4.',
          'Nhầm "đứa trẻ thuở nào" là nhân vật trữ tình duy nhất thay vì người xưng "tôi".',
        ],
      },
      {
        number: 3,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-11'],
        prompt:
          'Chỉ ra và phân tích tác dụng của biện pháp tu từ câu hỏi tu từ và tương phản được sử dụng trong Khổ 3 của bài thơ.',
        formulaHint:
          'Áp dụng công thức 3 lớp ý Dạng 11: Chỉ ra 2 câu hỏi tu từ & các cặp tương phản nguyên văn (0,25đ) → Tác dụng nghệ thuật cho từng biện pháp (0,25đ) → Tác dụng nội dung & thái độ tác giả (0,50đ).',
        rubricSegments: [
          {
            id: 'q3-s1',
            layerLabel: 'Lớp 1 — Chỉ ra câu hỏi tu từ & hình ảnh tương phản',
            points: 0.25,
            answerText:
              'Biện pháp câu hỏi tu từ thể hiện qua hai câu hỏi không cần lời đáp trực tiếp: "Ta đã đổi bao nhiêu phút giây tỉnh thức / Để mua về những tiếng vỗ tay rỗng tuếch giữa đám đông?" và "Giữa thành phố nghìn tầng ánh sáng lạnh / Sao lòng người vẫn khát một đốm lửa nhỏ nhoi?". Kết hợp biện pháp tương phản (đối lập) giữa "phút giây tỉnh thức" >< "tiếng vỗ tay rỗng tuếch", giữa "thành phố nghìn tầng ánh sáng lạnh" >< "một đốm lửa nhỏ nhoi".',
            keywords: ['câu hỏi tu từ', 'tương phản', '"phút giây tỉnh thức"', '"tiếng vỗ tay rỗng tuếch"', '"một đốm lửa nhỏ nhoi"'],
            passageAnchorIds: ['th3-chtt-1', 'th3-chtt-2'],
            examinerNote:
              'Chỉ đủ cả hai biện pháp đề hỏi (câu hỏi tu từ + tương phản) kèm trích dẫn nguyên văn ở Khổ 3.',
          },
          {
            id: 'q3-s2',
            layerLabel: 'Lớp 2 — Tác dụng về mặt nghệ thuật',
            points: 0.25,
            answerText:
              'Câu hỏi tu từ tạo giọng điệu băn khoăn, day dứt, chất vấn nội tâm và khơi gợi suy ngẫm sâu xa nơi người đọc; kết hợp phép tương phản tạo sự đối lập gay gắt, làm nổi bật mâu thuẫn sắc nét và tăng sức biểu đạt, ám ảnh cho đoạn thơ.',
            keywords: ['băn khoăn, day dứt', 'khơi gợi suy ngẫm', 'đối lập gay gắt', 'mâu thuẫn'],
            passageAnchorIds: ['th3-chtt-1', 'th3-chtt-2'],
            examinerNote:
              'Bao phủ đúng từ khóa nghệ thuật của cả câu hỏi tu từ (băn khoăn, day dứt, khơi gợi suy ngẫm) lẫn tương phản (đối lập gay gắt, mâu thuẫn).',
          },
          {
            id: 'q3-s3',
            layerLabel: 'Lớp 3 — Tác dụng về mặt nội dung & thái độ tác giả',
            points: 0.5,
            answerText:
              'Phơi bày nghịch lí của con người hiện đại: càng chìm đắm trong ánh sáng vật chất hào nhoáng và sự tung hô hư ảo của đám đông, tâm hồn càng dễ trống rỗng, cô đơn và khao khát hơi ấm chân thành. Qua đó thể hiện nỗi trăn trở sâu sắc, thái độ phê phán lối sống chạy theo hư danh và lời thức tỉnh nhẹ nhàng nhưng thấm thía của tác giả.',
            keywords: ['nghịch lí', 'con người hiện đại', 'trống rỗng', 'trăn trở sâu sắc', 'thức tỉnh'],
            passageAnchorIds: ['th3-chtt-1', 'th3-chtt-2'],
            examinerNote:
              'Gắn sát tác dụng nội dung với khủng hoảng giá trị của đời sống hiện đại và thái độ trăn trở, thức tỉnh của tác giả (0,50đ).',
          },
        ],
        commonMistakes: [
          'Chỉ phân tích câu hỏi tu từ mà bỏ quên biện pháp tương phản (hoặc ngược lại).',
          'Nêu tác dụng chung chung "tạo điểm nhấn cho câu thơ" mà không giải mã được mâu thuẫn giữa hào nhoáng bên ngoài và sự trống rỗng bên trong.',
        ],
      },
      {
        number: 4,
        level: 'thong-hieu',
        points: 1.0,
        linkedLessonIds: ['dang-15', 'dang-17'],
        prompt:
          'Nhận xét thái độ của tác giả và nêu chủ đề, tư tưởng chính của bài thơ trên.',
        formulaHint:
          'Áp dụng kết hợp Dạng 15 & Dạng 17: Khái quát thái độ tác giả bằng 2–3 tính từ chuẩn + dẫn chứng ngắn nguyên văn (0,50đ) → Nêu rõ Chủ đề và Tư tưởng/Thông điệp chính của bài thơ (0,50đ).',
        rubricSegments: [
          {
            id: 'q4-s1',
            layerLabel: 'Lớp 1 — Nhận xét thái độ tác giả (kèm chứng minh ngắn)',
            points: 0.5,
            answerText:
              'Tác giả thể hiện thái độ trăn trở, chiêm nghiệm sâu sắc, giàu lòng trắc ẩn trước những tổn thương cô đơn của con người hiện đại, đồng thời gửi gắm niềm tin dịu dàng vào khả năng tự chữa lành. Điều đó được chứng minh rõ qua nỗi xót xa khi nhìn "đứa trẻ thuở nào ôm chiếc bóng của chính mình ngồi khóc", lời tự vấn về "những tiếng vỗ tay rỗng tuếch" và khoảnh khắc lắng nghe "hạt mầm xanh tự gọi tên mình trong giấc mơ yên ả".',
            keywords: ['trăn trở', 'chiêm nghiệm sâu sắc', 'trắc ẩn', 'tự chữa lành', 'hạt mầm xanh tự gọi tên mình'],
            passageAnchorIds: ['th3-dua-tre', 'th3-chtt-1', 'th3-hat-mam'],
            examinerNote:
              'Đảm bảo đủ công thức Dạng 15: gọi đúng tính từ thái độ + bắt buộc trích dẫn ngắn nguyên văn trong ngoặc kép.',
          },
          {
            id: 'q4-s2',
            layerLabel: 'Lớp 2 — Nêu chủ đề & tư tưởng chính của bài thơ',
            points: 0.5,
            answerText:
              'Chủ đề: Bài thơ phản ánh nỗi cô đơn, cảm giác đánh mất bản thân của con người giữa nhịp sống đô thị vội vã và hành trình quay vào bên trong tìm lại sự bình yên. Tư tưởng chính: Tác giả khẳng định giá trị của khoảng lặng tự vấn, nhắn nhủ con người đừng đánh đổi sự tỉnh thức lấy hư danh bề mặt mà hãy biết nâng niu "đốm lửa nhỏ nhoi" và "hạt mầm xanh" chân thật trong tâm hồn.',
            keywords: ['Chủ đề', 'đánh mất bản thân', 'Tư tưởng chính', 'khoảng lặng tự vấn', 'sự tỉnh thức'],
            passageAnchorIds: ['th3-chtt-2', 'th3-hat-mam', 'th3-quan-diem'],
            examinerNote:
              'Tách mạch lạc hai vế "Chủ đề" và "Tư tưởng chính" theo chuẩn Khung A Dạng 17 để đạt trọn 0,50đ.',
          },
        ],
        commonMistakes: [
          'Nhận xét thái độ tác giả nhưng quên trích dẫn chứng nguyên văn từ bài thơ → mất 0,25đ.',
          'Gộp chung chủ đề và tư tưởng thành một câu quá sơ sài, không bật lên thông điệp tìm lại bản thể chân thật.',
        ],
      },
      {
        number: 5,
        level: 'van-dung',
        points: 2.0,
        linkedLessonIds: ['dang-18'],
        prompt:
          'Khổ cuối bài thơ viết: "Bởi chỉ khi bước ra khỏi những ồn ào bên ngoài / Con người mới thực sự tìm thấy chính mình." Anh/Chị có đồng tình với quan điểm trên không? Vì sao? (Trình bày khoảng 8–12 dòng).',
        formulaHint:
          'Áp dụng khung 4 bước Dạng 18 theo hướng Đồng tình một phần (vì dòng thơ chứa cụm tuyệt đối "chỉ khi... mới thực sự"): Chốt lập trường (0,25đ) → Lí giải mặt đúng với 2 lí lẽ (0,75đ) → Phản đề nhẹ chỉ rõ vai trò của dấn thân, trải nghiệm (0,50đ) → Liên hệ hành động bản thân (0,50đ).',
        rubricSegments: [
          {
            id: 'q5-s1',
            layerLabel: 'Bước 1 — Khẳng định rõ lập trường (Đồng tình một phần)',
            points: 0.25,
            answerText:
              'Em đồng tình một phần với quan điểm trong hai dòng thơ: "Bởi chỉ khi bước ra khỏi những ồn ào bên ngoài / Con người mới thực sự tìm thấy chính mình."',
            keywords: ['đồng tình một phần', 'ồn ào bên ngoài', 'tìm thấy chính mình'],
            passageAnchorIds: ['th3-quan-diem'],
            examinerNote:
              'Nhạy bén trước từ khóa tuyệt đối "chỉ khi... mới thực sự", chọn lập trường "đồng tình một phần" thể hiện tư duy phản biện sắc sảo.',
          },
          {
            id: 'q5-s2',
            layerLabel: 'Bước 2 — Lí giải chiều đúng (ít nhất 2 lí lẽ)',
            points: 0.75,
            answerText:
              'Ở khía cạnh hợp lí, những khoảng lặng tách khỏi náo nhiệt bên ngoài đóng vai trò vô cùng quan trọng trong hành trình thấu hiểu bản thân. Thứ nhất, khi tạm rời xa mạng xã hội, áp lực so sánh và những "tiếng vỗ tay rỗng tuếch" của đám đông, ta mới đủ tỉnh táo để lắng nghe cảm xúc thật, nhận diện đam mê và giá trị cốt lõi của mình. Thứ hai, sự tĩnh lặng giúp tâm trí được nghỉ ngơi, hồi phục năng lượng và tránh đưa ra những lựa chọn vội vàng chạy theo số đông.',
            keywords: ['khoảng lặng', 'Thứ nhất', 'cảm xúc thật', 'Thứ hai', 'chạy theo số đông'],
            passageAnchorIds: ['th3-chtt-1', 'th3-hat-mam'],
            examinerNote:
              'Đủ 2 lí lẽ mạch lạc, có liên kết tự nhiên với hình ảnh trong bài thơ để ăn trọn 0,75đ.',
          },
          {
            id: 'q5-s3',
            layerLabel: 'Bước 3 — Phản đề nhẹ / Mở rộng góc nhìn',
            points: 0.5,
            answerText:
              'Tuy nhiên, nếu khẳng định "chỉ khi" bước ra khỏi thế giới bên ngoài mới tìm thấy chính mình thì lại có phần phiến diện. Con người không chỉ hiểu mình trong căn phòng đóng kín mà còn khám phá năng lực, giới hạn và bản lĩnh thật sự thông qua quá trình dấn thân, va chạm, lắng nghe phản hồi và cống hiến giữa cộng đồng. Nếu tuyệt đối hóa sự tách biệt, ta dễ rơi vào cô lập, tự thu mình và đánh mất cơ hội trưởng thành cùng cuộc đời.',
            keywords: ['Tuy nhiên', 'phiến diện', 'dấn thân', 'cống hiến', 'cô lập'],
            passageAnchorIds: ['th3-quan-diem'],
            examinerNote:
              'Phản đề nhẹ nhàng mà thuyết phục: chỉ ra bản thể được hoàn thiện bằng cả khoảng lặng bên trong lẫn sự dấn thân ngoài xã hội.',
          },
          {
            id: 'q5-s4',
            layerLabel: 'Bước 4 — Liên hệ bản thân & hành động cụ thể',
            points: 0.5,
            answerText:
              'Là học sinh lớp 12 đứng trước ngã rẽ chọn ngành, chọn nghề, em chọn kết hợp hài hòa cả hai phương diện: mỗi ngày dành một khoảng lặng đọc sách, viết nhật ký mục tiêu không điện thoại để lắng nghe bản thân; đồng thời chủ động tham gia hoạt động tập thể, trao đổi với thầy cô và trải nghiệm thực tế để kiểm chứng năng lực thật của mình.',
            keywords: ['học sinh lớp 12', 'hài hòa', 'khoảng lặng đọc sách', 'trải nghiệm thực tế'],
            passageAnchorIds: [],
            examinerNote:
              'Liên hệ sát bối cảnh hướng nghiệp lớp 12 với giải pháp cân bằng, thiết thực và giàu tính thuyết phục.',
          },
        ],
        commonMistakes: [
          'Chọn "hoàn toàn đồng tình" mà không nhận ra tính tuyệt đối của cụm từ "chỉ khi... mới thực sự".',
          'Viết thiếu bước phản đề hoặc phần liên hệ bản thân quá ngắn, thiếu hành động cụ thể.',
        ],
      },
    ],
  },
];
