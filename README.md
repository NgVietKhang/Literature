# Đọc hiểu Ngữ văn 12 (TP.HCM) — Chinh phục trọn 5,0/5,0 điểm

Ứng dụng web học và luyện thi **Đọc hiểu Ngữ văn 12** bám sát cấu trúc **Kỳ thi chung Học kì 1 — Sở GD&ĐT TP.HCM (năm học 2026–2027)**, được xây dựng trên nền tảng **Vite + React + Vanilla CSS** theo phong cách **Warm Editorial — Giấy & Mực (Paper & Ink)** hỗ trợ đầy đủ **Light Mode** dịu mắt và **Dark Mode** đọc đêm.

---

## 1. Giới thiệu Ứng dụng & Điểm nổi bật

Website bao phủ trọn vẹn ma trận 5 loại ngữ liệu ngoài SGK (≤ 700 chữ, không thi Hài kịch ở phần Đọc hiểu), cấu trúc 5 câu hỏi – 5,0 điểm và chiến lược phân bổ 30 phút làm bài qua **6 tuyến trang tương tác**:

| Tuyến đường (HashRouter) | Chức năng cốt lõi | Quy mô học liệu |
| :--- | :--- | :--- |
| `#/` | **Tổng quan Ma trận & Chiến thuật 5,0đ:** Bản đồ 5 thể loại, thanh thời gian vàng 30 phút 4 chặng, 4 nguyên tắc vàng chấm điểm của Sở và tổng quan tiến độ. | 5 thể loại • 4 chặng • 4 nguyên tắc |
| `#/dang-bai` | **Thư viện 20 Dạng câu hỏi:** Lọc theo mức độ (Nhận biết / Thông hiểu / Vận dụng) & thể loại, tìm kiếm tiếng Việt không dấu, hộp công thức điền khuyết tương tác và chế độ **Mực đỏ giám khảo** so sánh bài đạt trọn điểm vs mất điểm oan. | 20 dạng (10 NB • 7 TH • 3 VD Câu 5) |
| `#/tieng-viet` | **4 Chuyên đề Tiếng Việt (Phụ lục 6):** Nói mỉa, Nghịch ngữ, 4 kiểu Lỗi logic và 2 kiểu Lỗi câu mơ hồ trực quan hóa theo sơ đồ 3 bước từ câu gốc đến câu viết lại trọn vẹn. | 4 chuyên đề • 6 kiểu lỗi trọng tâm |
| `#/de-mau` | **Phòng Soi 9 Đề mẫu Split-Pane:** Chia đôi màn hình Ngữ liệu bên trái – Đáp án giải phẫu ba-rem bên phải; lộ trình tự học 4 nấc, **Bút nhớ từ khóa ăn điểm**, **Soi dẫn chứng** tự động cuộn & tô sáng đồng bộ ngữ liệu, tự chấm điểm từng 0,25đ. | 9 đề (3 Truyện • 3 Thơ • 3 NLXH) = 45 câu (45,0đ) |
| `#/luyen-tap` | **Phòng Luyện tập Tự chấm Ba-rem:** Trắc nghiệm phản xạ Nhận biết & Tiếng Việt, bài tập tự gõ sửa Lỗi logic/Câu mơ hồ và **Xưởng viết Câu 5 (2,0đ)** có bộ đếm chữ/dòng (8–12 dòng), lưu nháp tự động và checkbox cộng điểm ba-rem. | 20 trắc nghiệm • 16 sửa lỗi • 6 xưởng Câu 5 |
| `#/on-cap-toc` | **Ôn cấp tốc trước giờ thi:** Bộ Flashcard lật 3D (phím tắt `Space`, `←`, `→`), Đồng hồ thi thử 30 phút / 15 phút chạy xuyên trang, Checklist 3 phút soát bài và xuất/nhập sao lưu tiến độ JSON. | 37 Flashcard 3D • 5 bước Checklist 3p |

