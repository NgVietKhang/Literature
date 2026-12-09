/**
 * Toàn bộ 4 Chuyên đề Tiếng Việt trọng tâm theo Phụ lục 6 — Kỳ thi chung HK1
 * Ngữ văn 12 (Sở GD&ĐT TP.HCM, năm học 2026–2027):
 * 1. Nói mỉa ('noi-mia')
 * 2. Nghịch ngữ ('nghich-ngu')
 * 3. Lỗi logic và cách sửa ('loi-logic')
 * 4. Lỗi câu mơ hồ và cách sửa ('cau-mo-ho')
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md` (Phần 3)
 * Hợp đồng dữ liệu: `VietnameseTopic` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').VietnameseTopic[]} */
export const vietnameseTopics = [
  /* ==========================================================================
     CHUYÊN ĐỀ 1: BIỆN PHÁP TU TỪ NÓI MỈA
     ========================================================================== */
  {
    id: 'noi-mia',
    title: 'Biện pháp tu từ Nói mỉa',
    shortTitle: 'Nói mỉa',
    subtitle:
      'Mượn lớp vỏ từ ngữ khen ngợi, lịch sự hoặc trang trọng để châm biếm, vạch trần sự giả tạo, lố bịch ở tầng nghĩa ngầm.',
    appendixRef: 'Phụ lục 6 — Kiến thức Tiếng Việt Ngữ văn 12 (Sở GD&ĐT TP.HCM)',
    definition:
      'Nói mỉa là biện pháp tu từ dùng những từ ngữ có nghĩa bề ngoài khen ngợi, lịch sự, trang trọng nhưng đặt trong ngữ cảnh đối lập nhằm truyền đạt hàm ý chê bai, châm biếm, mỉa mai ngược lại với điều được nói ra.',
    recognitionCues: [
      'Từ ngữ mang sắc thái khen ngợi, tôn vinh được đặt trong dấu ngoặc kép (ví dụ: "tài năng", "nhà đạo đức", "người có hiếu", "bậc thượng lưu").',
      'Giọng văn cố tình trang trọng, hoa mĩ hoặc lễ phép quá mức nhưng lại đặt cạnh ngữ cảnh lố bịch, tầm thường, nhỏ nhen.',
      'Tồn tại độ vênh (mâu thuẫn) rõ rệt giữa nghĩa bề mặt của lời nói với hành vi, bản chất thực tế của đối tượng được miêu tả ngay trước hoặc sau đó.',
      'Thường xuất hiện dày đặc trong tiểu thuyết trào phúng, truyện ngắn châm biếm và văn bản nghị luận xã hội phê phán thói hư tật xấu.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chỉ ra biểu hiện của biện pháp nói mỉa',
        points: '0,25đ',
        template:
          'Biện pháp tu từ nói mỉa được thể hiện qua từ ngữ/cách nói "[trích dẫn nguyên văn từ ngữ nói mỉa]" trong ngữ cảnh [tóm tắt ngắn ngữ cảnh trái ngược].',
        tips: 'Bắt buộc trích đúng từ ngữ mang sắc thái mỉa mai trong ngoặc kép (giữ nguyên dấu hiệu hình thức nếu văn bản gốc có ngoặc kép).',
        placeholders: [
          {
            token: '[trích dẫn nguyên văn từ ngữ nói mỉa]',
            hint: 'Chép chính xác từ hoặc cụm từ khen ngợi bề mặt dùng để châm biếm.',
            example: 'nhà đạo đức mạng',
          },
          {
            token: '[tóm tắt ngắn ngữ cảnh trái ngược]',
            hint: 'Nêu nhanh hành động hoặc thực tế lố bịch đi kèm làm bật lên hàm ý ngược.',
            example: 'nhân vật sẵn sàng công kích, miệt thị người khác khi chưa kiểm chứng sự thật',
          },
        ],
      },
      {
        label: 'Bước 2 — Tác dụng 1: Tạo sắc thái biểu cảm châm biếm',
        points: '0,25đ',
        template:
          'Tạo sắc thái [châm biếm, mỉa mai sâu cay / hài hước mà thấm thía], giúp câu văn thêm sắc sảo, linh hoạt và giàu sức gợi.',
        tips: 'Đây là lớp tác dụng nghệ thuật đặc thù của nói mỉa — tránh viết chung chung "làm câu văn hay hơn".',
        placeholders: [
          {
            token: '[châm biếm, mỉa mai sâu cay / hài hước mà thấm thía]',
            hint: 'Chọn sắc thái sát với giọng điệu văn bản (mỉa mai nhẹ nhàng, trào phúng sâu cay hoặc đả kích sắc bén).',
            example: 'châm biếm, mỉa mai sâu cay, hài hước mà thấm thía',
          },
        ],
      },
      {
        label: 'Bước 3 — Tác dụng 2: Vạch trần bản chất đối tượng',
        points: '0,25đ',
        template:
          'Vạch trần bản chất [giả tạo / lố bịch / thói hư tật xấu cụ thể] của [đối tượng được nói tới], làm nổi bật sự trái ngược giữa vẻ ngoài hào nhoáng và thực chất bên trong.',
        tips: 'Gắn trực tiếp vào nhân vật hoặc hiện tượng xã hội cụ thể trong ngữ liệu để không bị đánh giá là thuộc lòng công thức.',
        placeholders: [
          {
            token: '[giả tạo / lố bịch / thói hư tật xấu cụ thể]',
            hint: 'Gọi đúng thói xấu bị phơi bày: thói đạo đức giả, sự ích kỉ, tính hám danh, thói học đối phó...',
            example: 'giả tạo, thích phán xét nhưng thiếu lòng trắc ẩn',
          },
          {
            token: '[đối tượng được nói tới]',
            hint: 'Nêu tên nhân vật, tầng lớp hoặc hiện tượng xã hội trong đề.',
            example: 'một bộ phận cư dân mạng cực đoan',
          },
        ],
      },
      {
        label: 'Bước 4 — Tác dụng 3: Thể hiện thái độ của tác giả',
        points: '0,25đ',
        template:
          'Qua đó thể hiện thái độ [phê phán, khinh bỉ, không đồng tình] của tác giả, đồng thời khơi gợi sự tỉnh táo và suy ngẫm nơi người đọc.',
        tips: 'Chốt rõ sắc thái thái độ của người viết (phê phán nhẹ nhàng, mỉa mai cay đắng hay lên án khinh bỉ).',
        placeholders: [
          {
            token: '[phê phán, khinh bỉ, không đồng tình]',
            hint: 'Chọn cụm từ chỉ đúng mức độ thái độ của tác giả trong ngữ liệu.',
            example: 'phê phán gay gắt, mỉa mai và không đồng tình',
          },
        ],
      },
    ],
    examples: [
      {
        id: 'nm-ex-01',
        source: 'Minh họa văn học trào phúng (kiểu tiểu thuyết hiện thực phê phán)',
        original:
          'Đúng là một "người con có hiếu" bậc nhất: cụ cố vừa nhắm mắt, anh ta đã vội vàng gọi thợ chụp ảnh để đăng bài kể công săn sóc suốt mấy ngày liền.',
        analysisSteps: [
          'Chỉ ra: Biện pháp nói mỉa nằm ở cụm từ khen ngợi đặt trong ngoặc kép "người con có hiếu" bậc nhất.',
          'Độ vênh ngữ nghĩa: Bề mặt ca ngợi đạo hiếu mẫu mực, nhưng ngữ cảnh phía sau lại phơi bày hành vi phô trương, biến nỗi đau tang sự thành dịp đánh bóng bản thân.',
          'Tác dụng nghệ thuật & nội dung: Tạo giọng điệu châm biếm sâu cay, hài hước mà thấm thía; lột trần bản chất giả tạo, hám danh và sự vô cảm của nhân vật.',
          'Thái độ tác giả: Bày tỏ sự phê phán, khinh bỉ lối sống hình thức và nhắc nhở giá trị chân thành của lòng hiếu thảo.',
        ],
        modelAnswer:
          '- Chỉ ra: Biện pháp tu từ nói mỉa thể hiện qua cụm từ "người con có hiếu" bậc nhất.\n- Tác dụng:\n  + Tạo sắc thái châm biếm, mỉa mai sâu cay, hài hước mà thấm thía.\n  + Vạch trần bản chất giả tạo, vụ lợi và lối sống phô trương, vô cảm của nhân vật ngay trong biến cố gia đình.\n  + Thể hiện thái độ phê phán, khinh bỉ, không đồng tình của tác giả đối với những kẻ mượn danh đạo đức để đánh bóng tên tuổi.',
      },
      {
        id: 'nm-ex-02',
        source: 'Minh họa nghị luận xã hội — Văn hóa ứng xử trên mạng',
        original:
          'Thật đáng nể cho những "nhà đạo đức" bàn phím: họ chưa từng đọc quá ba dòng tin tức nhưng sẵn sàng tuyên án cuộc đời người khác chỉ bằng vài bình luận cay nghiệt.',
        analysisSteps: [
          'Chỉ ra: Nói mỉa thể hiện ở cụm "Thật đáng nể" kết hợp danh xưng trang trọng đặt trong ngoặc kép "nhà đạo đức".',
          'Độ vênh ngữ nghĩa: Mượn lời tán dương như bậc hiền triết để gọi những người vội vã quy chụp, thiếu hiểu biết và thiếu lòng bao dung.',
          'Tác dụng: Tạo sắc thái mỉa mai sắc bén; vạch trần thói phán xét hồ đồ, đạo đức giả và sự độc hại của bạo lực ngôn từ trên không gian mạng.',
          'Thái độ tác giả: Phê phán gay gắt, cảnh tỉnh người đọc về trách nhiệm phát ngôn.',
        ],
        modelAnswer:
          '- Chỉ ra: Biện pháp nói mỉa thể hiện qua cách gọi "Thật đáng nể" và cụm từ trong ngoặc kép "nhà đạo đức".\n- Tác dụng:\n  + Tạo sắc thái châm biếm sâu cay, làm tăng sức thuyết phục và độ sắc bén cho lập luận.\n  + Vạch trần bản chất giả tạo, thói phán xét hồ đồ và sự tàn nhẫn của những kẻ gây bạo lực ngôn từ trên mạng xã hội.\n  + Thể hiện thái độ phê phán kiên quyết, không đồng tình của tác giả, qua đó nhắc nhở cộng đồng phải tỉnh táo và nhân văn khi phát ngôn.',
      },
      {
        id: 'nm-ex-03',
        source: 'Minh họa văn xuôi đời sống — Thói học đối phó',
        original:
          'Cậu ấy quả là một "tài năng" hiếm có: suốt học kỳ chỉ bận lướt điện thoại, vậy mà đêm trước ngày thi vẫn tự tin tìm bài văn mẫu để chép lại nguyên si.',
        analysisSteps: [
          'Chỉ ra: Biện pháp nói mỉa thể hiện qua cụm từ "tài năng" hiếm có (đặt từ khen trong ngoặc kép).',
          'Độ vênh ngữ nghĩa: Ca ngợi như người xuất chúng nhưng hành vi thực tế lại là sự lười biếng, ỷ lại và gian lận thi cử.',
          'Tác dụng: Tạo giọng điệu hài hước pha lẫn mỉa mai kín đáo; phê phán thói học đối phó, chạy theo điểm số ảo của một bộ phận học sinh.',
          'Thái độ tác giả: Không đồng tình, nhắc nhở nhẹ nhàng mà thấm thía về tinh thần tự học trung thực.',
        ],
        modelAnswer:
          '- Chỉ ra: Biện pháp nói mỉa nằm ở cụm từ "tài năng" hiếm có.\n- Tác dụng:\n  + Tạo sắc thái hài hước mà thấm thía, mỉa mai nhẹ nhàng nhưng sâu cay.\n  + Vạch trần thói lười biếng, học đối phó và tâm lí ỷ lại vào văn mẫu của nhân vật.\n  + Thể hiện thái độ phê phán, không đồng tình của người viết, khuyến khích thái độ học tập nghiêm túc, trung thực.',
      },
      {
        id: 'nm-ex-04',
        source: 'Minh họa tiểu thuyết châm biếm — Giọng trang trọng lố bịch',
        original:
          'Ngài trưởng phòng trang trọng bước vào phòng họp muộn bốn mươi phút, chậm rãi chỉnh cà vạt rồi hùng hồn giảng giải về kỷ luật giờ giấc cho cấp dưới.',
        analysisSteps: [
          'Chỉ ra: Biện pháp nói mỉa không cần ngoặc kép, thể hiện qua chuỗi từ ngữ trang trọng quá mức ("Ngài trưởng phòng", "trang trọng", "chậm rãi", "hùng hồn") đặt cạnh chi tiết "muộn bốn mươi phút".',
          'Độ vênh ngữ nghĩa: Tôn vinh phong thái uy nghiêm cho một hành vi thiếu gương mẫu, nói một đằng làm một nẻo.',
          'Tác dụng: Tạo tiếng cười châm biếm sắc sảo; lột tả sự lố bịch, thói quan liêu và lối hành xử thiếu chuẩn mực của nhân vật.',
          'Thái độ tác giả: Chế giễu, phê phán sự giả dối và thói sính hình thức trong môi trường công sở.',
        ],
        modelAnswer:
          '- Chỉ ra: Biện pháp nói mỉa thể hiện qua các từ ngữ mang sắc thái tôn kính, trang trọng quá mức ("Ngài trưởng phòng", "trang trọng", "hùng hồn") đặt cạnh chi tiết "muộn bốn mươi phút".\n- Tác dụng:\n  + Tạo giọng điệu châm biếm sâu cay, hài hước mà đầy sức tố cáo.\n  + Vạch trần bản chất giả tạo, lố bịch và thói "nói một đằng, làm một nẻo" của nhân vật.\n  + Thể hiện thái độ mỉa mai, khinh bỉ và phê phán mạnh mẽ của tác giả.',
      },
    ],
    pitfalls: [
      'Hiểu từ ngữ khen ngợi theo nghĩa đen (ví dụ cho rằng tác giả đang ca ngợi "tài năng" hay "nhà đạo đức") → sai hoàn toàn hướng phân tích.',
      'Nhầm lẫn Nói mỉa với Nghịch ngữ: Nói mỉa dùng lời khen ngược với ngữ cảnh; còn Nghịch ngữ đặt trực tiếp hai yếu tố trái nghĩa cạnh nhau trong cùng cụm từ/mệnh đề.',
      'Gọi tên biện pháp nói mỉa nhưng quên trích dẫn từ ngữ gốc trong ngoặc kép → mất ngay 0,25đ lớp Chỉ ra.',
      'Chỉ ghi chung chung "tạo sắc thái châm biếm" mà không chỉ rõ vạch trần bản chất gì của đối tượng nào → mất 0,50đ lớp nội dung và thái độ.',
    ],
    relatedExamIds: [],
  },

  /* ==========================================================================
     CHUYÊN ĐỀ 2: BIỆN PHÁP TU TỪ NGHỊCH NGỮ
     ========================================================================== */
  {
    id: 'nghich-ngu',
    title: 'Biện pháp tu từ Nghịch ngữ',
    shortTitle: 'Nghịch ngữ',
    subtitle:
      'Kết hợp trực diện hai yếu tố trái nghĩa trong cùng một cụm từ hoặc mệnh đề — tưởng vô lí ở bề mặt nhưng bùng nổ chiều sâu ở tầng nghĩa ngầm.',
    appendixRef: 'Phụ lục 6 — Kiến thức Tiếng Việt Ngữ văn 12 (Sở GD&ĐT TP.HCM)',
    definition:
      'Nghịch ngữ là biện pháp tu từ kết hợp hai từ hoặc cụm từ có nghĩa đối lập, trái ngược nhau trong cùng một cụm từ hoặc một mệnh đề. Sự kết hợp ấy tưởng chừng vô lí về logic bề mặt nhưng lại rất có lí ở tầng nghĩa sâu, giúp phơi bày những mâu thuẫn trớ trêu của hiện thực hoặc tâm trạng.',
    recognitionCues: [
      'Hai từ/cụm từ trái nghĩa nhau đứng kết hợp trực tiếp trong cùng một cụm danh từ, cụm động từ hoặc mệnh đề (cấu trúc A + B đối chọi nhau).',
      'Gây cú sốc nhận thức ngay lần đọc đầu tiên (tưởng như vô lí), buộc người đọc dừng lại giải mã tầng nghĩa ẩn sâu.',
      '5 ví dụ kinh điển cần thuộc lòng: "Hạnh phúc của một tang gia", "tiếng im lặng gào thét", "chết đứng", "vinh quang đắng cay", "kẻ ăn mày giàu có".',
      'Phân biệt với lỗi logic: Nghịch ngữ là sự cố ý sáng tạo nghệ thuật mang tầng nghĩa sâu sắc; còn lỗi logic mâu thuẫn ngữ nghĩa là sự sai sót vô ý khiến câu vô nghĩa.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chỉ ra cụm nghịch ngữ và cặp yếu tố đối lập A – B',
        points: '0,25đ',
        template:
          'Biện pháp tu từ nghịch ngữ nằm ở cụm từ "[trích dẫn cụm nghịch ngữ]" (kết hợp trực tiếp hai yếu tố đối lập là [yếu tố A] và [yếu tố B]).',
        tips: 'Phải tách chỉ rõ hai cực đối lập [A] và [B] ngay trong ngoặc đơn để giám khảo thấy bạn nắm đúng bản chất cấu tạo nghịch ngữ.',
        placeholders: [
          {
            token: '[trích dẫn cụm nghịch ngữ]',
            hint: 'Trích nguyên văn cụm từ chứa hai yếu tố trái ngược nhau.',
            example: 'Hạnh phúc của một tang gia',
          },
          {
            token: '[yếu tố A]',
            hint: 'Gọi tên yếu tố nghĩa thứ nhất trong cụm nghịch ngữ.',
            example: 'hạnh phúc (niềm vui sướng)',
          },
          {
            token: '[yếu tố B]',
            hint: 'Gọi tên yếu tố nghĩa trái ngược đứng cạnh yếu tố thứ nhất.',
            example: 'tang gia (nhà có người mất, nỗi đau thương)',
          },
        ],
      },
      {
        label: 'Bước 2 — Tác dụng 1: Tạo ấn tượng mạnh & kích thích suy ngẫm',
        points: '0,25đ',
        template:
          'Tạo ấn tượng nghệ thuật mạnh mẽ, gây bất ngờ về mặt nhận thức và kích thích sự suy ngẫm sâu sắc nơi người đọc.',
        tips: 'Dùng đúng bộ từ khóa nghệ thuật đặc trưng của nghịch ngữ: "ấn tượng mạnh mẽ", "bất ngờ về mặt nhận thức", "kích thích suy ngẫm".',
        placeholders: [],
      },
      {
        label: 'Bước 3 — Tác dụng 2: Làm nổi bật nghịch lí sâu sắc của hiện thực / tâm trạng',
        points: '0,25đ',
        template:
          'Làm nổi bật sự mâu thuẫn trớ trêu, nghịch lí sâu sắc của [hiện thực xã hội hoặc trạng thái tâm lí cụ thể trong văn bản].',
        tips: 'Giải thích vì sao cụm từ "tưởng vô lí mà rất có lí": điều gì ẩn sau sự đối lập đó trong ngữ cảnh của đoạn trích?',
        placeholders: [
          {
            token: '[hiện thực xã hội hoặc trạng thái tâm lí cụ thể trong văn bản]',
            hint: 'Nêu rõ bản chất nghịch lí mà cụm từ phơi bày (đạo đức suy đồi, nỗi cô đơn tột cùng, sự hi sinh kiêu hãnh...).',
            example:
              'một gia đình thượng lưu bất hiếu, xem cái chết của ông nội là cơ hội chia gia tài và khoe mẽ',
          },
        ],
      },
      {
        label: 'Bước 4 — Tác dụng 3: Thể hiện thái độ của tác giả',
        points: '0,25đ',
        template:
          'Qua đó thể hiện thái độ [châm biếm sắc bén / xót xa / chiêm nghiệm sâu sắc] của tác giả đối với [đối tượng hoặc vấn đề đời sống].',
        tips: 'Nghịch ngữ không chỉ dùng để châm biếm (như Vũ Trọng Phụng) mà còn dùng rất nhiều để bộc lộ nỗi xót xa, sự chiêm nghiệm sâu sắc trong thơ và NLXH.',
        placeholders: [
          {
            token: '[châm biếm sắc bén / xót xa / chiêm nghiệm sâu sắc]',
            hint: 'Chọn thái độ khớp với giọng điệu chung của ngữ liệu.',
            example: 'châm biếm sắc bén, phẫn nộ trước sự băng hoại đạo đức',
          },
          {
            token: '[đối tượng hoặc vấn đề đời sống]',
            hint: 'Gọi tên con người, xã hội hoặc quy luật cuộc sống mà tác giả đang hướng tới.',
            example: 'xã hội tư sản thành thị nửa mùa giả dối',
          },
        ],
      },
    ],
    examples: [
      {
        id: 'nn-ex-01',
        source: 'Ví dụ kinh điển 1 — Nhan đề chương XV tiểu thuyết Số đỏ (Vũ Trọng Phụng)',
        original: 'Hạnh phúc của một tang gia.',
        analysisSteps: [
          'Chỉ ra: Nghịch ngữ nằm ngay trong cụm danh từ "Hạnh phúc của một tang gia", kết hợp hai yếu tố đối lập hoàn toàn: "hạnh phúc" (niềm vui sướng) và "tang gia" (gia đình có người chết, đáng lẽ phải đau buồn).',
          'Tác dụng nhận thức: Gây bất ngờ mạnh mẽ ngay từ nhan đề, buộc người đọc tò mò tự hỏi vì sao một đám tang lại mang đến niềm hạnh phúc.',
          'Tác dụng nội dung: Khái quát cô đọng nghịch lí trớ trêu và sự băng hoại đạo đức đến tận cùng của gia đình cụ cố Hồng — ai nấy đều hả hê, sung sướng vì được chia gia tài, được dịp khoe mốt y phục và danh giá.',
          'Thái độ tác giả: Thể hiện tiếng cười châm biếm sắc bén, cay đắng và thái độ lên án mạnh mẽ xã hội thượng lưu giả dối.',
        ],
        modelAnswer:
          '- Chỉ ra: Nghịch ngữ nằm ở cụm từ "Hạnh phúc của một tang gia" (kết hợp hai yếu tố đối lập là "hạnh phúc" – niềm vui và "tang gia" – nhà có người mất, nỗi đau thương).\n- Tác dụng:\n  + Tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức, kích thích sự suy ngẫm ngay từ nhan đề.\n  + Làm nổi bật sự mâu thuẫn trớ trêu và nghịch lí suy đồi đạo đức của một gia đình thượng lưu bất hiếu coi cái chết của người thân là dịp chia của, khoe mẽ.\n  + Thể hiện thái độ châm biếm sắc bén, phê phán gay gắt của tác giả Vũ Trọng Phụng.',
      },
      {
        id: 'nn-ex-02',
        source: 'Ví dụ kinh điển 2 — Thơ hiện đại / Tâm trạng cô đơn',
        original:
          'Giữa căn phòng chật kín người quen, tôi bỗng nghe rõ tiếng im lặng gào thét trong lồng ngực mình.',
        analysisSteps: [
          'Chỉ ra: Nghịch ngữ nằm ở cụm từ "tiếng im lặng gào thét" (kết hợp "im lặng" – không có âm thanh với "tiếng... gào thét" – âm thanh dữ dội, xé lòng).',
          'Tác dụng nhận thức: Tạo cú sốc thẩm mĩ đầy ám ảnh, phá vỡ thói quen cảm nhận thông thường về âm thanh và sự tĩnh lặng.',
          'Tác dụng nội dung: Diễn tả sâu sắc nghịch lí tâm trạng cô đơn tột cùng giữa đám đông — bên ngoài lặng lẽ không cất lời nhưng bên trong là cơn bão cảm xúc dồn nén, khao khát được thấu hiểu.',
          'Thái độ tác giả: Thể hiện nỗi xót xa và sự chiêm nghiệm tinh tế về khoảng cách giữa người với người trong đời sống hiện đại.',
        ],
        modelAnswer:
          '- Chỉ ra: Nghịch ngữ nằm ở cụm từ "tiếng im lặng gào thét" (kết hợp hai yếu tố đối lập là "im lặng" – không âm thanh và "gào thét" – âm thanh dữ dội).\n- Tác dụng:\n  + Tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức, kích thích sự liên tưởng và suy ngẫm.\n  + Làm nổi bật nghịch lí tâm trạng cô đơn cùng cực và những dồn nén nội tâm dữ dội ẩn sau vẻ ngoài lặng lẽ của con người giữa đám đông.\n  + Thể hiện thái độ xót xa, đồng cảm và chiêm nghiệm sâu sắc của tác giả.',
      },
      {
        id: 'nn-ex-03',
        source: 'Ví dụ kinh điển 3 — Nghịch ngữ tôn vinh khí phách (truyền thống & hiện đại)',
        original: 'Người chiến sĩ ấy thà chết đứng còn hơn sống quỳ trước bạo quyền.',
        analysisSteps: [
          'Chỉ ra: Nghịch ngữ nằm ở cụm từ "chết đứng" (và đối ứng "sống quỳ"), kết hợp "chết" (chấm dứt sự sống, gục ngã) với "đứng" (tư thế hiên ngang, bất khuất).',
          'Tác dụng nhận thức: Cô đọng thông điệp thành hình ảnh sắc gọn, gây ấn tượng thị giác và tinh thần mạnh mẽ.',
          'Tác dụng nội dung: Khẳng định nghịch lí cao đẹp của phẩm giá con người — thể xác có thể ngã xuống nhưng khí phách, tự do và danh dự vẫn đứng thẳng bất diệt.',
          'Thái độ tác giả: Thể hiện lòng kính trọng, ngợi ca sâu sắc đối với bản lĩnh kiên cường.',
        ],
        modelAnswer:
          '- Chỉ ra: Nghịch ngữ nằm ở cụm từ "chết đứng" (kết hợp hai yếu tố đối lập là "chết" – sự gục ngã về thể xác và "đứng" – tư thế hiên ngang, bất khuất).\n- Tác dụng:\n  + Tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức, giúp câu văn cô đọng, giàu sức lay động.\n  + Làm nổi bật vẻ đẹp cao cả của khí phách bất khuất: sự hy sinh thể xác không thể khuất phục được nhân phẩm và lí tưởng tự do.\n  + Thể hiện thái độ trân trọng, ngợi ca và chiêm nghiệm sâu sắc của tác giả về giá trị danh dự con người.',
      },
      {
        id: 'nn-ex-04',
        source: 'Ví dụ kinh điển 4 — Nghị luận xã hội về cái giá của thành công',
        original:
          'Đằng sau tấm huy chương lấp lánh đôi khi là một vinh quang đắng cay khi người ta đã đánh đổi cả sức khỏe và những năm tháng bên gia đình.',
        analysisSteps: [
          'Chỉ ra: Nghịch ngữ ở cụm từ "vinh quang đắng cay" (kết hợp "vinh quang" – niềm tự hào ngọt ngào, rực rỡ với "đắng cay" – cảm giác xót xa, mất mát).',
          'Tác dụng nhận thức: Phá vỡ ảo tưởng một chiều về ánh hào quang thành tích, buộc người đọc chậm lại suy ngẫm.',
          'Tác dụng nội dung: Làm nổi bật nghịch lí của thành công chạy theo danh vọng bằng mọi giá: đạt được đỉnh cao bên ngoài nhưng lại trống rỗng, tổn thương bên trong.',
          'Thái độ tác giả: Thể hiện sự chiêm nghiệm sâu sắc, tỉnh táo và lời nhắn nhủ sống cân bằng.',
        ],
        modelAnswer:
          '- Chỉ ra: Nghịch ngữ nằm ở cụm từ "vinh quang đắng cay" (kết hợp hai yếu tố đối lập là "vinh quang" – vẻ vang, ngọt ngào và "đắng cay" – xót xa, mất mát).\n- Tác dụng:\n  + Tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức, kích thích sự suy ngẫm.\n  + Làm nổi bật mâu thuẫn trớ trêu giữa ánh hào quang bề ngoài với những đánh đổi, tổn thương thầm lặng phía sau thành công cực đoan.\n  + Thể hiện cái nhìn tỉnh táo, chiêm nghiệm sâu sắc của tác giả về thước đo hạnh phúc đích thực.',
      },
      {
        id: 'nn-ex-05',
        source: 'Ví dụ kinh điển 5 — Chiêm nghiệm giá trị tinh thần (kẻ ăn mày giàu có)',
        original:
          'Bằng lòng sẻ chia nửa ổ bánh mì cuối cùng cho đứa trẻ lạc đường, ông lão trở thành một kẻ ăn mày giàu có nhất thành phố.',
        analysisSteps: [
          'Chỉ ra: Nghịch ngữ nằm ở cụm từ "kẻ ăn mày giàu có" (kết hợp "kẻ ăn mày" – tận cùng nghèo khổ về vật chất với "giàu có" – dư dả, sung túc).',
          'Tác dụng nhận thức: Gây bất ngờ thú vị, đảo ngược thước đo giàu – nghèo thông thường của xã hội vật chất.',
          'Tác dụng nội dung: Tôn vinh nghịch lí nhân văn sâu sắc: con người có thể thiếu thốn tiền bạc nhưng lại vô cùng giàu có về lòng nhân hậu và phẩm giá tinh thần.',
          'Thái độ tác giả: Bày tỏ sự trân trọng, xúc động và chiêm nghiệm sâu sắc về giá trị chân chính của lòng tốt.',
        ],
        modelAnswer:
          '- Chỉ ra: Nghịch ngữ nằm ở cụm từ "kẻ ăn mày giàu có" (kết hợp hai yếu tố đối lập là "kẻ ăn mày" – nghèo khổ về vật chất và "giàu có" – dư dả, sung túc).\n- Tác dụng:\n  + Tạo ấn tượng mạnh mẽ, gây bất ngờ về mặt nhận thức, khơi gợi suy ngẫm sâu sắc.\n  + Làm nổi bật nghịch lí nhân văn cao đẹp: sự giàu có đích thực của con người không đo bằng tiền bạc mà nằm ở tấm lòng nhân ái và khả năng sẻ chia.\n  + Thể hiện thái độ trân trọng, ngợi ca và chiêm nghiệm sâu sắc của tác giả.',
      },
    ],
    pitfalls: [
      'Chỉ trích cụm nghịch ngữ mà quên tách rõ hai yếu tố đối lập [A] và [B] trong bước Chỉ ra.',
      'Nhầm Nghịch ngữ với phép Đối / Tương phản tách rời ở hai vế câu khác nhau (nghịch ngữ phải gộp hai yếu tố đối lập trong CÙNG một cụm từ hoặc mệnh đề).',
      'Nhầm Nghịch ngữ (dụng ý tu từ sâu sắc) với Lỗi logic mâu thuẫn ngữ nghĩa (diễn đạt vô ý, vô nghĩa).',
      'Bỏ quên thái độ tác giả ở lớp cuối hoặc mặc định mọi nghịch ngữ đều là "châm biếm" (nhiều nghịch ngữ thể hiện sự xót xa, trân trọng hoặc chiêm nghiệm).',
    ],
    relatedExamIds: [],
  },

  /* ==========================================================================
     CHUYÊN ĐỀ 3: LỖI LOGIC VÀ CÁCH SỬA
     ========================================================================== */
  {
    id: 'loi-logic',
    title: 'Lỗi logic và cách sửa',
    shortTitle: 'Lỗi logic',
    subtitle:
      'Nhận diện chuẩn xác 4 kiểu lỗi tư duy – diễn đạt thường ra thi và thực hành viết lại trọn vẹn cả câu mới hợp logic.',
    appendixRef: 'Phụ lục 6 — Kiến thức Tiếng Việt Ngữ văn 12 (Sở GD&ĐT TP.HCM)',
    definition:
      'Lỗi logic là lỗi về tư duy và diễn đạt khiến các khái niệm, thành phần hoặc vế câu rơi vào tình trạng chồng chéo, lệch phạm trù, mâu thuẫn ngữ nghĩa hoặc gắn sai quan hệ lập luận (nhân quả, tương phản...), làm câu văn trở nên vô lí.',
    recognitionCues: [
      'Kiểu 1 — Bao hàm & bị bao hàm: Hai khái niệm đặt ngang hàng bằng từ "và", "cùng", dấu phẩy nhưng khái niệm này thực chất đã nằm gọn trong khái niệm kia (VD: "học sinh, sinh viên và thanh niên").',
      'Kiểu 2 — Liệt kê không cùng phạm trù: Chuỗi liệt kê trộn lẫn những thuộc tính thuộc các lĩnh vực khác nhau (VD: tính cách trộn với ngoại hình, thể loại văn học trộn với tên tác giả).',
      'Kiểu 3 — Mâu thuẫn ngữ nghĩa: Vế trước khẳng định một điều, vế sau lại phủ định hoặc đưa ra kết luận trái ngược hoàn toàn với chính dữ kiện vừa nêu.',
      'Kiểu 4 — Sai quan hệ từ: Dùng cặp quan hệ từ tương phản ("Tuy... nhưng...") cho quan hệ nhân quả, hoặc dùng "Vì... nên..." cho hai vế đối lập nhau.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chỉ ra và gọi đúng tên kiểu lỗi logic',
        points: '0,50đ',
        template:
          'Câu mắc lỗi logic: [tên 1 trong 4 kiểu lỗi logic] vì [giải thích ngắn gọn trong 1 dòng vì sao cách diễn đạt bị vô lí].',
        tips: 'Gọi đúng tên một trong 4 kiểu lỗi trọng tâm của Sở (đánh đồng bao hàm/bị bao hàm; liệt kê không cùng phạm trù; mâu thuẫn ngữ nghĩa; dùng sai quan hệ từ) kèm lí giải trực diện.',
        placeholders: [
          {
            token: '[tên 1 trong 4 kiểu lỗi logic]',
            hint: 'Chọn đúng 1 trong 4 nhóm lỗi logic của Phụ lục 6.',
            example: 'đánh đồng khái niệm bao hàm và bị bao hàm',
          },
          {
            token: '[giải thích ngắn gọn trong 1 dòng vì sao cách diễn đạt bị vô lí]',
            hint: 'Chỉ thẳng cụm từ gây mâu thuẫn hoặc sai quan hệ trong câu gốc.',
            example: '"học sinh, sinh viên" vốn là bộ phận nằm trong khái niệm bao hàm "thanh niên" nên không thể đặt ngang hàng',
          },
        ],
      },
      {
        label: 'Bước 2 — Cách sửa: Viết lại TRỌN VẸN cả câu mới hợp logic',
        points: '0,50đ',
        template: 'Cách sửa hoàn chỉnh: "[Viết lại đầy đủ cả câu mới đã khắc phục lỗi logic, đúng ngữ pháp và giữ sát ý định ban đầu]."',
        tips: 'NGUYÊN TẮC VÀNG CỦA SỞ TP.HCM: Tuyệt đối KHÔNG chỉ ghi mẹo sửa kiểu "bỏ từ X" hay "thay Tuy bằng Vì"; bắt buộc chép lại trọn vẹn cả câu mới hoàn chỉnh mới đạt 0,50đ!',
        placeholders: [
          {
            token: '[Viết lại đầy đủ cả câu mới đã khắc phục lỗi logic, đúng ngữ pháp và giữ sát ý định ban đầu]',
            hint: 'Chép nguyên câu đã chỉnh sửa, có chữ hoa đầu câu và dấu chấm kết thúc.',
            example: 'Học sinh, sinh viên và các tầng lớp thanh niên khác cần tích cực tham gia các hoạt động tình nguyện',
          },
        ],
      },
    ],
    subTypes: [
      {
        id: 'bao-ham',
        name: 'Kiểu 1 — Đánh đồng khái niệm bao hàm và bị bao hàm',
        description:
          'Đặt ngang hàng (qua dấu phẩy hoặc từ "và") một khái niệm rộng (bao hàm) với một khái niệm hẹp (bị bao hàm) vốn đã nằm bên trong nó.',
        wrongSentence:
          'Học sinh, sinh viên và thanh niên cần tích cực tham gia các hoạt động tình nguyện vì cộng đồng.',
        diagnosis:
          'Khái niệm "học sinh (THPT), sinh viên" thực chất là một bộ phận nằm trong khái niệm bao hàm "thanh niên", nên không thể liệt kê ngang hàng như ba nhóm tách biệt.',
        fixedSentence:
          'Học sinh, sinh viên và các tầng lớp thanh niên khác cần tích cực tham gia các hoạt động tình nguyện vì cộng đồng.',
        explanation:
          'Thêm từ "khác" (hoặc "nói chung", "trong đó có...") để xác lập lại đúng quan hệ bao hàm – bộ phận giữa các khái niệm.',
      },
      {
        id: 'lech-pham-tru',
        name: 'Kiểu 2 — Liệt kê các khái niệm không cùng phạm trù',
        description:
          'Gộp chung trong cùng một chuỗi liệt kê những đặc điểm, sự vật hoặc hiện tượng không cùng cấp độ phân loại (ví dụ: tính cách trộn với ngoại hình, năng lực trộn với sở thích).',
        wrongSentence: 'Anh ấy rất thông minh, tốt bụng và có mái tóc đen.',
        diagnosis:
          '"Thông minh, tốt bụng" thuộc phạm trù phẩm chất – trí tuệ, trong khi "có mái tóc đen" lại thuộc phạm trù đặc điểm ngoại hình; đặt chung một chuỗi liệt kê gây khập khiễng logic.',
        fixedSentence:
          'Anh ấy có mái tóc đen, dáng vẻ gần gũi và đặc biệt rất thông minh, tốt bụng.',
        explanation:
          'Tách thành hai vế/cụm phân loại rõ ràng (vế ngoại hình riêng, vế phẩm chất riêng) hoặc thay yếu tố lệch phạm trù bằng một phẩm chất đồng loại (VD: "...thông minh, tốt bụng và giàu nghị lực").',
      },
      {
        id: 'mau-thuan-ngu-nghia',
        name: 'Kiểu 3 — Mâu thuẫn ngữ nghĩa giữa các vế câu',
        description:
          'Nội dung thông tin ở các vế trong cùng một câu tự phủ định lẫn nhau, dẫn đến lập luận phi lí.',
        wrongSentence:
          'Mọi người đều ủng hộ kế hoạch, chỉ vài người phản đối nên kế hoạch bị hủy vì không ai đồng tình.',
        diagnosis:
          'Vế đầu khẳng định "Mọi người đều ủng hộ" (100%) nhưng ngay sau đó lại nói "chỉ vài người phản đối" rồi kết luận "không ai đồng tình" (0%) — ba mệnh đề tự triệt tiêu nhau hoàn toàn.',
        fixedSentence:
          'Phần lớn thành viên đều ủng hộ kế hoạch, chỉ vài người còn băn khoăn nên cả nhóm đã thống nhất điều chỉnh một số chi tiết trước khi triển khai.',
        explanation:
          'Điều chỉnh lượng từ ("Mọi người" → "Phần lớn") và thống nhất kết quả ở vế sau để mạch thông tin nhất quán từ đầu đến cuối.',
      },
      {
        id: 'sai-quan-he-tu',
        name: 'Kiểu 4 — Dùng sai quan hệ từ (nhân quả / tương phản)',
        description:
          'Sử dụng cặp quan hệ từ trái ngược với quan hệ logic thực tế giữa hai vế câu (nhất là nhầm giữa "Tuy... nhưng..." chỉ tương phản với "Vì... nên..." chỉ nguyên nhân – kết quả).',
        wrongSentence: 'Tuy trời mưa to nhưng đường rất trơn.',
        diagnosis:
          '"Trời mưa to" là nguyên nhân trực tiếp dẫn đến kết quả "đường rất trơn" (quan hệ nhân quả), nhưng câu lại dùng cặp quan hệ từ "Tuy... nhưng..." biểu thị quan hệ tương phản.',
        fixedSentence: 'Vì trời mưa to nên đường rất trơn.',
        explanation:
          'Thay cặp quan hệ từ tương phản "Tuy... nhưng..." bằng cặp quan hệ từ nguyên nhân – kết quả "Vì... nên..." (hoặc giữ "Tuy... nhưng..." nhưng đổi vế sau thành kết quả tương phản: "Tuy trời mưa to nhưng các bạn vẫn đến lớp đúng giờ.").',
      },
    ],
    examples: [
      {
        id: 'll-ex-01',
        source: 'Kiểu 1 (Bao hàm / bị bao hàm) — Ngữ cảnh văn học',
        original:
          'Thư viện trường vừa nhập thêm nhiều tác phẩm truyện ngắn, thơ trữ tình và tác phẩm văn học đặc sắc.',
        analysisSteps: [
          'Nhận diện lỗi: Đánh đồng khái niệm bao hàm và bị bao hàm.',
          'Giải thích: "Truyện ngắn" và "thơ trữ tình" đều là bộ phận nằm trong khái niệm rộng "tác phẩm văn học", không thể liệt kê ngang hàng.',
          'Cách sửa trọn câu: Bổ sung từ "khác" hoặc quy đổi về quan hệ tổng – phân.',
        ],
        modelAnswer:
          '- Chỉ ra lỗi logic: Câu mắc lỗi đánh đồng khái niệm bao hàm và bị bao hàm vì "truyện ngắn" và "thơ trữ tình" vốn đã nằm trong khái niệm rộng "tác phẩm văn học".\n- Câu viết lại hoàn chỉnh: Thư viện trường vừa nhập thêm nhiều tác phẩm văn học đặc sắc như truyện ngắn, thơ trữ tình và tiểu thuyết.',
      },
      {
        id: 'll-ex-02',
        source: 'Kiểu 2 (Liệt kê không cùng phạm trù) — Ngữ cảnh nghị luận xã hội',
        original:
          'Chiến dịch Mùa hè xanh đã thu hút sự tham gia của thanh niên tình nguyện, sinh viên y khoa và sự nhiệt huyết.',
        analysisSteps: [
          'Nhận diện lỗi: Liệt kê các khái niệm không cùng phạm trù.',
          'Giải thích: "Thanh niên tình nguyện, sinh viên y khoa" là nhóm đối tượng con người, còn "sự nhiệt huyết" là phẩm chất tinh thần, không thể gộp chung vào một danh sách chủ thể tham gia.',
          'Cách sửa trọn câu: Tách "sự nhiệt huyết" sang thành phần trạng ngữ/bổ ngữ chỉ thái độ.',
        ],
        modelAnswer:
          '- Chỉ ra lỗi logic: Câu mắc lỗi liệt kê các khái niệm không cùng phạm trù vì gộp đối tượng con người ("thanh niên tình nguyện, sinh viên y khoa") chung với phẩm chất tinh thần ("sự nhiệt huyết").\n- Câu viết lại hoàn chỉnh: Chiến dịch Mùa hè xanh đã thu hút đông đảo thanh niên tình nguyện và sinh viên y khoa tham gia với tinh thần đầy nhiệt huyết.',
      },
      {
        id: 'll-ex-03',
        source: 'Kiểu 3 (Mâu thuẫn ngữ nghĩa) — Ngữ cảnh báo chí / đời sống',
        original:
          'Toàn bộ học sinh khối 12 đều có mặt đầy đủ trong buổi hướng nghiệp, chỉ vắng mặt ba bạn do bị ốm.',
        analysisSteps: [
          'Nhận diện lỗi: Mâu thuẫn ngữ nghĩa giữa các vế câu.',
          'Giải thích: Vế đầu khẳng định "Toàn bộ... có mặt đầy đủ" (không thiếu ai), nhưng vế sau lại báo "vắng mặt ba bạn".',
          'Cách sửa trọn câu: Thay đổi từ chỉ số lượng tuyệt đối ở vế đầu để khớp dữ kiện vế sau.',
        ],
        modelAnswer:
          '- Chỉ ra lỗi logic: Câu mắc lỗi mâu thuẫn ngữ nghĩa vì vế đầu khẳng định "toàn bộ học sinh... có mặt đầy đủ" nhưng vế sau lại nêu "vắng mặt ba bạn".\n- Câu viết lại hoàn chỉnh: Gần như toàn bộ học sinh khối 12 đều có mặt trong buổi hướng nghiệp, chỉ vắng mặt ba bạn do bị ốm.',
      },
      {
        id: 'll-ex-04',
        source: 'Kiểu 4 (Dùng sai quan hệ từ) — Ngữ cảnh nghị luận xã hội',
        original:
          'Mặc dù bạn ấy rèn thói quen tự học mỗi ngày nhưng kết quả môn Ngữ văn tiến bộ vượt bậc.',
        analysisSteps: [
          'Nhận diện lỗi: Dùng sai quan hệ từ (dùng quan hệ từ tương phản cho quan hệ nhân quả).',
          'Giải thích: Việc "rèn thói quen tự học mỗi ngày" là nguyên nhân thuận chiều dẫn đến kết quả "tiến bộ vượt bậc", không hề có sự tương phản.',
          'Cách sửa trọn câu: Thay "Mặc dù... nhưng..." bằng "Nhờ... nên..." hoặc "Vì... nên...".',
        ],
        modelAnswer:
          '- Chỉ ra lỗi logic: Câu mắc lỗi dùng sai quan hệ từ vì hai vế có quan hệ nguyên nhân – kết quả nhưng lại sử dụng cặp quan hệ từ tương phản "Mặc dù... nhưng...".\n- Câu viết lại hoàn chỉnh: Nhờ rèn thói quen tự học mỗi ngày nên kết quả môn Ngữ văn của bạn ấy đã tiến bộ vượt bậc.',
      },
      {
        id: 'll-ex-05',
        source: 'Kiểu 1 (Bao hàm / bị bao hàm) — Ngữ cảnh công nghệ & giáo dục',
        original:
          'Người trẻ ngày nay sử dụng rất nhiều mạng xã hội, Facebook, TikTok và các nền tảng số.',
        analysisSteps: [
          'Nhận diện lỗi: Đánh đồng khái niệm bao hàm và bị bao hàm nhiều tầng.',
          'Giải thích: "Facebook, TikTok" nằm trong "mạng xã hội", và "mạng xã hội" lại nằm trong "các nền tảng số" — đặt ngang hàng gây lặp logic.',
          'Cách sửa trọn câu: Sắp xếp lại thành quan hệ khái quát – dẫn chứng minh họa.',
        ],
        modelAnswer:
          '- Chỉ ra lỗi logic: Câu mắc lỗi đánh đồng khái niệm bao hàm và bị bao hàm vì "Facebook, TikTok" thuộc phạm vi "mạng xã hội", còn "mạng xã hội" lại thuộc "các nền tảng số".\n- Câu viết lại hoàn chỉnh: Người trẻ ngày nay sử dụng rất nhiều nền tảng số, đặc biệt là các mạng xã hội phổ biến như Facebook và TikTok.',
      },
      {
        id: 'll-ex-06',
        source: 'Kiểu 4 (Dùng sai quan hệ từ) — Ngược chiều tương phản',
        original:
          'Vì điều kiện gia đình rất khó khăn nên em ấy vẫn kiên trì ôn luyện và đạt giải Nhất cấp thành phố.',
        analysisSteps: [
          'Nhận diện lỗi: Dùng sai quan hệ từ (dùng cặp nhân quả "Vì... nên..." cho hai vế có nghĩa nhượng bộ – tương phản).',
          'Giải thích: Hoàn cảnh khó khăn là yếu tố bất lợi, đối lập với kết quả xuất sắc "đạt giải Nhất", nên phải dùng cặp quan hệ từ tương phản.',
          'Cách sửa trọn câu: Đổi thành "Mặc dù... nhưng..." hoặc "Tuy... nhưng...".',
        ],
        modelAnswer:
          '- Chỉ ra lỗi logic: Câu mắc lỗi dùng sai quan hệ từ vì hai vế biểu thị quan hệ tương phản (hoàn cảnh khó khăn trái ngược với thành tích xuất sắc) nhưng lại dùng cặp nhân quả "Vì... nên...".\n- Câu viết lại hoàn chỉnh: Mặc dù điều kiện gia đình rất khó khăn nhưng em ấy vẫn kiên trì ôn luyện và đạt giải Nhất cấp thành phố.',
      },
    ],
    pitfalls: [
      'CHẾT NGƯỜI: Chỉ ghi cách sửa tắt kiểu "thay Tuy bằng Vì" hoặc "bỏ chữ thanh niên" mà KHÔNG viết lại trọn vẹn câu mới → mất ngay 0,50đ phần sửa lỗi.',
      'Nhầm lẫn tên 4 kiểu lỗi (ví dụ gọi nhầm lỗi bao hàm thành lỗi lệch phạm trù, hoặc gọi chung chung "câu diễn đạt chưa hay").',
      'Sửa được lỗi logic nhưng vô tình làm biến dạng hoàn toàn thông điệp ban đầu hoặc cắt cụt chủ ngữ – vị ngữ.',
    ],
    relatedExamIds: [],
  },

  /* ==========================================================================
     CHUYÊN ĐỀ 4: LỖI CÂU MƠ HỒ VÀ CÁCH SỬA
     ========================================================================== */
  {
    id: 'cau-mo-ho',
    title: 'Lỗi câu mơ hồ và cách sửa',
    shortTitle: 'Câu mơ hồ',
    subtitle:
      'Bóc tách rạch ròi 2 cách hiểu gây nhiễu thông tin (do cấu trúc ngữ pháp hoặc từ đa nghĩa/đồng âm) và viết lại trọn câu chỉ còn 1 nghĩa duy nhất.',
    appendixRef: 'Phụ lục 6 — Kiến thức Tiếng Việt Ngữ văn 12 (Sở GD&ĐT TP.HCM)',
    definition:
      'Câu mơ hồ là câu có hình thức diễn đạt không tường minh về cấu trúc ngữ pháp hoặc chứa từ đa nghĩa/đồng âm thiếu ngữ cảnh, khiến người đọc trong cùng một phát ngôn có thể hiểu theo hai (hoặc nhiều) cách khác nhau.',
    recognitionCues: [
      'Kiểu 1 — Mơ hồ cấu trúc ngữ pháp: Có thành phần định ngữ/bổ ngữ không rõ phạm vi chi phối (thường đi với từ "của", "và", hoặc cụm tính từ/động từ đứng sau chuỗi danh từ).',
      'Kiểu 2 — Mơ hồ do từ đa nghĩa / đồng âm thiếu ngữ cảnh: Câu quá ngắn, xuất hiện từ có nhiều nghĩa khác nhau ("ngân hàng", "đá", "đường", "bạc", "cả", "lợi", "chín"...) mà không có từ ngữ định hướng nghĩa.',
      'Thử kiểm tra nhanh: Nếu bạn có thể đặt ra hai câu hỏi khác nhau về cùng một câu và cả hai đều đúng ngữ pháp thì đó chính là câu mơ hồ.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Chỉ ra nguyên nhân gây mơ hồ',
        points: '0,25đ',
        template:
          'Câu mắc lỗi mơ hồ do [cấu trúc ngữ pháp chưa tường minh / dùng từ đa nghĩa, đồng âm thiếu ngữ cảnh], khiến người đọc có thể hiểu theo hai cách khác nhau.',
        tips: 'Gọi đúng 1 trong 2 nguyên nhân (cấu trúc ngữ pháp vs từ đa nghĩa/đồng âm) và chỉ rõ vị trí từ/cụm từ gây nhập nhằng.',
        placeholders: [
          {
            token: '[cấu trúc ngữ pháp chưa tường minh / dùng từ đa nghĩa, đồng âm thiếu ngữ cảnh]',
            hint: 'Xác định nguyên nhân cốt lõi tạo ra 2 nghĩa trong câu đề bài.',
            example: 'cấu trúc ngữ pháp chưa tường minh ở cụm "bức ảnh của Lan"',
          },
        ],
      },
      {
        label: 'Bước 2 — Tách rõ Cách hiểu 1 và Cách hiểu 2',
        points: '0,25đ',
        template:
          'Cách hiểu 1: [Diễn đạt tường minh nghĩa thứ nhất]. Cách hiểu 2: [Diễn đạt tường minh nghĩa thứ hai].',
        tips: 'Bắt buộc trình bày tách bạch hai gạch đầu dòng "Cách hiểu 1" và "Cách hiểu 2" thật cụ thể, tránh nói mơ hồ "có nhiều cách hiểu".',
        placeholders: [
          {
            token: '[Diễn đạt tường minh nghĩa thứ nhất]',
            hint: 'Viết rõ đối tượng/hành động ứng với cách hiểu thứ nhất.',
            example: 'Bức ảnh do Lan chụp hoặc thuộc quyền sở hữu của Lan',
          },
          {
            token: '[Diễn đạt tường minh nghĩa thứ hai]',
            hint: 'Viết rõ đối tượng/hành động ứng với cách hiểu thứ hai.',
            example: 'Bức ảnh chụp chân dung chính Lan (Lan là người trong ảnh)',
          },
        ],
      },
      {
        label: 'Bước 3 — Viết lại TRỌN VẸN câu đã sửa chỉ còn 1 nghĩa duy nhất',
        points: '0,50đ',
        template:
          'Cách sửa hoàn chỉnh (chốt 1 nghĩa duy nhất): "[Viết lại trọn vẹn câu mới đã thêm hoặc thay đổi từ ngữ để câu chỉ còn một cách hiểu tường minh]."',
        tips: 'Thêm từ chỉ quan hệ ("do... chụp", "chụp chân dung..."), đảo trật tự từ, tách cụm hoặc bổ sung ngữ cảnh rồi chép lại NGUYÊN CÂU hoàn chỉnh.',
        placeholders: [
          {
            token: '[Viết lại trọn vẹn câu mới đã thêm hoặc thay đổi từ ngữ để câu chỉ còn một cách hiểu tường minh]',
            hint: 'Chốt rõ 1 cách hiểu và viết trọn câu đúng ngữ pháp (nên mở ngoặc ghi thêm cách sửa theo nghĩa còn lại nếu có thời gian).',
            example: 'Đây là bức ảnh chụp chân dung Lan rất đẹp',
          },
        ],
      },
    ],
    subTypes: [
      {
        id: 'mo-ho-cau-truc',
        name: 'Kiểu 1 — Mơ hồ do cấu trúc ngữ pháp',
        description:
          'Không rõ thành phần phụ (định ngữ, bổ ngữ) bổ nghĩa cho đối tượng nào hoặc quan hệ sở hữu/tác thể bị nhập nhằng.',
        wrongSentence: 'Cấm chó và người không có nhiệm vụ vào đây.',
        diagnosis:
          'Cụm định ngữ "không có nhiệm vụ" đứng sau tổ hợp "chó và người", gây mơ hồ không rõ "không có nhiệm vụ" chỉ bổ nghĩa cho "người" hay bổ nghĩa cho cả "chó" (như thể có chó có nhiệm vụ và chó không có nhiệm vụ).',
        fixedSentence: 'Cấm người không có nhiệm vụ và chó vào khu vực này.',
        explanation:
          'Đảo vị trí cụm "người không có nhiệm vụ" lên trước "và chó" (hoặc tách thành hai vế rõ ràng) để chặn hoàn toàn cách hiểu buồn cười.',
      },
      {
        id: 'mo-ho-tu-da-nghia',
        name: 'Kiểu 2 — Mơ hồ do từ đa nghĩa / đồng âm thiếu ngữ cảnh',
        description:
          'Câu chứa từ có nhiều nghĩa khác nhau hoặc hai từ đồng âm khác từ loại/khác nghĩa nhưng không có ngữ cảnh đi kèm để xác định duy nhất một nghĩa.',
        wrongSentence: 'Anh ấy đang ra ngân hàng.',
        diagnosis:
          'Từ "ngân hàng" thiếu ngữ cảnh định hướng nên có thể hiểu là tổ chức tài chính (nhà băng) hoặc theo nghĩa từ đồng âm/cổ hơn là bờ sông (ngân: bờ, hàng: sông) — hoặc trong đời sống gây hiểu nhầm mục đích đến giao dịch hay ra khu vực gần đó.',
        fixedSentence: 'Anh ấy đang ra ngân hàng làm thủ tục chuyển tiền.',
        explanation:
          'Bổ sung cụm từ ngữ cảnh ("làm thủ tục chuyển tiền" hoặc "dạo mát bên bờ sông") để khóa chặt một nghĩa duy nhất.',
      },
    ],
    examples: [
      {
        id: 'mh-ex-01',
        source: 'Kiểu 1 (Mơ hồ cấu trúc ngữ pháp) — Quan hệ từ "của"',
        original: 'Đây là bức ảnh của Lan.',
        analysisSteps: [
          'Nguyên nhân: Mơ hồ do cấu trúc ngữ pháp với quan hệ từ "của" mang nhiều sắc thái (sở hữu, tác giả, đối tượng được chụp).',
          'Tách 2 cách hiểu rõ ràng để chứng minh câu thiếu tường minh.',
          'Sửa lỗi: Thay thế "của" bằng cụm động từ tường minh ("do... chụp" hoặc "chụp chân dung...") và viết trọn câu.',
        ],
        interpretations: [
          'Cách hiểu 1: Bức ảnh do Lan chụp (hoặc thuộc quyền sở hữu của Lan).',
          'Cách hiểu 2: Bức ảnh chụp chân dung nhân vật Lan (Lan là người xuất hiện trong ảnh).',
        ],
        modelAnswer:
          '- Chỉ ra sự mơ hồ: Câu bị mơ hồ do cấu trúc ngữ pháp ở cụm "bức ảnh của Lan", khiến người đọc có thể hiểu theo 2 cách:\n  + Cách hiểu 1: Đây là bức ảnh do Lan chụp (hoặc thuộc sở hữu của Lan).\n  + Cách hiểu 2: Đây là bức ảnh chụp chính Lan (Lan là người trong ảnh).\n- Cách sửa trọn câu (chỉ còn 1 nghĩa): "Đây là bức ảnh do Lan chụp." (hoặc: "Đây là bức ảnh chụp chân dung Lan.").',
      },
      {
        id: 'mh-ex-02',
        source: 'Kiểu 1 (Mơ hồ cấu trúc ngữ pháp) — Phạm vi bổ nghĩa của định ngữ',
        original: 'Cấm chó và người không có nhiệm vụ vào đây.',
        analysisSteps: [
          'Nguyên nhân: Mơ hồ cấu trúc ngữ pháp vì phạm vi chi phối của định ngữ "không có nhiệm vụ" không xác định rõ chỉ đi với "người" hay cả "chó".',
          'Tách 2 cách hiểu để thấy sự nhập nhằng.',
          'Sửa lỗi: Đảo trật tự các danh ngữ để định ngữ chỉ bám sát vào danh từ "người".',
        ],
        interpretations: [
          'Cách hiểu 1: Cấm tất cả chó và cấm những người không có nhiệm vụ vào khu vực này.',
          'Cách hiểu 2: Cấm những con chó không có nhiệm vụ và những người không có nhiệm vụ vào khu vực này.',
        ],
        modelAnswer:
          '- Chỉ ra sự mơ hồ: Câu bị mơ hồ do cấu trúc ngữ pháp ở cụm định ngữ "không có nhiệm vụ", khiến người đọc có thể hiểu theo 2 cách:\n  + Cách hiểu 1: Cấm chó và cấm những người không có nhiệm vụ vào đây.\n  + Cách hiểu 2: Cấm cả những con chó "không có nhiệm vụ" lẫn người không có nhiệm vụ vào đây.\n- Cách sửa trọn câu (chỉ còn 1 nghĩa): "Cấm người không có nhiệm vụ và chó vào khu vực này."',
      },
      {
        id: 'mh-ex-03',
        source: 'Kiểu 2 (Mơ hồ từ đồng âm & cấu trúc) — Ví dụ kinh điển tiếng Việt',
        original: 'Con ngựa đá con ngựa đá.',
        analysisSteps: [
          'Nguyên nhân: Mơ hồ do từ đồng âm khác từ loại "đá" (động từ chỉ hành động dùng chân đạp mạnh vs danh từ chỉ chất liệu đá) kết hợp cách ngắt nhịp câu.',
          'Tách 2 cách hiểu ứng với 2 cách phân định chủ ngữ – vị ngữ.',
          'Sửa lỗi: Thay từ đồng âm hoặc thêm từ định rõ chất liệu/hành động rồi viết lại trọn câu.',
        ],
        interpretations: [
          'Cách hiểu 1: Con ngựa (thật) dùng chân đá vào bức tượng con ngựa làm bằng đá.',
          'Cách hiểu 2: Bức tượng con ngựa bằng đá tung cú đá vào một con ngựa khác (hoặc con ngựa đá nhau với con ngựa bằng đá).',
        ],
        modelAnswer:
          '- Chỉ ra sự mơ hồ: Câu bị mơ hồ do hiện tượng đồng âm của từ "đá" (động từ chỉ hành động và danh từ chỉ chất liệu) cùng ranh giới phân cắt cấu trúc câu, tạo ra 2 cách hiểu:\n  + Cách hiểu 1: Con ngựa thật đá vào bức tượng con ngựa làm bằng đá.\n  + Cách hiểu 2: Con ngựa làm bằng đá đá vào một con ngựa khác.\n- Cách sửa trọn câu (chỉ còn 1 nghĩa): "Con ngựa thật tung vó đá vào bức tượng con ngựa bằng đá."',
      },
      {
        id: 'mh-ex-04',
        source: 'Kiểu 2 (Mơ hồ từ đa nghĩa / đồng âm) — Ngữ cảnh giao tiếp',
        original: 'Anh ấy đang ra ngân hàng.',
        analysisSteps: [
          'Nguyên nhân: Mơ hồ do từ "ngân hàng" thiếu ngữ cảnh xác định rõ nghĩa.',
          'Tách 2 cách hiểu cụ thể.',
          'Sửa lỗi: Bổ sung ngữ cảnh mục đích/địa điểm cụ thể để khóa duy nhất 1 nghĩa.',
        ],
        interpretations: [
          'Cách hiểu 1: Anh ấy đang đi tới trụ sở ngân hàng (nhà băng) để giao dịch tài chính.',
          'Cách hiểu 2: Anh ấy đang đi ra bờ sông (theo nghĩa Hán Việt/đồng âm: ngân = bờ, hàng = sông).',
        ],
        modelAnswer:
          '- Chỉ ra sự mơ hồ: Câu bị mơ hồ do từ "ngân hàng" được dùng trong câu quá ngắn, thiếu ngữ cảnh xác định, khiến người đọc có thể hiểu theo 2 cách:\n  + Cách hiểu 1: Anh ấy đang đi đến ngân hàng (nhà băng) để thực hiện giao dịch tài chính.\n  + Cách hiểu 2: Anh ấy đang đi ra bờ sông.\n- Cách sửa trọn câu (chỉ còn 1 nghĩa): "Anh ấy đang ra ngân hàng để làm thủ tục gửi tiết kiệm."',
      },
    ],
    pitfalls: [
      'Chỉ nhận xét chung chung "câu bị mơ hồ, tối nghĩa" mà KHÔNG tách rạch ròi Cách hiểu 1 và Cách hiểu 2 → mất ngay 0,25đ.',
      'Chỉ viết gợi ý "thêm ngữ cảnh vào cuối câu" mà KHÔNG viết lại trọn vẹn câu mới → mất ngay 0,50đ.',
      'Viết lại câu sửa nhưng vẫn giữ nguyên cấu trúc gây nhập nhằng cũ (ví dụ đổi "Bức ảnh của Lan" thành "Tấm hình của Lan" vẫn còn 2 cách hiểu!).',
    ],
    relatedExamIds: [],
  },
];
