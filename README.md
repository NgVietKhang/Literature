# Đọc hiểu Ngữ văn 12 (TP.HCM) — Chinh phục trọn 5,0/5,0 điểm

Ứng dụng web học và luyện thi **Đọc hiểu Ngữ văn 12** bám sát cấu trúc **Kỳ thi chung Học kì 1 — Sở GD&ĐT TP.HCM (năm học 2026–2027)**, được xây dựng trên nền tảng **React 19 + Vite 6 + 100% Vanilla CSS** theo ngôn ngữ thiết kế **Warm Editorial 2.0** (*Sách học thuật hiện đại*) hỗ trợ **3 chế độ giấy đọc** (*Giấy kem / Giấy trắng / Đọc đêm*), tùy chỉnh cỡ chữ & giãn dòng toàn cục (`Aa`), **Chế độ Tập trung (Focus Mode)** và thanh điều hướng đáy cho Mobile.

---

## 1. Giới thiệu Ứng dụng & Điểm nổi bật

Website bao phủ trọn vẹn ma trận 5 loại ngữ liệu ngoài SGK (≤ 700 chữ, không thi Hài kịch ở phần Đọc hiểu), cấu trúc 5 câu hỏi – 5,0 điểm và chiến lược phân bổ 30 phút làm bài qua **6 tuyến trang tương tác**:

| Tuyến đường (HashRouter) | Chức năng cốt lõi | Quy mô học liệu |
| :--- | :--- | :--- |
| `#/` | **Tổng quan Ma trận & Lộ trình Khởi hành:** Thẻ gợi ý bước học tiếp theo (`NextStepCard`), bản đồ hợp nhất `5,0đ × 30 phút` 4 chặng, 5 thể loại dạng Tab gọn, 4 nguyên tắc vàng chấm điểm và kệ 9 đề mẫu. | 5 thể loại • 4 chặng • 4 nguyên tắc |
| `#/dang-bai` | **Thư viện 20 Dạng câu hỏi:** Workspace Bar gọn + Ngăn kéo chọn 20 dạng (`SlideOverDrawer`), chế độ **Xem nhanh ↔ Học sâu**, **FormulaBox 2.0** (điền sẵn ví dụ mẫu & sao chép công thức) và **ComparisonSplit 2.0** mực đỏ giám khảo. | 20 dạng (10 NB • 7 TH • 3 VD Câu 5) |
| `#/tieng-viet` | **4 Chuyên đề Tiếng Việt (Phụ lục 6):** 4 Segmented Tab (*Nói mỉa, Nghịch ngữ, Lỗi logic, Câu mơ hồ*) trực quan hóa theo **Sơ đồ Tiến trình 3 tầng dọc** thoáng rộng, hỗ trợ ẩn/hiện Bước 3 để tự sửa nhẩm trước khi đối chiếu. | 4 chuyên đề • 6 kiểu lỗi trọng tâm |
| `#/de-mau` | **Phòng Soi 9 Đề mẫu Split-Pane:** Workspace Bar 56px + Ngăn kéo 9 đề đưa Split-Pane lên ngay màn hình đầu tiên; lộ trình tự học 4 nấc tinh giản, **Bút nhớ từ khóa**, **Soi dẫn chứng 2 chiều** (có nút quay lại câu trên Mobile), phím tắt `1–5 / H / F` và tự chấm từng 0,25đ. | 9 đề (3 Truyện • 3 Thơ • 3 NLXH) = 45 câu (45,0đ) |
| `#/luyen-tap` | **Phòng Luyện tập Tự chấm Ba-rem:** Trắc nghiệm hỗ trợ phím tắt `1–4 / A–D / Enter`, Sửa lỗi Tiếng Việt toàn chiều ngang + Ngăn kéo 16 bài, và **Xưởng viết Câu 5 (2,0đ)** chống spoiler mặc định kèm **Thước đo 8–12 dòng** trực quan. | 20 trắc nghiệm • 16 sửa lỗi • 6 xưởng Câu 5 |
| `#/on-cap-toc` | **Trung tâm Ôn cấp tốc 3 Tab:** **Flashcard 3D** tự giãn chiều cao bằng CSS Grid (phím tắt `Space / ← / → / 1 / 2` & vuốt cảm ứng Mobile), **Checklist 3 phút** 2 tầng quét gọn trong 1 màn hình, Đồng hồ 30p/15p xuyên trang và xuất/nhập sao lưu tiến độ JSON. | 37 Flashcard 3D • 5 bước Checklist 3p |