### Các tính năng kỹ thuật nổi bật
- **Tìm kiếm toàn cục tức thời (`Ctrl+K` / `Cmd+K`):** Hỗ trợ gõ tiếng Việt không dấu (`noi mia`, `loi logic`, `dang 11`, `cau 5`...) xuyên suốt 20 dạng, 4 chuyên đề và 9 đề mẫu.
- **Lưu tiến độ cục bộ (`localStorage`):** Toàn bộ trạng thái đã thuộc, nháp bài viết, kết quả tự chấm, lịch sử quiz và checklist được lưu dưới một namespace duy nhất `literature12_tphcm_progress_v1`, hỗ trợ xuất/nhập tệp `.json` để chuyển máy.
- **Tối ưu hiệu năng & SEO:** Tách chunk bằng `React.lazy` + `Suspense` cho các trang nặng kết hợp `manualChunks` trong `vite.config.js` (tách riêng `vendor-react`, `vendor-router`, `data-exams`, `data-lessons`, `data-topics`, `data-practice`), cập nhật động `document.title` và thẻ `<meta name="description">` / Open Graph theo từng route và deep-link.

---

## 2. Kiến trúc Thư mục 4 Tầng

Dự án tách bạch triệt để **Nội dung học thuật** với **Giao diện & Logic tương tác** theo 4 tầng độc lập:

```text
NgVietKhang/Literature/
├── .github/workflows/
│   └── deploy.yml                       # CI/CD: validate:data → lint → build → deploy GitHub Pages
├── docs/                                # [TẦNG 1] TÀI LIỆU GỐC & ĐẶC TẢ
│   ├── cam-nang-goc-ngu-van-12-tphcm.md # Bản sao nguyên gốc cẩm nang Đọc hiểu Ngữ văn 12 TP.HCM
│   └── megaplan-ngu-van-12-doc-hieu.md  # Bản kế hoạch kiến trúc 12 phase của dự án
├── scripts/                             # [TẦNG 2] HỢP ĐỒNG & KIỂM ĐỊNH DỮ LIỆU
│   └── validate-data.mjs                # CLI chạy qua `npm run validate:data` / `validate:data:full`
├── public/
│   ├── favicon.svg                      # Biểu tượng ngòi bút & dấu ấn đỏ son
│   └── og-cover.svg                     # Ảnh chia sẻ Open Graph (1200×630)
├── src/
│   ├── schemas/                         # [TẦNG 2] HỢP ĐỒNG DỮ LIỆU (DATA CONTRACTS)
│   │   └── contentSchemas.js            # JSDoc typedefs, hằng số mục tiêu & hàm validate thuần
│   ├── data/                            # [TẦNG 3] DỮ LIỆU NỘI DUNG HỌC THUẦN TÚY
│   │   ├── index.js                     # Bộ tổng hợp, export và đồng bộ hai chiều relatedExamIds
│   │   ├── overview.js                  # Ma trận 5 thể loại, cấu trúc điểm, 30 phút, 4 nguyên tắc
│   │   ├── lessonsNhanBiet.js           # Dạng 01 → Dạng 10 (Nhận biết — 1,0đ)
│   │   ├── lessonsThongHieu.js          # Dạng 11 → Dạng 17 (Thông hiểu — 2,0đ)
│   │   ├── lessonsVanDung.js            # Dạng 18 → Dạng 20 (Vận dụng Câu 5 — 2,0đ)
│   │   ├── vietnameseTopics.js          # 4 Chuyên đề Tiếng Việt Phụ lục 6
│   │   ├── examsTruyen.js               # 3 Đề mẫu Nhóm Truyện (Tiểu thuyết, Truyện ngắn, Truyền kì)
│   │   ├── examsTho.js                  # 3 Đề mẫu Nhóm Thơ (Tự do, Tượng trưng, Siêu thực)
│   │   ├── examsNLXH.js                 # 3 Đề mẫu Nhóm Nghị luận xã hội
│   │   ├── practiceBank.js              # 20 câu Quiz, 16 bài Sửa lỗi & 6 đề Xưởng viết Câu 5
│   │   ├── flashcards.js                # 37 thẻ Flashcard 3D (NB, TH, Tiếng Việt, Vận dụng)
│   │   ├── checklist.js                 # 5 hạng mục Checklist 3 phút soát bài
│   │   └── fixtures/seedData.js         # Dữ liệu khung tối thiểu dùng cho kiểm thử giao diện
│   ├── styles/                          # [TẦNG 4] GIAO DIỆN, TRẠNG THÁI & TƯƠNG TÁC
│   │   ├── tokens.css                   # Bảng màu HSL Light/Dark Mode, typography, spacing, shadows
│   │   ├── base.css                     # Reset, vân giấy mịn, focus-visible, prefers-reduced-motion
│   │   ├── layout.css                   # App Shell, Sidebar, TopBar, Split-Pane, Responsive
│   │   └── components.css               # Style Vanilla CSS cho toàn bộ component & trạng thái loading
│   ├── hooks/
│   │   ├── useTheme.js                  # Chuyển & lưu Light/Dark Mode (`literature12_tphcm_theme`)
│   │   ├── useStudyProgress.js          # Store tiến độ tập trung (`literature12_tphcm_progress_v1`)
│   │   └── useExamTimer.js              # Đồng hồ đếm ngược 30p/15p xuyên trang kèm nhắc mốc chặng
│   ├── components/
│   │   ├── layout/                      # AppShell, Sidebar, TopBar, SearchModal, navItems
│   │   ├── ui/                          # ReadingPaper, FormulaBox, ScorePill, ComparisonSplit, ...
│   │   ├── lessons/                     # LessonFilterBar, LessonList, LessonDetail, VietnameseTopicView
│   │   ├── exams/                       # ExamSelector, PassagePane, RubricAnswerPane
│   │   └── practice/                    # QuickQuiz, ErrorFixer, EssayRubricGrader, FlashcardDeck, ...
│   ├── pages/                           # 6 trang chính (5 trang nặng lazy-load qua React.lazy)
│   ├── utils/
│   │   └── vietnameseText.js            # Chuẩn hóa tìm kiếm không dấu & nhãn metadata tiếng Việt
│   ├── App.jsx                          # HashRouter, React.lazy + Suspense, SEO meta động theo route
│   └── main.jsx                         # Điểm khởi chạy React
├── index.html                           # SEO, Open Graph, JSON-LD, Anti-FOUC theme & Google Fonts
├── eslint.config.js                     # Cấu hình ESLint Flat Config
├── vite.config.js                       # `base: './'` và cấu hình `manualChunks`
└── package.json
```

