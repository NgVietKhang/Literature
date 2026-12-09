/**
 * Toàn bộ 10 dạng câu hỏi Mức Nhận biết (1,0 điểm = Câu 1 0,5đ + Câu 2 0,5đ).
 * Phủ trọn 3 nhóm ngữ liệu trong ma trận Sở GD&ĐT TP.HCM:
 * - Nhóm Truyện (Tiểu thuyết / Truyện ngắn / Truyện truyền kì): Dạng 1 → Dạng 4
 * - Nhóm Thơ (Hiện đại / Tượng trưng / Siêu thực): Dạng 5 → Dạng 7
 * - Nhóm Nghị luận xã hội: Dạng 8 → Dạng 10
 *
 * Nguồn học thuật: `docs/cam-nang-goc-ngu-van-12-tphcm.md` (Phần 1)
 * Hợp đồng dữ liệu: `LessonItem` trong `src/schemas/contentSchemas.js`
 */

/** @type {import('../schemas/contentSchemas.js').LessonItem[]} */
export const lessonsNhanBiet = [
  /* ==========================================================================
     NHÓM 1.1: NGỮ LIỆU TRUYỆN (DẠNG 1 → DẠNG 4)
     ========================================================================== */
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
      'Đề hỏi: "Xác định ngôi kể và người kể chuyện trong văn bản."',
      'Đề hỏi: "Người kể chuyện trong đoạn trích thuộc kiểu người kể chuyện nào (toàn tri / hạn tri)?"',
      'Dấu hiệu trong ngữ liệu: Xuất hiện đại từ xưng "tôi, ta, mình, chúng tôi" ở lời kể chuyện (ngôi thứ nhất) hay người kể giấu mình, gọi nhân vật bằng tên riêng / "hắn, anh, chị, ông, bà..." (ngôi thứ ba).',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Gọi chính xác ngôi kể',
        points: '0,25đ',
        template: 'Ngôi kể: Ngôi thứ [nhất / ba].',
        tips: 'Chỉ xét đại từ trong lời của người kể chuyện; tuyệt đối không tính chữ "tôi" nằm trong dấu ngoặc kép hoặc sau gạch đầu dòng lời thoại nhân vật.',
        placeholders: [
          {
            token: '[nhất / ba]',
            hint: 'Chọn duy nhất một ngôi kể chính của đoạn trích (ngôi thứ nhất hoặc ngôi thứ ba).',
            example: 'ba',
          },
        ],
      },
      {
        label: 'Bước 2 — Xác định rõ người kể chuyện & kiểu toàn tri / hạn tri',
        points: '0,25đ',
        template:
          'Người kể chuyện: [Người kể chuyện xưng "tôi" – nhân vật X (hạn tri) / Người kể chuyện giấu mình (toàn tri hoặc bán toàn tri)].',
        tips: 'Nếu người kể giấu mình và biết rõ suy nghĩ thầm kín của nhiều nhân vật lẫn chuyện quá khứ – hiện tại thì chốt là "người kể chuyện toàn tri".',
        placeholders: [
          {
            token:
              '[Người kể chuyện xưng "tôi" – nhân vật X (hạn tri) / Người kể chuyện giấu mình (toàn tri hoặc bán toàn tri)]',
            hint: 'Gọi tên cụ thể người kể chuyện và xác định đúng phạm vi hiểu biết (hạn tri / toàn tri / bán toàn tri).',
            example: 'Người kể chuyện giấu mình (người kể chuyện toàn tri)',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Ngôi thứ nhất — Người kể chuyện hạn tri (nhân vật chính hoặc nhân vật phụ chứng kiến)',
        effect:
          'Trực tiếp xưng "tôi, ta, mình, chúng tôi" để kể lại sự việc mình tham gia hoặc chứng kiến; chỉ biết những gì bản thân thấy và nghe, không tự biết suy nghĩ kín đáo của nhân vật khác.',
        example: 'Tôi lặng người nhìn bà ngoại cặm cụi vá lại chiếc áo sờn vai dưới bóng đèn vàng.',
      },
      {
        name: 'Ngôi thứ ba — Người kể chuyện toàn tri',
        effect:
          'Người kể giấu mình, gọi nhân vật bằng tên riêng hoặc đại từ ("hắn, anh, chị, ông, bà..."); thấu suốt mọi không gian, thời gian và diễn biến tâm lí ẩn kín của tất cả các nhân vật.',
        example: 'Ông Tư im lặng nhìn mưa, trong lòng dâng lên nỗi xót xa mà chính người con trai cũng không hay biết.',
      },
      {
        name: 'Ngôi thứ ba — Người kể chuyện bán toàn tri (hạn tri ngôi ba)',
        effect:
          'Người kể vẫn giấu mình ở ngôi thứ ba nhưng thu hẹp tầm hiểu biết, chủ yếu bám sát cảm nhận và tâm trạng của một nhân vật trung tâm duy nhất.',
        example: 'Lan bước vào sân ga, thấy mọi khuôn mặt xung quanh bỗng trở nên xa lạ đến nghẹt thở.',
      },
    ],
    pitfalls: [
      'Nhầm chữ "tôi" trong lời thoại trực tiếp của nhân vật thành ngôi kể thứ nhất.',
      'Đánh đồng "người kể chuyện" với "tác giả" (ví dụ ghi sai: "người kể chuyện là tác giả đứng ngoài kể lại").',
      'Đề hỏi cả "ngôi kể và người kể chuyện" nhưng chỉ trả lời mỗi ngôi kể, bỏ quên vế người kể chuyện nên mất 0,25 điểm.',
    ],
    workedExample: {
      context:
        'Ông Hai lặng lẽ ngồi bên bậc thềm cũ, nghe tiếng gió rít qua rặng tre cuối ngõ. Trong lồng ngực ông thắt lại một nỗi ân hận mơ hồ về câu nặng lời ban sáng. Ngoài sân, thằng Minh cũng cúi gằm mặt vò chiếc mũ vải, lòng đầy tủi thân mà không dám quay vào.',
      question: 'Xác định ngôi kể và người kể chuyện trong đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Ngôi kể: Ngôi thứ ba.',
        'Người kể chuyện: Người kể chuyện giấu mình (người kể chuyện toàn tri, gọi nhân vật bằng tên riêng "ông Hai", "thằng Minh" và thấu suốt diễn biến nội tâm của cả hai nhân vật).',
      ],
      weakAnswer:
        'Đoạn trích sử dụng ngôi kể thứ ba vì tác giả đứng bên ngoài kể lại câu chuyện giữa ông Hai và thằng Minh.',
      weakDiagnosis:
        'Thiếu vế xác định kiểu người kể chuyện (giấu mình / toàn tri) và dùng nhầm khái niệm "tác giả" thay cho "người kể chuyện" → dễ bị trừ mất 0,25/0,5 điểm.',
      weakHighlights: ['tác giả đứng bên ngoài kể lại'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-02',
    number: 2,
    level: 'nhan-biet',
    genre: 'truyen',
    title: 'Xác định điểm nhìn trần thuật',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định điểm nhìn trần thuật trong đoạn trích trên."',
      'Đề hỏi: "Đoạn văn được trần thuật từ điểm nhìn bên ngoài hay bên trong? Của ai?"',
      'Đề hỏi: "Chỉ ra sự dịch chuyển điểm nhìn trong đoạn trích."',
      'Dấu hiệu trong ngữ liệu: Động từ tri giác và nội tâm ("nhìn thấy, nghe như, chợt nghĩ, thấy lòng se lại...") cho biết câu chuyện đang được soi chiếu qua đôi mắt và tâm thức của ai.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Gọi tên chủ thể điểm nhìn chính',
        points: '0,25đ',
        template:
          'Điểm nhìn trần thuật trong đoạn trích là: điểm nhìn của [người kể chuyện / nhân vật X].',
        tips: 'Phân biệt rõ "ngôi kể" (người nói) với "điểm nhìn" (người nhìn, người cảm nhận): truyện ngôi thứ ba hoàn toàn có thể đặt điểm nhìn vào bên trong một nhân vật.',
        placeholders: [
          {
            token: '[người kể chuyện / nhân vật X]',
            hint: 'Chỉ rõ sự việc đang được quan sát từ người kể chuyện hay qua ánh mắt, cảm nhận của nhân vật cụ thể nào.',
            example: 'người kể chuyện kết hợp với điểm nhìn của nhân vật An',
          },
        ],
      },
      {
        label: 'Bước 2 — Bổ sung chiều độ (bên ngoài / bên trong) hoặc sự dịch chuyển',
        points: '0,25đ',
        template:
          'Kết hợp [điểm nhìn bên ngoài và bên trong / sự dịch chuyển điểm nhìn] (từ [chủ thể A] sang [chủ thể B] nếu có).',
        tips: 'Nếu thấy đoạn đầu tả cảnh, dáng vẻ rồi đột ngột đi sâu vào nỗi niềm nhân vật hoặc chuyển từ góc nhìn nhân vật A sang B thì bắt buộc nêu rõ sự kết hợp / dịch chuyển này.',
        placeholders: [
          {
            token: '[điểm nhìn bên ngoài và bên trong / sự dịch chuyển điểm nhìn]',
            hint: 'Chọn cấu trúc phù hợp nhất với ngữ liệu: kết hợp bên ngoài – bên trong hay dịch chuyển điểm nhìn.',
            example: 'sự dịch chuyển điểm nhìn',
          },
          {
            token: '[chủ thể A]',
            hint: 'Chủ thể điểm nhìn ban đầu (người kể chuyện hoặc nhân vật A).',
            example: 'người kể chuyện bên ngoài',
          },
          {
            token: '[chủ thể B]',
            hint: 'Chủ thể điểm nhìn về sau (nhân vật hoặc nhân vật B).',
            example: 'điểm nhìn bên trong của nhân vật An',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Điểm nhìn của người kể chuyện',
        effect:
          'Đứng từ vị trí của người kể để quan sát, thuật lại sự việc, đối tượng và đưa ra những lời nhận xét khái quát.',
      },
      {
        name: 'Điểm nhìn của nhân vật',
        effect:
          'Sự việc, cảnh vật được lọc qua đôi mắt, tai nghe, cảm nhận chủ quan và suy nghĩ riêng của một nhân vật cụ thể trong truyện.',
      },
      {
        name: 'Điểm nhìn bên ngoài',
        effect:
          'Chỉ miêu tả những biểu hiện có thể quan sát trực tiếp từ bên ngoài: ngoại hình, cử chỉ, hành động, lời đối thoại, khung cảnh.',
      },
      {
        name: 'Điểm nhìn bên trong',
        effect:
          'Thâm nhập trực tiếp vào thế giới nội tâm ẩn kín: suy nghĩ, dòng hồi tưởng, cảm xúc, dằn vặt hay khao khát của nhân vật.',
      },
      {
        name: 'Sự dịch chuyển điểm nhìn',
        effect:
          'Điểm nhìn linh hoạt đổi chiều: từ người kể sang nhân vật, từ bên ngoài vào bên trong, hoặc chuyển luân phiên từ nhân vật A sang nhân vật B trong cùng đoạn trích.',
      },
    ],
    pitfalls: [
      'Nhầm lẫn điểm nhìn trần thuật với ngôi kể (chỉ trả lời "ngôi thứ ba" khi đề hỏi "điểm nhìn").',
      'Chỉ ghi chung chung "điểm nhìn của người kể chuyện" mà bỏ sót điểm nhìn bên trong của nhân vật hoặc sự dịch chuyển điểm nhìn rất rõ ở nửa sau đoạn trích.',
      'Diễn giải dài dòng về tác dụng khi câu hỏi Nhận biết 0,5đ chỉ yêu cầu xác định đúng loại điểm nhìn.',
    ],
    workedExample: {
      context:
        'Giữa sân ga đông nghịt, chiếc áo khoác nâu của Hải nổi bật bên cột đèn vàng. Anh siết chặt quai ba lô rồi quay nhìn đoàn tàu đang chậm rãi rời bến. Trong mắt Hải, những ô cửa kính sáng đèn bỗng nhòe đi như dải ký ức bốn năm đại học đang trôi tuột khỏi tầm tay.',
      question: 'Xác định điểm nhìn trần thuật trong đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Điểm nhìn trần thuật trong đoạn trích là: điểm nhìn của người kể chuyện kết hợp với điểm nhìn của nhân vật Hải.',
        'Có sự dịch chuyển từ điểm nhìn bên ngoài (miêu tả dáng vẻ, hành động của Hải giữa sân ga) sang điểm nhìn bên trong (cảm nhận chủ quan qua "trong mắt Hải" về những ô cửa kính như dải ký ức trôi tuột).',
      ],
      weakAnswer: 'Đoạn trích được kể theo ngôi thứ ba với điểm nhìn từ bên ngoài.',
      weakDiagnosis:
        'Mắc lỗi nhầm sang ngôi kể và bỏ sót hoàn toàn điểm nhìn bên trong của nhân vật Hải ("Trong mắt Hải... bỗng nhòe đi như dải ký ức...") → chỉ đạt 0,25/0,5 điểm.',
      weakHighlights: ['kể theo ngôi thứ ba', 'điểm nhìn từ bên ngoài'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-03',
    number: 3,
    level: 'nhan-biet',
    genre: 'truyen',
    title: 'Xác định bối cảnh (không gian, thời gian), nhân vật chính, sự kiện chính',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định không gian và thời gian được miêu tả trong đoạn trích."',
      'Đề hỏi: "Chỉ ra bối cảnh, nhân vật chính của câu chuyện."',
      'Đề hỏi: "Nêu sự kiện chính được kể trong đoạn trích trên."',
      'Dấu hiệu trong ngữ liệu: Các trạng ngữ chỉ nơi chốn, thời điểm, mùa, buổi, giai đoạn lịch sử; tên nhân vật xuất hiện xuyên suốt trung tâm mạch truyện.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Xác định bối cảnh Không gian & Thời gian (nếu đề hỏi)',
        points: '0,25đ',
        template:
          'Không gian: [Chép rõ địa điểm/môi trường xuất hiện trong văn bản]. Thời gian: [Chép rõ mốc thời gian/mùa/buổi/giai đoạn lịch sử].',
        tips: 'Bám sát từ ngữ gốc trong văn bản, không tự suy diễn thời gian hoặc địa danh không có trong ngữ liệu.',
        placeholders: [
          {
            token: '[Chép rõ địa điểm/môi trường xuất hiện trong văn bản]',
            hint: 'Ghi đầy đủ tên nơi chốn, khung cảnh diễn ra câu chuyện trong đoạn trích.',
            example: 'bến đò cũ ven sông và gian nhà tranh cuối làng',
          },
          {
            token: '[Chép rõ mốc thời gian/mùa/buổi/giai đoạn lịch sử]',
            hint: 'Ghi rõ buổi, mùa, năm hoặc thời kỳ được nhắc đến trực tiếp.',
            example: 'chiều cuối đông năm ấy (lúc trời sẩm tối)',
          },
        ],
      },
      {
        label: 'Bước 2 — Xác định Nhân vật chính và/hoặc Sự kiện chính (nếu đề hỏi)',
        points: '0,25đ',
        template:
          'Nhân vật chính: [Tên nhân vật trung tâm]. Sự kiện chính: [Tóm gọn biến cố cốt lõi trong 1 câu ngắn].',
        tips: 'Đề hỏi yếu tố nào thì trả lời đúng và đủ yếu tố ấy bằng gạch đầu dòng riêng, không viết thừa gây mất thời gian.',
        placeholders: [
          {
            token: '[Tên nhân vật trung tâm]',
            hint: 'Nhân vật giữ vai trò trụ cột trong diễn biến sự việc của đoạn trích.',
            example: 'ông lão lái đò (ông Ba)',
          },
          {
            token: '[Tóm gọn biến cố cốt lõi trong 1 câu ngắn]',
            hint: 'Nêu trực tiếp hành động/biến cố trung tâm làm trục cho toàn đoạn.',
            example: 'Ông Ba bất chấp mưa gió chèo chuyến đò cuối đêm đưa người bệnh qua sông kịp giờ cấp cứu',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Không gian nghệ thuật',
        effect:
          'Địa điểm, môi trường cụ thể nơi sự việc diễn ra (làng quê, phố cũ, bến sông, chiến trường, cõi trần – thủy phủ trong truyện truyền kì...).',
      },
      {
        name: 'Thời gian nghệ thuật',
        effect:
          'Thời điểm trong ngày, mùa trong năm, giai đoạn lịch sử hoặc mạch thời gian đan xen giữa hiện tại và hồi ức quá khứ.',
      },
      {
        name: 'Nhân vật chính',
        effect:
          'Nhân vật xuất hiện ở vị trí trung tâm, gắn trực tiếp với mâu thuẫn, biến cố và tư tưởng chủ đạo của đoạn trích (khác với nhân vật phụ chỉ thoáng qua).',
      },
      {
        name: 'Sự kiện chính',
        effect:
          'Chuỗi biến cố hoặc tình huống bước ngoặt giữ vai trò xương sống của đoạn trích; cần nêu ngắn gọn trong 1–2 câu súc tích.',
      },
    ],
    pitfalls: [
      'Trả lời quá chung chung (ví dụ chỉ ghi "không gian làng quê", "thời gian buổi tối") mà bỏ sót chi tiết cụ thể trong ngữ liệu.',
      'Kể lể lại toàn bộ đoạn trích thay vì tóm gọn sự kiện chính trong 1 câu ngắn.',
      'Liệt kê cả nhân vật phụ thoáng qua vào mục "nhân vật chính".',
    ],
    workedExample: {
      context:
        'Vào một đêm giáp Tết năm 1944, giữa căn gác trọ ẩm thấp nơi phố huyện tiêu điều, bà cụ Tứ lặng lẽ gom từng nhúm gạo cuối cùng bỏ vào chiếc nồi đất sứt quai, chờ anh Tràng đi kéo xe bò thuê trở về.',
      question: 'Xác định bối cảnh (không gian, thời gian) và nhân vật chính trong đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Không gian: Căn gác trọ ẩm thấp nơi phố huyện tiêu điều.',
        'Thời gian: Một đêm giáp Tết năm 1944.',
        'Nhân vật chính: Bà cụ Tứ.',
      ],
      weakAnswer: 'Câu chuyện xảy ra ở một khu trọ nghèo vào dịp gần Tết, nhân vật chính là bà cụ Tứ và anh Tràng.',
      weakDiagnosis:
        'Bỏ sót mốc thời gian cụ thể "đêm giáp Tết năm 1944", thiếu địa điểm "phố huyện tiêu điều" và đưa cả nhân vật chưa trực tiếp xuất hiện hành động (anh Tràng chỉ được nhắc tới trong nỗi chờ) vào nhân vật chính của đoạn trích → mất 0,25 điểm.',
      weakHighlights: ['vào dịp gần Tết', 'và anh Tràng'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-04',
    number: 4,
    level: 'nhan-biet',
    genre: 'truyen',
    title: 'Chỉ ra chi tiết tiêu biểu / yếu tố kì ảo',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Chỉ ra các chi tiết kì ảo được sử dụng trong đoạn trích." (Đặc trưng Truyện truyền kì).',
      'Đề hỏi: "Tìm những chi tiết thể hiện tâm trạng / tính cách / hoàn cảnh của nhân vật X trong đoạn trích."',
      'Đề hỏi: "Liệt kê các chi tiết tiêu biểu gắn với hình ảnh Y trong văn bản."',
      'Dấu hiệu yếu tố kì ảo: Ma quỷ, thần tiên, cõi âm – cõi dương giao hòa, người chết sống lại, hóa thân, phép thuật, giấc mộng báo trước...',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Dẫn nhập đúng yêu cầu câu hỏi',
        points: '0,10đ',
        template: 'Các chi tiết [yêu cầu của đề: kì ảo / thể hiện tâm trạng X...] trong văn bản gồm:',
        tips: 'Lặp lại chính xác cụm từ khóa yêu cầu của đề bài để câu trả lời khớp thẳng vào khung ba-rem.',
        placeholders: [
          {
            token: '[yêu cầu của đề: kì ảo / thể hiện tâm trạng X...]',
            hint: 'Điền đúng đối tượng câu hỏi yêu cầu tìm kiếm.',
            example: 'kì ảo',
          },
        ],
      },
      {
        label: 'Bước 2 — Trích dẫn ĐẦY ĐỦ nguyên văn từng chi tiết trong ngoặc kép',
        points: '0,40đ',
        template: '• "[Trích nguyên văn chi tiết 1]" • "[Trích nguyên văn chi tiết 2]" • "[Trích nguyên văn chi tiết 3]"',
        tips: 'Rà từ câu đầu đến câu cuối văn bản để trích đủ 100% các chi tiết xuất hiện; tuyệt đối không tự ý tóm tắt làm mất từ khóa gốc.',
        placeholders: [
          {
            token: '[Trích nguyên văn chi tiết 1]',
            hint: 'Chép nguyên văn cụm từ/câu chứa chi tiết đầu tiên trong văn bản.',
            example: 'bóng người áo trắng bước ra từ làn khói hương nghi ngút',
          },
          {
            token: '[Trích nguyên văn chi tiết 2]',
            hint: 'Chép nguyên văn chi tiết thứ hai (không bỏ sót).',
            example: 'chiếc gương đồng bỗng tỏa ánh sáng xanh soi rõ chuyện mười năm trước',
          },
          {
            token: '[Trích nguyên văn chi tiết 3]',
            hint: 'Tiếp tục liệt kê nếu văn bản còn chi tiết thứ ba trở lên.',
            example: 'gà vừa gáy canh năm, bóng người liền hóa thành làn sương tan biến',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Cõi âm – cõi dương giao hòa & nhân vật siêu nhiên',
        effect:
          'Sự xuất hiện của thần tiên, long vương, ma quỷ, oan hồn, thủy phủ, âm ti giao tiếp trực tiếp với người trần.',
      },
      {
        name: 'Hóa thân & người chết sống lại',
        effect:
          'Nhân vật biến hóa hình dạng (hóa chim, hóa đá, hóa làn khói) hoặc hồn người đã khuất trở về trò chuyện, báo ân – báo oán.',
      },
      {
        name: 'Phép thuật & giấc mộng báo trước',
        effect:
          'Bùa phép, vật báu linh nghiệm, điềm báo siêu nhiên hoặc giấc mộng tiên tri mở nút cho biến cố thực tại.',
      },
      {
        name: 'Chi tiết tiêu biểu hiện thực (Tiểu thuyết / Truyện ngắn)',
        effect:
          'Chi tiết ngoại hình, cử chỉ nhỏ, lời nói hoặc vật kỷ niệm xuất hiện lặp lại, cô đọng bản chất tính cách hay số phận nhân vật.',
      },
    ],
    pitfalls: [
      'Chỉ trích 1–2 chi tiết đầu rồi dừng lại, bỏ sót chi tiết ở cuối đoạn trích → mất 0,25 điểm.',
      'Tự ý tóm tắt đại ý bằng lời của mình thay vì trích nguyên văn trong ngoặc kép "..." khiến mất từ khóa gốc trong ba-rem.',
      'Trích lẫn cả những chi tiết đời thực bình thường vào danh sách yếu tố kì ảo.',
    ],
    workedExample: {
      context:
        'Đêm rằm tháng Bảy, chàng thư sinh ngồi đọc sách bên cửa sổ bỗng thấy ngọn nến chuyển sang sắc xanh biếc. Từ làn sương ngoài vườn, một bóng áo trắng bước qua bức tường đóng kín, đặt lên án thư nhánh hoa quỳnh tỏa hương lạnh rồi dặn chàng tránh chuyến đò sớm hôm sau. Khi tiếng chuông chùa ngân lên, bóng người tan vào ánh trăng như chưa từng hiện hữu.',
      question: 'Chỉ ra các chi tiết kì ảo xuất hiện trong đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Các chi tiết kì ảo trong đoạn trích gồm:',
        '• "ngọn nến chuyển sang sắc xanh biếc";',
        '• "một bóng áo trắng bước qua bức tường đóng kín";',
        '• "dặn chàng tránh chuyến đò sớm hôm sau" (báo mộng/tiên tri);',
        '• "Khi tiếng chuông chùa ngân lên, bóng người tan vào ánh trăng như chưa từng hiện hữu".',
      ],
      weakAnswer: 'Trong đoạn trích có yếu tố kì ảo là xuất hiện hồn ma báo trước cho chàng thư sinh biết nguy hiểm.',
      weakDiagnosis:
        'Tự ý tóm tắt chung chung bằng từ ngữ ngoài văn bản ("hồn ma"), không trích dẫn nguyên văn và bỏ sót các chi tiết kì ảo cụ thể ("ngọn nến chuyển sang sắc xanh biếc", "bước qua bức tường đóng kín", "tan vào ánh trăng") → chỉ đạt tối đa 0,25/0,5 điểm.',
      weakHighlights: ['xuất hiện hồn ma báo trước'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     NHÓM 1.2: NGỮ LIỆU THƠ (DẠNG 5 → DẠNG 7)
     ========================================================================== */
  {
    id: 'dang-05',
    number: 5,
    level: 'nhan-biet',
    genre: 'tho',
    title: 'Xác định thể thơ',
    targetScore: '0,5 điểm',
    timeBudget: '1–2 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định thể thơ của văn bản trên."',
      'Đề hỏi: "Đoạn thơ trên được viết theo thể thơ nào?"',
      'Mẹo đếm nhanh: Đếm số tiếng (chữ) ở 4–6 dòng thơ đầu (không chỉ đếm 1–2 dòng) và đối chiếu quy luật vần, số dòng trong khổ.',
    ],
    formulaSteps: [
      {
        label: 'Bước duy nhất — Gọi chính xác tên thể thơ',
        points: '0,50đ',
        template: 'Thể thơ của văn bản là: [Tên thể thơ].',
        tips: 'Kiểm tra kỹ ít nhất 4–6 dòng thơ (và rà lướt cả đoạn xem có dòng nào phá cách số chữ không) trước khi chốt tên thể thơ.',
        placeholders: [
          {
            token: '[Tên thể thơ]',
            hint: 'Gọi đúng tên 1 trong 7 thể thơ phổ biến: năm chữ, bảy chữ, tám chữ, lục bát, song thất lục bát, thất ngôn tứ tuyệt / bát cú, hoặc thơ tự do.',
            example: 'Thơ tự do',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Thơ năm chữ (ngũ ngôn)',
        effect: 'Mỗi dòng thơ đều nhau 5 tiếng (5 chữ), nhịp thường 2/3 hoặc 3/2, có thể chia khổ 4 dòng hoặc nối liền.',
        example: 'Sóng bắt đầu từ gió / Gió bắt đầu từ đâu (5 – 5 chữ).',
      },
      {
        name: 'Thơ bảy chữ',
        effect: 'Mỗi dòng thơ đều nhau 7 tiếng (7 chữ), gieo vần linh hoạt theo thơ hiện đại, không gò bó niêm luật Đường luật.',
        example: 'Khổ 4 dòng hoặc nhiều khổ dài đều 7 chữ mỗi dòng.',
      },
      {
        name: 'Thơ tám chữ',
        effect: 'Mỗi dòng thơ đều nhau 8 tiếng (8 chữ), giàu nhạc điệu ngân vang, phổ biến trong Thơ mới và thơ hiện đại.',
        example: 'Mỗi dòng 8 tiếng đều đặn xuyên suốt văn bản.',
      },
      {
        name: 'Thơ lục bát',
        effect: 'Dòng 6 tiếng (lục) xen kẽ dòng 8 tiếng (bát); tiếng thứ 6 dòng lục hiệp vần với tiếng thứ 6 dòng bát.',
        example: 'Trăm năm trong cõi người ta (6) / Chữ tài chữ mệnh khéo là ghét nhau (8).',
      },
      {
        name: 'Song thất lục bát',
        effect: 'Cứ 2 dòng 7 tiếng đi liền với 1 dòng 6 tiếng và 1 dòng 8 tiếng tạo thành khổ 4 dòng (7–7–6–8) lặp lại.',
        example: 'Chu kỳ số chữ 7 – 7 – 6 – 8 đều đặn.',
      },
      {
        name: 'Thơ Đường luật (Thất ngôn tứ tuyệt / Thất ngôn bát cú)',
        effect: 'Gồm đúng 4 dòng 7 chữ (Thất ngôn tứ tuyệt) hoặc đúng 8 dòng 7 chữ (Thất ngôn bát cú) tuân thủ chặt chẽ luật bằng trắc, niêm, đối và vần chân.',
        example: 'Bài 4 câu 7 chữ hoặc 8 câu 7 chữ theo niêm luật cổ điển.',
      },
      {
        name: 'Thơ tự do',
        effect: 'Số chữ ở các dòng không đều nhau (lúc ngắn 2–4 chữ, lúc dài 9–12 chữ), ngắt nhịp và gieo vần phóng khoáng, linh hoạt — rất phổ biến ở thơ hiện đại, tượng trưng, siêu thực.',
        example: 'Các dòng thơ dài ngắn biến hóa linh hoạt theo mạch cảm xúc.',
      },
    ],
    pitfalls: [
      'Chỉ đếm 2 dòng đầu thấy đều 7 chữ liền kết luận "thơ bảy chữ", không để ý dòng 3 có 5 chữ hoặc 9 chữ (thực chất là Thơ tự do).',
      'Nhầm bài thơ bảy chữ hiện đại (nhiều khổ, không có niêm đối Đường luật) thành "Thất ngôn bát cú Đường luật".',
      'Ghi sai tên thể thơ bằng cách viết "thơ hiện đại", "thơ trữ tình" hay "thơ mới" — đây là giai đoạn/loại hình, không phải tên thể thơ.',
    ],
    workedExample: {
      context:
        'Chiều nghiêng qua mái ngói cũ (6)\nTiếng chuông ngân dài trên mặt sông loang nắng (10)\nCó mùa thu nào ngủ quên (6)\nTrong bàn tay mẹ (4)\nGiữa tháng chín gầy guộc gió heo may. (8)',
      question: 'Xác định thể thơ của đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: ['Thể thơ của văn bản là: Thơ tự do.'],
      weakAnswer: 'Đoạn trích được viết theo thể thơ hiện đại, dòng ngắn dòng dài không đều nhau.',
      weakDiagnosis:
        'Dùng sai thuật ngữ "thơ hiện đại" thay vì tên thể thơ chuẩn là "Thơ tự do" → mất trọn 0,5/0,5 điểm dù đã nhận ra dấu hiệu số chữ không đều.',
      weakHighlights: ['thể thơ hiện đại'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-06',
    number: 6,
    level: 'nhan-biet',
    genre: 'tho',
    title: 'Xác định nhân vật trữ tình và đối tượng trữ tình',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định nhân vật trữ tình trong đoạn thơ trên."',
      'Đề hỏi: "Chỉ ra nhân vật trữ tình và đối tượng trữ tình của bài thơ."',
      'Đề hỏi: "Cảm xúc trong bài thơ được bộc lộ qua lời của ai? Hướng tới đối tượng nào?"',
      'Dấu hiệu trong ngữ liệu: Tìm đại từ xưng hô trực tiếp ("tôi, con, anh, em, ta, chúng tôi") để gọi tên người đang nói; tìm đối tượng mà lời thơ hướng tới gọi tên, miêu tả, gửi gắm tình cảm.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Xác định Nhân vật trữ tình (người bộc lộ cảm xúc)',
        points: '0,25đ',
        template:
          'Nhân vật trữ tình: [Người xưng "tôi / con / anh / em..." / Nhân vật trữ tình ẩn mình (tác giả)].',
        tips: 'Luôn tự hỏi: "Ai là người đang cất tiếng nói và trực tiếp bộc lộ cảm xúc trong bài thơ?" — đó chính là nhân vật trữ tình.',
        placeholders: [
          {
            token: '[Người xưng "tôi / con / anh / em..." / Nhân vật trữ tình ẩn mình (tác giả)]',
            hint: 'Nếu bài thơ có đại từ xưng hô ngôi thứ nhất thì trích kèm đại từ; nếu không có đại từ thì ghi "nhân vật trữ tình ẩn mình (tác giả)".',
            example: 'Người con (xưng "con")',
          },
        ],
      },
      {
        label: 'Bước 2 — Xác định Đối tượng trữ tình (nếu đề hỏi)',
        points: '0,25đ',
        template: 'Đối tượng trữ tình: [Người / sự vật / cảnh vật khơi nguồn cảm xúc cụ thể trong bài thơ].',
        tips: 'Đối tượng trữ tình là đích đến của cảm xúc (mẹ, quê hương, đất nước, mùa thu, người yêu...) — tuyệt đối không đảo ngược với nhân vật trữ tình.',
        placeholders: [
          {
            token: '[Người / sự vật / cảnh vật khơi nguồn cảm xúc cụ thể trong bài thơ]',
            hint: 'Gọi đúng tên người, cảnh vật hoặc hiện tượng được nhân vật trữ tình hướng tới bày tỏ cảm xúc.',
            example: 'Người mẹ và những mùa đông tảo tần của mẹ',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Nhân vật trữ tình hiện diện trực tiếp',
        effect:
          'Xuất hiện rõ ràng qua đại từ xưng hô ngôi thứ nhất ("tôi, ta, anh, em, con, chúng ta"), trực tiếp trò chuyện hoặc giãi bày nỗi niềm.',
        example: 'Con trở về thăm mái bếp chiều đông / Nghe khói rạ cay xè đôi mắt mẹ → Nhân vật trữ tình: người con (xưng "con").',
      },
      {
        name: 'Nhân vật trữ tình ẩn mình',
        effect:
          'Không xưng đại từ ngôi thứ nhất trong văn bản; cảm xúc được bộc lộ gián tiếp qua cái nhìn, giọng điệu, cách chọn hình ảnh của chính tác giả.',
        example: 'Mùa thu rơi nhẹ trên hiên cũ / Tiếng lá khô chạm khẽ giấc mơ xưa → Nhân vật trữ tình ẩn mình (tác giả).',
      },
      {
        name: 'Đối tượng trữ tình',
        effect:
          'Con người (mẹ, cha, người lính, người yêu), cảnh vật (dòng sông, quê hương, mùa thu) hoặc hiện tượng khơi nguồn cảm xúc để nhân vật trữ tình hướng về.',
        example: 'Trong bài thơ người con viết về mẹ: Nhân vật trữ tình là người con; Đối tượng trữ tình là người mẹ.',
      },
    ],
    pitfalls: [
      'Đánh tráo nhân vật trữ tình thành đối tượng trữ tình (ví dụ: bài thơ con nhớ mẹ nhưng lại trả lời "nhân vật trữ tình là người mẹ").',
      'Khi bài thơ không xuất hiện chữ "tôi" liền kết luận "bài thơ không có nhân vật trữ tình" — đây là sai lầm nghiêm trọng, phải gọi là "nhân vật trữ tình ẩn mình (tác giả)".',
      'Không tách riêng hai gạch đầu dòng khi đề hỏi cả hai đối tượng, gây rối ý.',
    ],
    workedExample: {
      context:
        'Con đi qua bao thành phố sáng đèn\nVẫn nhớ dáng mẹ còng bên giếng nước đầu sân\nĐôi bàn tay nứt nẻ mùa gió bấc\nGiữ cho con cả một khoảng trời bình yên.',
      question: 'Xác định nhân vật trữ tình và đối tượng trữ tình trong đoạn thơ trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Nhân vật trữ tình: Người con (xưng "con").',
        'Đối tượng trữ tình: Người mẹ (hình ảnh dáng mẹ còng, đôi bàn tay nứt nẻ và sự hy sinh thầm lặng của mẹ).',
      ],
      weakAnswer: 'Nhân vật trữ tình trong đoạn thơ là người mẹ tảo tần bên giếng nước.',
      weakDiagnosis:
        'Đánh tráo hoàn toàn giữa "nhân vật trữ tình" (người đang cất tiếng nói — người con) và "đối tượng trữ tình" (người được nói tới — người mẹ), lại bỏ sót một vế câu hỏi → mất trọn 0,5/0,5 điểm.',
      weakHighlights: ['Nhân vật trữ tình trong đoạn thơ là người mẹ'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-07',
    number: 7,
    level: 'nhan-biet',
    genre: 'tho',
    title: 'Chỉ ra từ ngữ, hình ảnh, biểu tượng hoặc biện pháp tu từ',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Chỉ ra những từ ngữ, hình ảnh miêu tả / thể hiện... trong đoạn thơ trên."',
      'Đề hỏi: "Tìm các hình ảnh biểu tượng / hình ảnh siêu thực xuất hiện trong khổ thơ..."',
      'Đề hỏi: "Chỉ ra biện pháp tu từ được sử dụng trong hai dòng thơ sau." (Mức Nhận biết 0,5đ chỉ yêu cầu chỉ ra, không hỏi tác dụng).',
      'Dấu hiệu trong ngữ liệu: Cụm danh từ, động từ, tính từ giàu sức gợi hình ảnh, biểu tượng tương giao hoặc tín hiệu tu từ (như, là, lặp cấu trúc, gọi vật bằng từ chỉ người...).',
    ],
    formulaSteps: [
      {
        label: 'Trường hợp A — Chỉ ra từ ngữ, hình ảnh hoặc biểu tượng',
        points: '0,50đ',
        template:
          'Những từ ngữ/hình ảnh thể hiện [yêu cầu của đề] là: "[trích 1]", "[trích 2]", "[trích 3]".',
        tips: 'Trích đúng phạm vi khổ/dòng đề yêu cầu, chép nguyên văn trong ngoặc kép và liệt kê đủ tất cả các chi tiết có trong khổ đó.',
        placeholders: [
          {
            token: '[yêu cầu của đề]',
            hint: 'Lặp lại chính xác nội dung câu hỏi yêu cầu tìm (thời gian, mùa thu, biểu tượng ký ức...).',
            example: 'bức tranh chiều thu tĩnh lặng',
          },
          {
            token: '[trích 1]',
            hint: 'Từ ngữ hoặc cụm hình ảnh đầu tiên trích nguyên văn từ dòng thơ.',
            example: 'nắng nhạt buông trên mái rạ',
          },
          {
            token: '[trích 2]',
            hint: 'Từ ngữ/hình ảnh thứ hai trích nguyên văn.',
            example: 'khói lam bảng lảng',
          },
          {
            token: '[trích 3]',
            hint: 'Từ ngữ/hình ảnh thứ ba (liệt kê đầy đủ không bỏ sót).',
            example: 'tiếng chuông chiều rơi vỡ',
          },
        ],
      },
      {
        label: 'Trường hợp B — Chỉ ra biện pháp tu từ (ở mức Nhận biết 0,5đ)',
        points: '0,50đ',
        template:
          'Biện pháp tu từ được sử dụng là: [Tên biện pháp tu từ] qua từ ngữ/hình ảnh "[trích dẫn nguyên văn]".',
        tips: 'Dù câu hỏi chỉ 0,5đ mức Nhận biết, BẮT BUỘC có đủ 2 vế: gọi đúng tên BPTT (0,25đ) + trích dẫn cụm từ minh họa (0,25đ).',
        placeholders: [
          {
            token: '[Tên biện pháp tu từ]',
            hint: 'Gọi đúng tên biện pháp: so sánh, ẩn dụ, nhân hóa, điệp ngữ, điệp cấu trúc, liệt kê, đối lập, câu hỏi tu từ...',
            example: 'ẩn dụ chuyển đổi cảm giác',
          },
          {
            token: '[trích dẫn nguyên văn]',
            hint: 'Trích chính xác cụm từ chứa biện pháp tu từ trong ngoặc kép.',
            example: 'tiếng chuông chiều rơi vỡ trên mặt sông',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Từ ngữ / hình ảnh gợi tả trực tiếp',
        effect:
          'Các từ láy, tính từ màu sắc, động từ, danh từ khắc họa cảnh vật thiên nhiên, đời sống hoặc trạng thái tâm hồn của nhân vật trữ tình.',
      },
      {
        name: 'Hình ảnh biểu tượng (thơ có yếu tố tượng trưng)',
        effect:
          'Hình ảnh vật thể cụ thể nhưng hàm chứa tầng nghĩa sâu xa về thân phận, thời gian, tâm linh hoặc có sự tương giao giữa các giác quan (âm thanh có màu sắc, mùi hương có hình khối...).',
      },
      {
        name: 'Hình ảnh độc đáo / siêu thực',
        effect:
          'Những kết hợp hình ảnh lạ hóa, vượt khỏi logic thông thường để mở ra thế giới tiềm thức, giấc mơ và liên tưởng bất ngờ.',
      },
      {
        name: 'Biện pháp tu từ ở mức Nhận biết',
        effect:
          'Gọi chính xác tên biện pháp (so sánh, ẩn dụ, nhân hóa, hoán dụ, điệp ngữ, liệt kê, tương phản, câu hỏi tu từ...) đi kèm nguyên văn từ ngữ thể hiện — không cần phân tích dài dòng khi đề chỉ hỏi "Chỉ ra".',
      },
    ],
    pitfalls: [
      'Gọi tên biện pháp tu từ nhưng quên trích dẫn cụm từ ngữ/hình ảnh minh họa → mất ngay 0,25/0,5 điểm.',
      'Chép nguyên cả khổ thơ dài mà không khoanh đúng từ ngữ, hình ảnh trọng tâm đề yêu cầu.',
      'Đề yêu cầu tìm trong "khổ 2" nhưng thí sinh lại trích lẫn hình ảnh từ khổ 1 hoặc khổ 3.',
    ],
    workedExample: {
      context:
        'Những mùa mưa đi qua mái hiên gầy\nTiếng gió hát ru tường vôi loang lổ\nGiọt thời gian rơi xanh màu rêu cũ\nGiữ nguyên mùi ký ức thuở ấu thơ.',
      question: 'Chỉ ra một biện pháp tu từ nổi bật được sử dụng trong hai dòng thơ cuối. (0,5 điểm)',
      fullScoreAnswer: [
        'Biện pháp tu từ được sử dụng trong hai dòng thơ cuối là: Ẩn dụ (ẩn dụ chuyển đổi cảm giác) qua hình ảnh "Giọt thời gian rơi xanh màu rêu cũ" (hoặc "mùi ký ức").',
      ],
      weakAnswer: 'Hai dòng thơ cuối sử dụng biện pháp tu từ ẩn dụ.',
      weakDiagnosis:
        'Chỉ gọi tên biện pháp tu từ mà không trích dẫn hình ảnh/từ ngữ minh họa trong ngoặc kép ("Giọt thời gian rơi xanh màu rêu cũ" / "mùi ký ức") → chỉ đạt 0,25/0,5 điểm.',
      weakHighlights: ['biện pháp tu từ ẩn dụ.'],
    },
    relatedExamIds: [],
  },

  /* ==========================================================================
     NHÓM 1.3: NGỮ LIỆU NGHỊ LUẬN XÃ HỘI (DẠNG 8 → DẠNG 10)
     ========================================================================== */
  {
    id: 'dang-08',
    number: 8,
    level: 'nhan-biet',
    genre: 'nlxh',
    title: 'Xác định luận đề (vấn đề nghị luận)',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định luận đề của văn bản trên."',
      'Đề hỏi: "Vấn đề nghị luận được bàn đến trong đoạn trích là gì?"',
      'Đề hỏi: "Đoạn trích trên bàn luận về vấn đề gì?"',
      'Mẹo tìm nhanh: Quét ngay 3 vị trí vàng — nhan đề (nếu có), câu mở đầu đoạn 1 và câu kết luận đoạn cuối; khái quát thành một cụm danh từ ngắn gọn, trúng trọng tâm.',
    ],
    formulaSteps: [
      {
        label: 'Bước duy nhất — Gọi tên luận đề bằng một cụm danh từ khái quát',
        points: '0,50đ',
        template: 'Luận đề (vấn đề nghị luận) của văn bản là: [Cụm danh từ nêu đúng trọng tâm vấn đề].',
        tips: 'Không chép nguyên một câu dài lê thê làm luận đề, cũng không ghi quá cụt ngủn 1–2 từ chung chung (như "tự học") mà thiếu góc tiếp cận (như "vai trò của sự tự học đối với người trẻ trong thời đại số").',
        placeholders: [
          {
            token: '[Cụm danh từ nêu đúng trọng tâm vấn đề]',
            hint: 'Dùng cấu trúc: "Vai trò / Ý nghĩa / Tầm quan trọng / Bản chất / Cách ứng xử trước..." + từ khóa lặp lại nhiều nhất ở nhan đề, đầu và cuối bài.',
            example: 'Vai trò của sự tự học đối với người trẻ trong thời đại số',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Vị trí 1 — Nhan đề văn bản (nếu có)',
        effect:
          'Nhan đề thường gói gọn trực tiếp từ khóa hạt nhân của luận đề; kết hợp nội dung toàn bài để diễn đạt thành cụm danh từ rõ nghĩa.',
      },
      {
        name: 'Vị trí 2 — Câu mở đầu đoạn 1 (câu nêu vấn đề)',
        effect:
          'Các văn bản nghị luận xã hội chuẩn mực thường giới thiệu thẳng vấn đề bàn luận ngay trong 1–2 câu đầu tiên của đoạn mở.',
      },
      {
        name: 'Vị trí 3 — Câu kết luận đoạn cuối (câu chốt tư tưởng)',
        effect:
          'Đoạn kết thường khẳng định lại thông điệp trung tâm, giúp kiểm chứng xem luận đề mình xác định có bao quát trọn vẹn toàn văn bản hay không.',
      },
      {
        name: 'Khung cụm danh từ chuẩn gọi tên luận đề',
        effect:
          'Gọi tên theo mẫu: "Vai trò / Ý nghĩa / Giá trị của [X] đối với [Y]" hoặc "Thái độ ứng xử đúng đắn trước [hiện tượng X]".',
      },
    ],
    pitfalls: [
      'Nhầm một luận điểm bộ phận (chỉ đúng cho 1 đoạn nhỏ) thành luận đề của cả văn bản.',
      'Ghi quá sơ sài 1–2 chữ (ví dụ: "Sự tự học") khiến không rõ văn bản bàn về vai trò, thực trạng hay giải pháp của vấn đề đó.',
      'Chép nguyên xi cả đoạn mở bài dài 3–4 dòng thay vì khái quát thành cụm danh từ sắc nét.',
    ],
    workedExample: {
      context:
        'Giữa kỷ nguyên trí tuệ nhân tạo có thể trả lời hàng nghìn câu hỏi chỉ trong tích tắc, năng lực tự học của người trẻ lại càng trở nên sống còn. Tự học không đơn thuần là tự đọc thêm sách, mà là khả năng đặt câu hỏi đúng, kiểm chứng thông tin và chủ động kiến tạo tri thức mới. Nếu thiếu tinh thần tự học, con người dễ trở nên lệ thuộc vào công cụ và đánh mất bản lĩnh tư duy độc lập. Bởi vậy, nuôi dưỡng thói quen tự học chính là chiếc chìa khóa bền vững nhất để thế hệ trẻ làm chủ tương lai số.',
      question: 'Xác định luận đề của đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Luận đề (vấn đề nghị luận) của văn bản là: Vai trò / Tầm quan trọng của năng lực tự học đối với người trẻ trong kỷ nguyên trí tuệ nhân tạo (thời đại số).',
      ],
      weakAnswer: 'Luận đề của đoạn trích là trí tuệ nhân tạo và việc tự đọc sách.',
      weakDiagnosis:
        'Bám nhầm chi tiết phụ ("trí tuệ nhân tạo", "tự đọc sách") thay vì trục tư tưởng bao trùm cả câu mở và câu kết là "vai trò của năng lực tự học đối với người trẻ trong kỷ nguyên AI" → mất 0,5 điểm.',
      weakHighlights: ['trí tuệ nhân tạo và việc tự đọc sách'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-09',
    number: 9,
    level: 'nhan-biet',
    genre: 'nlxh',
    title: 'Chỉ ra luận điểm, lí lẽ hoặc bằng chứng (dẫn chứng)',
    targetScore: '0,5 điểm',
    timeBudget: '2–3 phút',
    recognitionCues: [
      'Đề hỏi: "Chỉ ra luận điểm chính của đoạn văn thứ hai."',
      'Đề hỏi: "Tìm những lí lẽ / bằng chứng (dẫn chứng) được tác giả sử dụng trong đoạn trích."',
      'Đề hỏi: "Nêu các bằng chứng làm rõ cho nhận định... trong văn bản."',
      'Dấu hiệu phân biệt: Luận điểm là câu chốt ý kiến của đoạn; Lí lẽ là câu giải thích "tại sao / như thế nào"; Bằng chứng là số liệu, nhân vật có thật, sự kiện thực tế, nghiên cứu hoặc danh ngôn.',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Ghi rõ nhãn yếu tố lập luận đề yêu cầu',
        points: '0,10đ',
        template: '[Luận điểm / Lí lẽ / Bằng chứng] được tác giả sử dụng trong đoạn trích là:',
        tips: 'Nếu đề hỏi 2 yếu tố (ví dụ cả lí lẽ và bằng chứng), bắt buộc tách thành 2 gạch đầu dòng ghi nhãn riêng biệt.',
        placeholders: [
          {
            token: '[Luận điểm / Lí lẽ / Bằng chứng]',
            hint: 'Ghi đúng tên yếu tố câu hỏi yêu cầu xác định.',
            example: 'Các bằng chứng (dẫn chứng)',
          },
        ],
      },
      {
        label: 'Bước 2 — Trích dẫn nguyên văn trong ngoặc kép "..."',
        points: '0,40đ',
        template: '• "[Trích nguyên văn câu/chi tiết 1]" • "[Trích nguyên văn câu/chi tiết 2]"',
        tips: 'Với bằng chứng, phải chép chính xác con số, tên riêng, tên công trình/sự kiện trong ngoặc kép; không làm tròn sai số liệu hoặc tóm tắt mất chi tiết xác thực.',
        placeholders: [
          {
            token: '[Trích nguyên văn câu/chi tiết 1]',
            hint: 'Chép nguyên văn câu luận điểm, câu lí lẽ hoặc chi tiết bằng chứng thứ nhất.',
            example: 'Theo khảo sát của UNESCO năm 2024, hơn 68% sinh viên đại học sử dụng công cụ AI hằng tuần',
          },
          {
            token: '[Trích nguyên văn câu/chi tiết 2]',
            hint: 'Chép tiếp nguyên văn chi tiết thứ hai nếu có nhiều lí lẽ/bằng chứng.',
            example: 'nhà vật lí Richard Feynman nổi tiếng với phương pháp tự giảng lại kiến thức bằng ngôn ngữ giản dị nhất',
          },
        ],
      },
    ],
    subCases: [
      {
        name: 'Luận điểm',
        effect:
          'Câu nêu ý kiến, tư tưởng hoặc nhận định chính bao trùm một đoạn văn — thường đặt ở vị trí đầu đoạn (diễn dịch) hoặc cuối đoạn (quy nạp).',
        example: 'Áp lực đồng trang lứa có thể trở thành động lực tích cực nếu người trẻ biết chuyển hóa thành mục tiêu học hỏi.',
      },
      {
        name: 'Lí lẽ',
        effect:
          'Những câu phân tích, cắt nghĩa, giải thích "vì sao", "như thế nào" bằng lập luận logic để chứng tỏ luận điểm là có cơ sở.',
        example: 'Bởi khi quan sát nỗ lực của bạn bè, mỗi cá nhân sẽ nhận ra giới hạn của bản thân và tìm ra phương pháp cải thiện phù hợp.',
      },
      {
        name: 'Bằng chứng (dẫn chứng)',
        effect:
          'Những dữ kiện xác thực từ thực tế đời sống: số liệu thống kê, tên nhân vật có thật, sự kiện lịch sử – xã hội, kết quả nghiên cứu khoa học, câu danh ngôn trích dẫn.',
        example: 'Nghiên cứu của Đại học Stanford cho thấy nhóm học tập có mục tiêu rõ ràng cải thiện 32% hiệu suất hoàn thành bài tập.',
      },
    ],
    pitfalls: [
      'Nhầm câu lí lẽ (mang tính suy luận chung) thành bằng chứng (dữ kiện, nhân vật, số liệu xác thực).',
      'Chỉ trích một phần bằng chứng mà bỏ sót tên cơ quan nghiên cứu, mốc thời gian hoặc số liệu đi kèm.',
      'Chép nguyên cả đoạn văn 5–6 dòng khi đề chỉ hỏi một câu luận điểm hoặc một bằng chứng cụ thể.',
    ],
    workedExample: {
      context:
        'Kiên trì với những bước tiến nhỏ mỗi ngày tạo ra sức mạnh tích lũy đáng kinh ngạc. Khi lặp lại một thói quen tốt đều đặn, não bộ sẽ giảm dần lực cản tâm lí và biến nỗ lực thành phản xạ tự nhiên. Tác giả James Clear trong cuốn "Thói quen nguyên tử" đã chỉ ra quy tắc toán học: nếu mỗi ngày bạn cải thiện chỉ 1%, sau một năm năng lực của bạn sẽ tăng gấp 37 lần; tương tự, đội tuyển xe đạp Anh quốc đã giành liên tiếp 5 chức vô địch Tour de France nhờ chiến lược tối ưu từng chi tiết nhỏ 1%.',
      question: 'Chỉ ra luận điểm và các bằng chứng được tác giả sử dụng trong đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Luận điểm: "Kiên trì với những bước tiến nhỏ mỗi ngày tạo ra sức mạnh tích lũy đáng kinh ngạc."',
        'Bằng chứng:',
        '• "Tác giả James Clear trong cuốn \'Thói quen nguyên tử\' đã chỉ ra quy tắc toán học: nếu mỗi ngày bạn cải thiện chỉ 1%, sau một năm năng lực của bạn sẽ tăng gấp 37 lần";',
        '• "đội tuyển xe đạp Anh quốc đã giành liên tiếp 5 chức vô địch Tour de France nhờ chiến lược tối ưu từng chi tiết nhỏ 1%".',
      ],
      weakAnswer:
        'Bằng chứng là khi lặp lại thói quen tốt đều đặn thì não bộ giảm lực cản tâm lí, ngoài ra tác giả còn nhắc đến sách của James Clear.',
      weakDiagnosis:
        'Bỏ quên vế xác định luận điểm, nhầm câu lí lẽ ("não bộ giảm lực cản tâm lí") thành bằng chứng và bỏ sót bằng chứng thứ hai (đội tuyển xe đạp Anh quốc) → chỉ đạt 0,25/0,5 điểm.',
      weakHighlights: ['khi lặp lại thói quen tốt đều đặn thì não bộ giảm lực cản tâm lí'],
    },
    relatedExamIds: [],
  },
  {
    id: 'dang-10',
    number: 10,
    level: 'nhan-biet',
    genre: 'nlxh',
    title: 'Xác định thao tác lập luận / phương thức biểu đạt',
    targetScore: '0,5 điểm',
    timeBudget: '1–2 phút',
    recognitionCues: [
      'Đề hỏi: "Xác định phương thức biểu đạt chính của văn bản trên."',
      'Đề hỏi: "Chỉ ra thao tác lập luận chính / chủ yếu được sử dụng trong đoạn trích."',
      'Đề hỏi: "Chỉ ra các thao tác lập luận (hoặc phương thức biểu đạt) được kết hợp trong đoạn văn."',
      'CẢNH BÁO BẪY TỪ KHÓA: Hễ đề có chữ "chính" hoặc "chủ yếu" → BẮT BUỘC chỉ ghi DUY NHẤT 01 đáp án!',
    ],
    formulaSteps: [
      {
        label: 'Bước 1 — Soi từ khóa "chính / chủ yếu" hay "các..." trong đề bài',
        points: '0,25đ',
        template:
          '[Phương thức biểu đạt chính / Thao tác lập luận chủ yếu] của văn bản là: [DUY NHẤT 1 tên chuẩn].',
        tips: 'Nếu đề có từ "chính / chủ yếu" mà liệt kê 2–3 đáp án sẽ bị mất điểm vì không xác định được yếu tố chủ đạo.',
        placeholders: [
          {
            token: '[Phương thức biểu đạt chính / Thao tác lập luận chủ yếu]',
            hint: 'Phân biệt rạch ròi 2 hệ khái niệm: 6 Phương thức biểu đạt vs. 6 Thao tác lập luận.',
            example: 'Phương thức biểu đạt chính',
          },
          {
            token: '[DUY NHẤT 1 tên chuẩn]',
            hint: 'Chọn đúng 1 trong 6 PTBĐ (Nghị luận, Tự sự, Biểu cảm, Miêu tả, Thuyết minh, Hành chính – công vụ) hoặc 1 trong 6 TTLL (Giải thích, Phân tích, Chứng minh, Bình luận, So sánh, Bác bỏ).',
            example: 'Nghị luận',
          },
        ],
      },
      {
        label: 'Bước 2 — Trường hợp đề hỏi số nhiều ("các thao tác / các phương thức")',
        points: '0,25đ',
        template:
          'Các [thao tác lập luận / phương thức biểu đạt] được kết hợp trong đoạn trích là: [Tên 1], [Tên 2] (kèm dấu hiệu ngắn nếu cần).',
        tips: 'Tuyệt đối không trộn lẫn tên của nhóm PTBĐ sang nhóm TTLL (ví dụ: "Nghị luận" là PTBĐ, không phải thao tác lập luận).',
        placeholders: [
          {
            token: '[thao tác lập luận / phương thức biểu đạt]',
            hint: 'Gọi đúng hệ thuật ngữ mà đề bài đang hỏi.',
            example: 'thao tác lập luận',
          },
          {
            token: '[Tên 1]',
            hint: 'Yếu tố nổi bật thứ nhất có căn cứ rõ trong đoạn.',
            example: 'Phân tích',
          },
          {
            token: '[Tên 2]',
            hint: 'Yếu tố kết hợp thứ hai có căn cứ rõ trong đoạn.',
            example: 'Chứng minh',
          },
        ],
      },
    ],
    subCases: [
      {
        name: '[TTLL 1] Giải thích',
        effect: 'Cắt nghĩa khái niệm, giải đáp rõ bản chất đối tượng ("...là gì?", "...nghĩa là...").',
      },
      {
        name: '[TTLL 2] Phân tích',
        effect: 'Chia nhỏ đối tượng/vấn đề thành từng khía cạnh, biểu hiện, nguyên nhân – hệ quả để mổ xẻ sâu sắc.',
      },
      {
        name: '[TTLL 3] Chứng minh',
        effect: 'Đưa ra dẫn chứng thực tế, số liệu, sự kiện, nhân vật xác thực để khẳng định tính đúng đắn của luận điểm.',
      },
      {
        name: '[TTLL 4] Bình luận',
        effect: 'Đánh giá đúng – sai, tốt – xấu, bàn bạc mở rộng ý nghĩa và bày tỏ quan điểm, thái độ cá nhân.',
      },
      {
        name: '[TTLL 5] So sánh',
        effect: 'Đặt hai đối tượng, hai quan điểm hoặc hai hoàn cảnh cạnh nhau để làm nổi bật điểm giống và khác nhau.',
      },
      {
        name: '[TTLL 6] Bác bỏ',
        effect: 'Chỉ ra sự sai lầm, phiến diện, lệch lạc của một ý kiến trái ngược rồi dùng lí lẽ/bằng chứng gạt bỏ nó.',
      },
      {
        name: '[PTBĐ 1] Nghị luận',
        effect: 'Dùng hệ thống luận điểm, lí lẽ và bằng chứng để bàn luận, thuyết phục người đọc về một vấn đề tư tưởng, xã hội (PTBĐ chính của văn bản NLXH).',
      },
      {
        name: '[PTBĐ 2] Tự sự',
        effect: 'Kể lại một chuỗi sự việc có nhân vật, diễn biến và cốt truyện (PTBĐ chính của Tiểu thuyết, Truyện ngắn, Truyện truyền kì).',
      },
      {
        name: '[PTBĐ 3] Biểu cảm',
        effect: 'Bộc lộ trực tiếp cảm xúc, tâm trạng, thái độ của người viết (PTBĐ chính của Thơ trữ tình).',
      },
      {
        name: '[PTBĐ 4] Miêu tả',
        effect: 'Tái hiện đường nét, màu sắc, âm thanh, hình dáng, trạng thái của cảnh vật hoặc con người.',
      },
      {
        name: '[PTBĐ 5] Thuyết minh',
        effect: 'Cung cấp tri thức khách quan, chính xác về nguồn gốc, đặc điểm, cấu tạo, công dụng của sự vật, hiện tượng.',
      },
      {
        name: '[PTBĐ 6] Hành chính – công vụ',
        effect: 'Văn bản giao tiếp theo khuôn mẫu pháp lí, quy chuẩn của cơ quan nhà nước và tổ chức (đơn từ, nghị định, thông báo...).',
      },
    ],
    pitfalls: [
      'Dính bẫy từ khóa "chính / chủ yếu": liệt kê tới 2–3 phương thức/thao tác khiến giám khảo không chấm điểm vì không nhận diện được yếu tố chủ đạo.',
      'Râu ông nọ cắm cằm bà kia: đề hỏi "thao tác lập luận" lại trả lời "Nghị luận, biểu cảm" (là PTBĐ); hoặc đề hỏi "PTBĐ" lại trả lời "Phân tích, chứng minh" (là TTLL).',
      'Nhầm thao tác "Bác bỏ" (phủ nhận quan điểm sai lầm cụ thể) với "Bình luận" (đánh giá chung).',
    ],
    workedExample: {
      context:
        'Nhiều người cho rằng thành công chỉ thuộc về những ai sở hữu trí thông minh bẩm sinh vượt trội. Quan niệm ấy thực chất rất phiến diện và dễ khiến người trẻ sớm bỏ cuộc trước khó khăn. Thực tế cho thấy tài năng thiên bẩm chỉ tạo ra lợi thế khởi đầu; nếu không có kỷ luật bền bỉ và tinh thần học hỏi không ngừng, lợi thế ấy cũng nhanh chóng bị bào mòn.',
      question: 'Xác định thao tác lập luận chính và phương thức biểu đạt chính của đoạn trích trên. (0,5 điểm)',
      fullScoreAnswer: [
        'Thao tác lập luận chính: Bác bỏ.',
        'Phương thức biểu đạt chính: Nghị luận.',
      ],
      weakAnswer:
        'Thao tác lập luận chính là nghị luận và phân tích. Phương thức biểu đạt chính là nghị luận, tự sự, biểu cảm.',
      weakDiagnosis:
        'Mắc đồng thời 2 lỗi nặng: gọi nhầm "nghị luận" (PTBĐ) vào thao tác lập luận, không nhận ra thao tác "Bác bỏ" ("Quan niệm ấy thực chất rất phiến diện..."), và liệt kê tới 3 PTBĐ dù đề hỏi "chính" → mất trọn 0,5/0,5 điểm.',
      weakHighlights: ['nghị luận và phân tích', 'nghị luận, tự sự, biểu cảm'],
    },
    relatedExamIds: [],
  },
];