### Các tính năng kỹ thuật nổi bật
- **Trải nghiệm đọc Warm Editorial 2.0:** 3 chế độ giấy (*Giấy kem / Giấy trắng / Đọc đêm* không sắc tím/neon), 3 cỡ chữ (`sm/md/lg`), 2 mật độ giãn dòng (`compact/airy`), **Chế độ Tập trung (Focus Mode)** và script chống nháy giao diện (Anti-FOUC) ngay trong `index.html`.
- **Tìm kiếm toàn cục 2.0 (`Ctrl+K` / `Cmd+K`):** Hỗ trợ gõ tiếng Việt không dấu (`noi mia`, `loi logic`, `8-12 dong`, `cau 5`...) xuyên suốt **6 nhóm nội dung** (20 dạng, 4 chuyên đề Tiếng Việt, 9 đề mẫu, 37 Flashcard, 20 Quiz và 5 bước Checklist), tô sáng từ khóa khớp và lưu 4 tìm kiếm gần nhất.
- **Lưu tiến độ cục bộ & sao lưu JSON:** Toàn bộ trạng thái nắm vững, nháp bài viết, kết quả tự chấm, lịch sử quiz và checklist được tự động lưu trên trình duyệt (`literature12_tphcm_progress_v1`), hỗ trợ xuất/nhập tệp `.json` để chuyển thiết bị.
- **Kiến trúc CSS 8 module thuần (100% Vanilla CSS):** Không cài Tailwind hay thư viện UI ngoài; tách gọn 4 tệp lõi (`tokens.css`, `base.css`, `layout.css`, `primitives.css`) + 4 tệp theo cụm trang (`pages/home.css`, `lessons.css`, `exams.css`, `practice.css`), chuẩn WCAG AA/AAA và tôn trọng `prefers-reduced-motion`.
- **Tối ưu hiệu năng & SEO:** Tách chunk bằng `React.lazy` + `Suspense` cho các trang nặng kết hợp `manualChunks` trong `vite.config.js` (`vendor-react`, `vendor-router`, `data-exams`, `data-lessons`, `data-topics`, `data-practice`), cập nhật động `document.title` và thẻ `<meta name="description">` / Open Graph theo từng route.

---

## 2. Kiến trúc Thư mục 4 Tầng

Dự án tách bạch triệt để **Nội dung học thuật** với **Giao diện & Logic tương tác** theo 4 tầng độc lập:

```text
NgVietKhang/Literature/
├── .github/workflows/
│   └── deploy.yml                       # CI/CD: validate:data → lint → build → deploy GitHub Pages
├── docs/                                # [TẦNG 1] TÀI LIỆU GỐC & ĐẶC TẢ
│   ├── cam-nang-goc-ngu-van-12-tphcm.md # Bản sao nguyên gốc cẩm nang Đọc hiểu Ngữ văn 12 TP.HCM
│   ├── megaplan-ngu-van-12-doc-hieu.md  # Bản kế hoạch kiến trúc nội dung 12 phase
│   └── plans/megaplan-ui-ux-v2.md       # Bản kế hoạch cải tổ giao diện Warm Editorial 2.0 (7 phase)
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
│   ├── styles/                          # [TẦNG 4] KIẾN TRÚC 8 CSS MODULE (100% VANILLA CSS)
│   │   ├── tokens.css                   # 3 chế độ giấy (cream/white/dark), thang đọc động, semantic borders
│   │   ├── base.css                     # Reset, typography, vân giấy mịn, pageReveal/panelReveal, reduced-motion
│   │   ├── layout.css                   # AppShell, Sidebar 248px, TopBar 54px, MobileBottomNav, Focus Mode, Split-Pane
│   │   ├── primitives.css               # UI Primitives, SlideOverDrawer, ReadingSettingsPopover, SearchModal 2.0
│   │   └── pages/
│   │       ├── home.css                 # Trang chủ (NextStepCard, ExamBlueprintSection, GenreMatrixTabs, Kệ 9 đề)
│   │       ├── lessons.css              # Thư viện 20 Dạng & 4 Chuyên đề Tiếng Việt (Vertical 3-Step Flow)
│   │       ├── exams.css                # Phòng Soi 9 Đề mẫu Split-Pane & Ba-rem phẳng
│   │       └── practice.css             # Phòng Luyện tập & Trung tâm Ôn cấp tốc 3 Tab (Flashcard 3D, Timer)
│   ├── hooks/
│   │   ├── useReadingPreferences.js     # Quản lý 3 màu giấy, cỡ chữ, giãn dòng, sidebar & Focus Mode
│   │   ├── useTheme.js                  # Lớp bọc tương thích ngược của useReadingPreferences
│   │   ├── useStudyProgress.js          # Store tiến độ tập trung (`literature12_tphcm_progress_v1`)
│   │   └── useExamTimer.js              # Đồng hồ đếm ngược 30p/15p xuyên trang kèm nhắc mốc chặng
│   ├── components/
│   │   ├── layout/                      # AppShell, Sidebar, TopBar, MobileBottomNav, ReadingSettingsPopover, SearchModal
│   │   ├── ui/                          # SlideOverDrawer, FormulaBox, ComparisonSplit, ReadingPaper, ScorePill, ...
│   │   ├── home/                        # NextStepCard, ExamBlueprintSection, GenreMatrixTabs
│   │   ├── lessons/                     # LessonFilterBar, LessonList, LessonDetail, VietnameseTopicView
│   │   ├── exams/                       # ExamSelector, PassagePane, RubricAnswerPane
│   │   └── practice/                    # QuickQuiz, ErrorFixer, EssayRubricGrader, FlashcardDeck, Checklist, Timer
│   ├── pages/                           # 6 trang chính (5 trang nặng lazy-load qua React.lazy)
│   ├── utils/
│   │   ├── vietnameseText.js            # Chuẩn hóa tìm kiếm không dấu & nhãn metadata tiếng Việt
│   │   └── studyRecommender.js          # Tính toán gợi ý bước học tiếp theo theo tiến độ thực tế
│   ├── App.jsx                          # HashRouter, React.lazy + Suspense, pageReveal & SEO meta động
│   └── main.jsx                         # Điểm khởi chạy React & thứ tự nạp 8 CSS module
├── index.html                           # SEO, Open Graph, JSON-LD, Anti-FOUC Reading Prefs & Google Fonts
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