---

## 3. Hướng dẫn Cài đặt & Chạy Cục bộ

### Yêu cầu môi trường
- **Node.js** `>= 20` (khuyến nghị **Node.js 22 LTS**, đồng bộ với CI)
- **npm** đi kèm Node.js

### Các lệnh thường dùng

```bash
# 1. Cài đặt đúng phiên bản gói từ package-lock.json
npm ci

# 2. Chạy máy chủ phát triển cục bộ (Hot Module Replacement)
npm run dev

# 3. Kiểm định toàn vẹn dữ liệu học thuật
npm run validate:data
npm run validate:data:full

# 4. Kiểm tra chất lượng mã nguồn bằng ESLint
npm run lint

# 5. Đóng gói bản sản phẩm tĩnh vào thư mục dist/
npm run build

# 6. Xem trước bản build sản phẩm (giống hệt môi trường GitHub Pages)
npm run preview
```

---

## 4. Kiểm định Dữ liệu Tự động (`validate:data`)

Mọi dữ liệu trong `src/data/` đều được kiểm định tự động dựa trên hợp đồng `src/schemas/contentSchemas.js` qua lệnh:

- **`npm run validate:data`** *(chạy mặc định trong CI)*: Kiểm tra cấu trúc và tính nhất quán của toàn bộ kho dữ liệu mà không khóa cứng số lượng đề, cho phép mở rộng thêm đề mẫu hoặc bài tập mới:
  1. **Ngữ liệu đề thi:** `wordCount <= 700` chữ và khớp với số từ thực đếm (`countPassageWords`) với sai số cho phép `<= 5` chữ.
  2. **Điểm số chính xác:** Mỗi đề gồm đúng 5 câu có tổng điểm bằng đúng **`5,0` điểm**; tổng điểm các lớp ý (`rubricSegments`) trong từng câu bằng đúng `question.points`; mỗi đề Xưởng viết Câu 5 có tổng `rubricSteps` bằng đúng **`2,0` điểm**.
  3. **Neo dẫn chứng nguyên văn (`anchorId`):** Mọi chuỗi `highlights[].phrase` bắt buộc xuất hiện nguyên văn trong `passage[].text`; mọi `passageAnchorIds` trong đáp án bắt buộc tồn tại trong ngữ liệu của đề đó.
  4. **Tính duy nhất & Liên kết đối xứng hai chiều:** Không trùng `id` trong bất kỳ bộ sưu tập nào; mọi `linkedLessonIds`, `hasVietnameseTopic`, `relatedExamIds` hợp lệ và khớp hai chiều (được `src/data/index.js` tự động đồng bộ từ đề sang bài giảng/chuyên đề).
- **`npm run validate:data:full`**: Chạy toàn bộ các kiểm tra trên **kèm** xác nhận đúng định mức chuẩn trọn bộ (20 dạng = 10 NB + 7 TH + 3 VD, 4 chuyên đề Tiếng Việt, 5 mục checklist, 9 đề = 3 Truyện + 3 Thơ + 3 NLXH, tối thiểu 18 quiz, 16 sửa lỗi và 6 đề Câu 5).

---

## 5. Hướng dẫn Mở rộng Đề mẫu & Bài tập Mới

Nhờ kiến trúc 4 tầng, bạn **không cần sửa bất kỳ component giao diện hay CSS nào** khi bổ sung nội dung mới.

### A. Thêm một Đề Đọc hiểu mẫu mới

1. Mở tệp dữ liệu nhóm tương ứng:
   - Nhóm Truyện: `src/data/examsTruyen.js` (`group: 'truyen'`, `format: 'prose'`)
   - Nhóm Thơ: `src/data/examsTho.js` (`group: 'tho'`, `format: 'poem'`)
   - Nhóm Nghị luận xã hội: `src/data/examsNLXH.js` (`group: 'nlxh'`, `format: 'prose'`)
2. Thêm một đối tượng `ExamPaper` vào mảng export theo mẫu sau:

```js
{
  id: 'de-truyen-04',                 // Mã duy nhất
  group: 'truyen',                    // 'truyen' | 'tho' | 'nlxh'
  format: 'prose',                    // 'prose' | 'poem'
  subGenre: 'Truyện ngắn',
  title: 'Tên ngữ liệu ngoài SGK',
  sourceNote: 'Ghi chú tác giả / xuất xứ ngữ liệu (ngoài SGK)',
  wordCount: 540,                     // Bắt buộc <= 700 và khớp thực đếm
  passage: [
    {
      id: 'p1',
      label: 'Đoạn 1',                // Với thơ: 'Khổ 1', 'Khổ 2'...
      text: 'Nội dung đoạn văn hoặc khổ thơ...',
      highlights: [
        {
          anchorId: 'p1-h1',          // Duy nhất trong toàn đề
          phrase: 'chuỗi trích nguyên văn có trong text',
        },
      ],
    },
  ],
  questions: [
    // Đủ đúng 5 câu (number: 1..5), tổng points === 5.0
    {
      number: 1,
      level: 'nhan-biet',             // 'nhan-biet' | 'thong-hieu' | 'van-dung'
      points: 0.5,
      // hasVietnameseTopic: 'noi-mia', // (Tùy chọn) 'noi-mia' | 'nghich-ngu' | 'loi-logic' | 'cau-mo-ho'
      linkedLessonIds: ['dang-01'],   // Mã dạng từ 'dang-01'..'dang-20'
      prompt: 'Nội dung câu hỏi 1...',
      formulaHint: 'Gợi ý công thức nhanh trước khi mở đáp án...',
      rubricSegments: [
        {
          id: 'de-truyen-04-q1-s1',
          layerLabel: 'Lớp 1 — Xác định ngôi kể',
          points: 0.5,                // Tổng các lớp ý phải bằng đúng question.points
          answerText: 'Đáp án chuẩn đạt điểm tối đa...',
          keywords: ['ngôi kể thứ ba', 'toàn tri'],
          passageAnchorIds: ['p1-h1'],// Trỏ tới block.id hoặc highlight.anchorId
          examinerNote: 'Giải thích vì sao lớp ý này ăn điểm...',
        },
      ],
      commonMistakes: ['Lỗi thí sinh hay gặp khiến mất điểm oan...'],
    },
    // ... Câu 2 (0.5đ), Câu 3 (1.0đ), Câu 4 (1.0đ), Câu 5 (2.0đ)
  ],
}
```

3. `src/data/index.js` sẽ **tự động** cập nhật ngược `relatedExamIds` cho các dạng bài và chuyên đề Tiếng Việt tương ứng, đồng thời tự nạp đề mới vào Thanh tìm kiếm nhanh và Phòng Soi đề mẫu.
4. Chạy `npm run validate:data` để kiểm tra tính hợp lệ (wordCount, điểm số, neo dẫn chứng, liên kết).
   > *Lưu ý:* Nếu muốn chạy thêm `npm run validate:data:full` sau khi tăng tổng số đề vượt 9, hãy cập nhật hằng số `FULL_MODE_TARGETS.exams` và `examsByGroup` trong `src/schemas/contentSchemas.js`.

### B. Thêm Bài tập Luyện tập hoặc Flashcard mới

- **Trắc nghiệm phản xạ (`quickQuizzes` trong `src/data/practiceBank.js`):**
  Bắt buộc có `id` duy nhất, `category` (`'nhan-biet'` hoặc `'tieng-viet'`), `subCategory`, `question`, `options` (≥ 2 phương án), `correctIndex` hợp lệ và `explanation`; có thể gắn `linkedLessonId` hoặc `vietnameseTopicId`.
- **Bài tập Sửa lỗi Tiếng Việt (`errorFixExercises` trong `src/data/practiceBank.js`):**
  Bắt buộc có `id`, `topicId` (`'noi-mia' | 'nghich-ngu' | 'loi-logic' | 'cau-mo-ho'`), `subType`, `prompt`, `faultySentence`, `hints[]`, `checklistCriteria[]`, `modelAnswer`, `analysis`.
- **Đề Xưởng viết Câu 5 (`essayPrompts` trong `src/data/practiceBank.js`):**
  Bắt buộc có `id`, `lessonId` (`'dang-18' | 'dang-19' | 'dang-20'`), `title`, `excerpt`, `prompt`, `targetLines: [8, 12]`, `rubricSteps[]` (tổng điểm đúng `2,0đ`) và `modelEssay` có `breakdown[]` khớp từng `stepId`.
- **Thẻ Flashcard 3D (`src/data/flashcards.js`):**
  Bắt buộc có `id`, `category` (`'nhan-biet' | 'thong-hieu' | 'tieng-viet' | 'van-dung'`), `tag`, `front`, `back` (tùy chọn `tip`, `linkedId`).

Sau khi thêm, luôn chạy:
```bash
npm run validate:data && npm run lint && npm run build
```

---

## 6. Triển khai GitHub Pages (CI/CD)

Kho lưu trữ đi kèm workflow tự động tại [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Mỗi khi push lên nhánh `main` (hoặc kích hoạt thủ công qua **Actions → Deploy to GitHub Pages → Run workflow**), GitHub Actions sẽ lần lượt thực thi:
   - `npm ci`
   - `npm run validate:data`
   - `npm run lint`
   - `npm run build`
   - Xuất bản thư mục `dist/` lên GitHub Pages bằng `actions/deploy-pages@v4`.
2. **Cấu hình một lần trên GitHub:** Vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**.
3. **Chống lỗi 404 khi nhấn F5 trên subpath:** Ứng dụng sử dụng `base: './'` trong `vite.config.js` kết hợp `HashRouter` trong `src/App.jsx`, giúp mọi đường dẫn dạng `https://ngvietkhang.github.io/Literature/#/de-mau/de-truyen-01?cau=3` tải lại ổn định 100% ở mọi trình duyệt mà không cần cấu hình server rewrite.
