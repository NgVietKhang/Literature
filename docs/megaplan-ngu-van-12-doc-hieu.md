# MEGAPLAN — WEBSITE CHINH PHỤC FULL 5,0 ĐIỂM ĐỌC HIỂU NGỮ VĂN 12 (TP.HCM)

> **Kho lưu trữ đích:** `/home/antigravity/NgVietKhang/Literature` (`NgVietKhang/Literature`, nhánh `main`)  
> **Tài liệu nguồn:** [c_m_nang_full_5_c_hi_u_ng_v_n_12_tp_hcm_hk1_2026_2027.md](file:///home/antigravity/c_m_nang_full_5_c_hi_u_ng_v_n_12_tp_hcm_hk1_2026_2027.md)  
> **Trạng thái hiện tại:** Chỉ lập kế hoạch (chưa tạo/sửa mã nguồn trong repo).

---

## 1. Mục tiêu & Tầm nhìn Sản phẩm

Xây dựng một ứng dụng web học và luyện thi **Đọc hiểu Ngữ văn 12 — Kỳ thi chung HK1 Sở GD&ĐT TP.HCM (năm học 2026–2027)** hướng tới mục tiêu **đạt trọn 5,0/5,0 điểm** thông qua cấu trúc học bài bản, soi ba-rem chấm điểm trực quan và thực hành có phản hồi:

* **Nền tảng kỹ thuật:** `Vite + React + Vanilla CSS` (không dùng framework CSS ngoài, 100% kiểm soát thiết kế, xuất bản tĩnh gọn nhẹ lên GitHub Pages).
* **Phong cách giao diện:** **Warm Editorial — Giấy & Mực (Paper & Ink)** mang cảm giác sách học thuật hiện đại, nền giấy kem dịu mắt để đọc văn bản dài (tới 700 chữ), chữ mực than sắc nét, điểm nhấn đỏ son chấm bài & xanh ngọc bích học thuật, kèm **Dark Mode dịu mắt ban đêm**.
* **Độ phủ nội dung học thuật toàn diện:**
  * Ma trận đề Sở GD&ĐT TP.HCM (5 loại văn bản, bỏ Hài kịch; 5 câu – 5,0 điểm; chiến lược phân bổ 30 phút).
  * **20 dạng câu hỏi** (10 dạng Nhận biết, 7 dạng Thông hiểu, 3 dạng Vận dụng Câu 5) kèm công thức điền khuyết, mẹo tránh mất điểm, ví dụ ngắn riêng và bảng so sánh *"Đạt điểm tối đa vs Bị trừ điểm oan"*.
  * **4 chuyên đề Tiếng Việt trọng tâm (Phụ lục 6):** Nói mỉa, Nghịch ngữ, 4 kiểu Lỗi logic & cách sửa, 2 kiểu Lỗi câu mơ hồ & cách sửa.
  * **9 đề thi Đọc hiểu hoàn chỉnh (3 đề × 3 nhóm lớn):**
    * **Nhóm 1 — Truyện (3 đề):** Tiểu thuyết, Truyện ngắn, Truyện truyền kì.
    * **Nhóm 2 — Thơ (3 đề):** Thơ tự do hiện đại, Thơ có yếu tố tượng trưng, Thơ có yếu tố siêu thực/chiêm nghiệm.
    * **Nhóm 3 — Nghị luận xã hội (3 đề):** 3 chủ đề thời đại (Tự học & AI, Bản sắc & áp lực đồng trang lứa, Sự tử tế & giá trị bền vững) lồng ghép đủ Lỗi logic, Câu mơ hồ, Nói mỉa/Nghịch ngữ.
  * **Ngân hàng luyện tập nhanh**, **Xưởng tự viết & tự chấm ba-rem**, **Flashcard công thức**, **Đồng hồ thi thử 30 phút**, **Checklist 3 phút soát bài** và **lưu tiến độ tự động (`localStorage`)**.

---

## 2. User Review Required

> [!IMPORTANT]
> **1. Nguyên tắc tách bạch tuyệt đối giữa Giao diện và Nội dung**
> Toàn bộ dự án được chia thành **12 Phase độc lập** để triển khai từng phiên riêng biệt. Không có phase nào trộn lẫn việc viết nội dung văn học với việc thiết kế CSS/UI:
> * **Phase 0:** Hạ tầng & Hợp đồng dữ liệu (Data Schemas + Validator + Seed nhỏ).
> * **Phase 1:** Hệ thống Giao diện (Design System, CSS Tokens, App Shell, UI Primitives).
> * **Phase 2 → Phase 7 (6 Phase Nội dung thuần túy):** Chỉ biên soạn tệp dữ liệu trong `src/data/` và kiểm định tự động — không chỉnh CSS hay component.
> * **Phase 8 → Phase 10 (3 Phase Tính năng UI thuần túy):** Nối dữ liệu thật vào các trang và xây dựng tương tác học tập.
> * **Phase 11:** Kiểm thử toàn diện, tối ưu hiệu năng/SEO và cấu hình triển khai GitHub Pages.

> [!NOTE]
> **2. Nguồn ngữ liệu cho 9 đề Đọc hiểu mẫu (ngoài SGK, ≤ 700 chữ)**
> Để đảm bảo **không vi phạm bản quyền** khi công khai trên GitHub, đồng thời kiểm soát chính xác độ dài (400–680 chữ) và cài cắm đầy đủ các tín hiệu nghệ thuật theo đúng ma trận Sở TP.HCM (ngôi kể, dịch chuyển điểm nhìn, yếu tố kì ảo, thơ tượng trưng/siêu thực, nói mỉa, nghịch ngữ, lỗi logic, câu mơ hồ), 9 ngữ liệu trong Phase 5–7 sẽ được **biên soạn mới theo chuẩn văn phong văn học & nghị luận thi cử** (hoặc trích đoạn cổ điển thuộc phạm vi công cộng ngoài SGK kèm chú thích nguồn rõ ràng). Nếu bạn muốn đưa vào một tác phẩm/đoạn trích cụ thể nào mà bạn đang có sẵn, hãy báo để mình ghi nhận vào Phase 5–7.

> [!TIP]
> **3. Triển khai & sử dụng**
> Cấu hình mặc định hỗ trợ chạy cục bộ (`npm run dev`) và tự động build bản tĩnh deploy lên **GitHub Pages** qua GitHub Actions khi push lên nhánh `main` (sử dụng `HashRouter` hoặc `base: './'` để không bao giờ lỗi 404 khi F5 trên GitHub Pages).

---

## 3. Kiến trúc Tổng thể & Biểu đồ Phụ thuộc Phase

```mermaid
flowchart TD
    P0["Phase 0: Ha tang Vite + React + Data Schemas"]
    P1["Phase 1: Giao dien Design System Paper & Ink + App Shell"]

    subgraph CONTENT ["KHOI NOI DUNG HOC THUAN TUY (src/data/)"]
        direction TB
        P2["Phase 2: Ma tran + 10 Dang Nhan biet"]
        P3["Phase 3: 7 Dang Thong hieu + 3 Dang Van dung"]
        P4["Phase 4: 4 Chuyen de Tieng Viet + Checklist + Ngan hang bai tap"]
        P5["Phase 5: 3 De mau Nhom TRUYEN"]
        P6["Phase 6: 3 De mau Nhom THO"]
        P7["Phase 7: 3 De mau Nhom NGHI LUAN XA HOI"]
    end

    subgraph FEATURES ["KHOI GIAO DIEN TINH NANG TUONG TAC (src/pages/)"]
        direction TB
        P8["Phase 8: UI Trang Tong quan + Thu vien 20 Dang + 4 Chuyen de TV"]
        P9["Phase 9: UI Phong Soi 9 De mau Split-Pane + Dong bo Highlight"]
        P10["Phase 10: UI Luyen tap Tu cham Ba-rem + On cap toc + localStorage"]
    end

    P11["Phase 11: Kiem thu toan dien, SEO, Toi uu & GitHub Pages"]

    P0 --> P1
    P0 --> P2
    P0 --> P3
    P0 --> P4
    P0 --> P5
    P0 --> P6
    P0 --> P7

    P1 --> P8
    P2 --> P8
    P3 --> P8
    P4 --> P8

    P1 --> P9
    P5 --> P9
    P6 --> P9
    P7 --> P9

    P1 --> P10
    P4 --> P10
    P8 --> P10
    P9 --> P10

    P8 --> P11
    P9 --> P11
    P10 --> P11
```

### Kiến trúc Thư mục Repo (`NgVietKhang/Literature`)

Tách bạch triệt để 4 tầng: **Tài liệu gốc (`docs/`)**, **Hợp đồng & Kiểm định (`src/schemas/`, `scripts/`)**, **Dữ liệu Nội dung học (`src/data/`)**, và **Giao diện & Tương tác (`src/styles/`, `src/components/`, `src/pages/`, `src/hooks/`)**.

```text
/home/antigravity/NgVietKhang/Literature/
├── .github/workflows/
│   └── deploy.yml                   # [Phase 11] Auto-deploy GitHub Pages
├── docs/
│   └── cam-nang-goc-ngu-van-12-tphcm.md  # [Phase 0] Bản sao nguyên gốc cẩm nang
├── scripts/
│   └── validate-data.mjs            # [Phase 0] Kiểm định schema, điểm số, wordCount, anchorId
├── public/
│   └── favicon.svg                  # [Phase 1] Biểu tượng ngòi bút / dấu ấn mực đỏ
├── src/
│   ├── schemas/
│   │   └── contentSchemas.js        # [Phase 0] Định nghĩa cấu trúc & hàm kiểm tra dữ liệu
│   ├── data/                        # === TẦNG NỘI DUNG THUẦN TÚY (PHASE 2 → 7) ===
│   │   ├── index.js                 # Bộ tổng hợp & export dữ liệu chính
│   │   ├── fixtures/
│   │   │   └── seedData.js          # [Phase 0] Dữ liệu khung tối thiểu phục vụ build UI Phase 1
│   │   ├── overview.js              # [Phase 2] Ma trận, nguyên tắc chấm, phân bổ 30 phút
│   │   ├── lessonsNhanBiet.js       # [Phase 2] Dạng 1 → Dạng 10
│   │   ├── lessonsThongHieu.js      # [Phase 3] Dạng 11 → Dạng 17
│   │   ├── lessonsVanDung.js        # [Phase 3] Dạng 18 → Dạng 20 (Câu 5)
│   │   ├── vietnameseTopics.js      # [Phase 4] 4 Chuyên đề Tiếng Việt Phụ lục 6
│   │   ├── checklist.js             # [Phase 4] Checklist 3 phút soát bài
│   │   ├── flashcards.js            # [Phase 2–4] Bộ thẻ lật ôn cấp tốc
│   │   ├── practiceBank.js          # [Phase 4] Bài tập trắc nghiệm nhanh, sửa lỗi & xưởng Câu 5
│   │   ├── examsTruyen.js           # [Phase 5] 3 Đề Truyện (Tiểu thuyết, Truyện ngắn, Truyền kì)
│   │   ├── examsTho.js              # [Phase 6] 3 Đề Thơ (Hiện đại, Tượng trưng, Siêu thực)
│   │   └── examsNLXH.js             # [Phase 7] 3 Đề Nghị luận xã hội
│   ├── styles/                      # === TẦNG GIAO DIỆN VANILLA CSS (PHASE 1) ===
│   │   ├── tokens.css               # Biến HSL Light/Dark Mode, typography, spacing, shadows
│   │   ├── base.css                 # Reset, nhịp chữ học thuật, vân giấy mịn, accessibility
│   │   ├── layout.css               # App Shell, Sidebar, Reading Column, Split-Pane, Responsive
│   │   └── components.css           # Style cho toàn bộ UI Primitives
│   ├── hooks/                       # === LOGIC TRẠNG THÁI ===
│   │   ├── useTheme.js              # [Phase 1] Chuyển & lưu Light/Dark Mode
│   │   ├── useStudyProgress.js      # [Phase 10] Lưu tiến độ, tự chấm, nháp Câu 5 vào localStorage
│   │   └── useExamTimer.js          # [Phase 10] Đồng hồ thi thử 30 phút kèm cảnh báo mốc thời gian
│   ├── components/
│   │   ├── layout/                  # [Phase 1] AppShell, Sidebar, TopBar, SearchModal
│   │   ├── ui/                      # [Phase 1] ReadingPaper, FormulaBox, ScorePill, ComparisonSplit...
│   │   ├── lessons/                 # [Phase 8] LessonFilterBar, LessonCard, LessonDetail, TopicTabs
│   │   ├── exams/                   # [Phase 9] ExamSelector, PassagePane, RubricAnswerPane
│   │   └── practice/                # [Phase 10] QuickQuiz, ErrorFixer, EssayRubricGrader, FlashcardDeck, ExamTimerWidget, ChecklistWidget
│   ├── pages/
│   │   ├── HomePage.jsx             # [Phase 8] Tổng quan Ma trận & Chiến thuật 5,0đ
│   │   ├── LessonsPage.jsx          # [Phase 8] Thư viện 20 Dạng câu hỏi
│   │   ├── VietnamesePage.jsx       # [Phase 8] 4 Chuyên đề Tiếng Việt
│   │   ├── ExamsPage.jsx            # [Phase 9] Phòng Soi 9 Đề mẫu tương tác
│   │   ├── PracticePage.jsx         # [Phase 10] Phòng Luyện tập & Tự chấm ba-rem
│   │   └── CramPage.jsx             # [Phase 10] Ôn cấp tốc: Flashcard + Đồng hồ + Checklist 3 phút
│   ├── App.jsx                      # [Phase 1, cập nhật ở Phase 8–10] Định tuyến & bố cục chính
│   └── main.jsx                     # [Phase 0–1] Entry point
├── index.html                       # [Phase 0–1] Google Fonts (Lora, Be Vietnam Pro, JetBrains Mono) + SEO
├── package.json
└── vite.config.js
```

---

## 4. Lộ trình Chi tiết 12 Phase (Tách biệt Giao diện & Nội dung)

### Bảng Tóm tắt Nhanh

| Phase | Phân loại | Trọng tâm chính | Đầu ra cốt lõi |
| :--- | :--- | :--- | :--- |
| **Phase 0** | `HẠ TẦNG` | Khởi tạo Vite + React & Data Contracts | Repo chuẩn, `contentSchemas.js`, `validate-data.mjs`, `seedData.js`, `docs/` |
| **Phase 1** | `GIAO DIỆN` | Design System "Paper & Ink" & App Shell | `tokens.css`, Light/Dark Mode, Sidebar/TopBar, UI Primitives (chạy với seed) |
| **Phase 2** | `NỘI DUNG 1` | Ma trận & 10 Dạng Nhận biết (1,0đ) | `overview.js`, `lessonsNhanBiet.js` (D1–D10), Flashcards Nhận biết |
| **Phase 3** | `NỘI DUNG 2` | 7 Dạng Thông hiểu (2,0đ) & 3 Dạng Vận dụng (2,0đ) | `lessonsThongHieu.js` (D11–D17), `lessonsVanDung.js` (D18–D20), Flashcards |
| **Phase 4** | `NỘI DUNG 3` | 4 Chuyên đề Tiếng Việt, Checklist & Bài tập | `vietnameseTopics.js`, `checklist.js`, `practiceBank.js` (30–40 câu + 6 đề Câu 5) |
| **Phase 5** | `NỘI DUNG 4` | 3 Đề mẫu hoàn chỉnh — Nhóm TRUYỆN | `examsTruyen.js` (Tiểu thuyết, Truyện ngắn, Truyện truyền kì) |
| **Phase 6** | `NỘI DUNG 5` | 3 Đề mẫu hoàn chỉnh — Nhóm THƠ | `examsTho.js` (Thơ tự do hiện đại, Thơ tượng trưng, Thơ siêu thực) |
| **Phase 7** | `NỘI DUNG 6` | 3 Đề mẫu hoàn chỉnh — Nhóm NGHỊ LUẬN XÃ HỘI | `examsNLXH.js` (3 đề NLXH lồng ghép Lỗi logic, Câu mơ hồ, Nói mỉa/Nghịch ngữ) |
| **Phase 8** | `TÍNH NĂNG UI 1` | UI Trang Tổng quan, Thư viện 20 Dạng & Tiếng Việt | `HomePage`, `LessonsPage`, `VietnamesePage`, tìm kiếm & lọc tức thời |
| **Phase 9** | `TÍNH NĂNG UI 2` | UI Phòng "Soi đề mẫu" Split-Pane tương tác | `ExamsPage` với đồng bộ highlight Ngữ liệu ↔ Lớp ý ăn điểm (0,25đ/0,5đ) |
| **Phase 10** | `TÍNH NĂNG UI 3` | UI Luyện tập Tự chấm, Ôn cấp tốc & Lưu tiến độ | `PracticePage`, `CramPage`, Flashcard 3D, Đồng hồ 30p, `localStorage` |
| **Phase 11** | `KIỂM THỬ & DEPLOY` | QA toàn diện, SEO, Responsive & GitHub Pages | Pass 100% kiểm thử tự động & trình duyệt, `.github/workflows/deploy.yml` |

---

### PHASE 0 — `[HẠ TẦNG & HỢP ĐỒNG DỮ LIỆU]` Khởi tạo Repo, Kiến trúc & Data Schema

**Phạm vi:** Thiết lập khung dự án Vite + React trong `/home/antigravity/NgVietKhang/Literature`, sao lưu tài liệu nguồn, định nghĩa schema dữ liệu chuẩn và bộ kiểm định tự động.  
**Không làm ở phase này:** Không thiết kế giao diện chi tiết, không biên soạn nội dung 20 dạng hay 9 đề mẫu.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `package.json`, `vite.config.js`, `index.html`, `eslint.config.js`, `.gitignore`
* `[NEW]` `docs/cam-nang-goc-ngu-van-12-tphcm.md` (sao chép nguyên bản tài liệu đầu vào để lưu trọn bộ trong repo)
* `[NEW]` `src/schemas/contentSchemas.js` (định nghĩa chuẩn đối tượng cho Lesson, VietnameseTopic, ExamPaper, PracticeQuestion, Flashcard, Checklist)
* `[NEW]` `scripts/validate-data.mjs` (script chạy qua `npm run validate:data`)
* `[NEW]` `src/data/fixtures/seedData.js` (1 mẫu giả lập cho mỗi loại để Phase 1 phát triển UI ngay)
* `[NEW]` `src/data/index.js` (tầng xuất dữ liệu trung tâm, giai đoạn đầu trỏ vào `seedData`, sau đó chuyển dần sang dữ liệu thật)

#### Hợp đồng dữ liệu cốt lõi (`src/schemas/contentSchemas.js`)
Mọi phase Nội dung (Phase 2–7) bắt buộc tuân thủ chặt chẽ cấu trúc sau để các phase UI (Phase 8–10) hiển thị hoàn hảo mà không cần sửa cấu trúc:

```javascript
/**
 * @typedef {Object} LessonItem
 * @property {string} id                  // VD: "dang-11"
 * @property {number} number              // 1..20
 * @property {"nhan-biet"|"thong-hieu"|"van-dung"} level
 * @property {"truyen"|"tho"|"nlxh"|"chung"} genre
 * @property {string} title               // Tên dạng câu hỏi
 * @property {string} targetScore         // VD: "1,0 điểm"
 * @property {string} timeBudget          // VD: "5–6 phút"
 * @property {string[]} recognitionCues   // Dấu hiệu nhận diện nhanh trong đề
 * @property {Array<{label: string, points?: string, template: string, tips?: string}>} formulaSteps
 * @property {Array<{name: string, effect: string}>} [subCases] // Phân nhóm con (VD: 5 nhóm BPTT, 6 TTLL...)
 * @property {string[]} pitfalls          // Lỗi thường gặp gây mất điểm
 * @property {{
 *   context: string,                     // Đoạn trích ví dụ ngắn
 *   question: string,
 *   fullScoreAnswer: string[],           // Từng gạch đầu dòng đạt điểm tối đa
 *   weakAnswer: string,                  // Bài làm hay bị trừ điểm
 *   weakDiagnosis: string                // Chẩn đoán vì sao mất điểm
 * }} workedExample
 * @property {string[]} relatedExamIds    // Liên kết ngược tới các đề mẫu có dạng này
 */

/**
 * @typedef {Object} ExamPaper
 * @property {string} id                  // VD: "de-truyen-01"
 * @property {"truyen"|"tho"|"nlxh"} group
 * @property {string} subGenre            // "Tiểu thuyết" | "Truyện ngắn" | "Truyện truyền kì" | ...
 * @property {string} title
 * @property {string} sourceNote          // Ghi chú nguồn / thể loại
 * @property {number} wordCount           // Bắt buộc <= 700 theo ma trận Sở TP.HCM
 * @property {Array<{id: string, label?: string, text: string, highlights?: Array<{anchorId: string, phrase: string}>}>} passage
 * @property {Array<{
 *   number: 1|2|3|4|5,
 *   level: "nhan-biet"|"thong-hieu"|"van-dung",
 *   points: number,                      // 0.5 | 0.5 | 1.0 | 1.0 | 2.0 (tổng = 5.0)
 *   hasVietnameseTopic?: string,         // VD: "noi-mia" | "nghich-ngu" | "loi-logic" | "cau-mo-ho"
 *   linkedLessonIds: string[],           // VD: ["dang-11"]
 *   prompt: string,
 *   formulaHint: string,                 // Gợi ý công thức trước khi mở đáp án
 *   rubricSegments: Array<{
 *     id: string,
 *     layerLabel: string,                // VD: "Lớp 1 — Chỉ ra BPTT"
 *     points: number,                    // VD: 0.25 | 0.5 | 0.75
 *     answerText: string,
 *     keywords: string[],                // Từ khóa giám khảo quét chấm điểm
 *     passageAnchorIds: string[],        // Neo liên kết ngược tới đoạn ngữ liệu gốc
 *     examinerNote: string               // Giải thích vì sao ý này ăn điểm
 *   }>,
 *   commonMistakes: string[]
 * }>} questions
 */
```

#### Tiêu chí hoàn thành Phase 0
* `npm install`, `npm run build` và `npm run validate:data` chạy thành công không lỗi.
* `validate-data.mjs` kiểm tra tự động: tổng điểm mỗi đề đúng `5.0`, `wordCount <= 700`, tổng điểm các `rubricSegments` bằng đúng `question.points`, không có `passageAnchorIds` hay `linkedLessonIds` bị đứt liên kết.

---

### PHASE 1 — `[GIAO DIỆN — DESIGN SYSTEM]` Hệ thống Thiết kế "Paper & Ink" & App Shell

**Phạm vi:** Xây dựng toàn bộ ngôn ngữ thị giác bằng **Vanilla CSS**, Dark/Light Mode, Typography tiếng Việt, khung điều hướng responsive và bộ component nguyên tử (`src/components/ui/`).  
**Không làm ở phase này:** Không viết nội dung văn học; không code logic luyện tập hay soi đề chuyên sâu (các trang chỉ gắn khung placeholder kết nối `seedData` để duyệt thẩm mỹ).

#### Đặc tả Thẩm mỹ "Warm Editorial — Giấy & Mực"
* **Typography (Google Fonts đầy đủ tiếng Việt):**
  * Display & Ngữ liệu văn học: `'Lora', Georgia, serif` (giàu cảm xúc văn chương, rõ dấu tiếng Việt, hỗ trợ chữ nghiêng mềm cho thơ và trích dẫn).
  * Giao diện, Công thức & Ba-rem: `'Be Vietnam Pro', system-ui, sans-serif` (thiết kế tối ưu thanh dấu tiếng Việt, cực sạch ở cỡ chữ nhỏ 13–15px).
  * Mã điểm số, đồng hồ & phím tắt: `'JetBrains Mono', monospace`.
* **Bảng màu HSL chuẩn (không dùng tím trên nền tối, không dùng viền phát sáng neon):**

```css
/* src/styles/tokens.css */
:root {
  /* Light Mode — Giấy kem đọc sách dịu mắt */
  --bg-canvas: hsl(40, 38%, 96%);        /* #FAF6EE */
  --bg-surface: hsl(42, 60%, 99%);       /* #FFFDF8 */
  --bg-subtle: hsl(38, 28%, 91%);        /* #EFE9DD */
  --ink-primary: hsl(30, 12%, 13%);      /* #25211D */
  --ink-secondary: hsl(30, 8%, 36%);     /* #635D56 */
  --ink-muted: hsl(30, 7%, 52%);         /* #8D857C */
  --border-hairline: hsla(30, 16%, 20%, 0.12);
  --border-strong: hsla(30, 16%, 20%, 0.24);

  /* Accent Học thuật & Chấm bài */
  --accent-vermilion: hsl(6, 62%, 44%);      /* Đỏ son mực chấm bài */
  --accent-vermilion-soft: hsla(6, 62%, 44%, 0.10);
  --accent-jade: hsl(176, 48%, 25%);         /* Xanh ngọc bích học thuật */
  --accent-jade-soft: hsla(176, 48%, 25%, 0.10);
  --accent-ochre: hsl(36, 76%, 38%);         /* Vàng đất phân cấp Vận dụng */
  --highlight-marker: hsla(46, 92%, 68%, 0.45); /* Bút nhớ vàng highlight từ khóa */
  --highlight-anchor: hsla(176, 56%, 50%, 0.22);/* Tô sáng câu dẫn chứng ngữ liệu */
}

[data-theme="dark"] {
  /* Dark Mode — Giấy than ấm đọc đêm (tuyệt đối không dùng sắc tím) */
  --bg-canvas: hsl(30, 10%, 10%);        /* #1C1A17 */
  --bg-surface: hsl(30, 9%, 14%);        /* #262320 */
  --bg-subtle: hsl(30, 8%, 18%);         /* #312E2A */
  --ink-primary: hsl(38, 24%, 90%);      /* #ECE6DB */
  --ink-secondary: hsl(35, 12%, 70%);    /* #BBB4A9 */
  --ink-muted: hsl(35, 8%, 54%);         /* #928B81 */
  --border-hairline: hsla(38, 24%, 90%, 0.10);
  --border-strong: hsla(38, 24%, 90%, 0.22);

  --accent-vermilion: hsl(8, 66%, 62%);
  --accent-vermilion-soft: hsla(8, 66%, 62%, 0.14);
  --accent-jade: hsl(174, 38%, 54%);
  --accent-jade-soft: hsla(174, 38%, 54%, 0.15);
  --accent-ochre: hsl(38, 72%, 58%);
  --highlight-marker: hsla(44, 80%, 52%, 0.28);
  --highlight-anchor: hsla(174, 48%, 50%, 0.24);
}
```

#### Các tệp tạo mới / cập nhật
* `[MODIFY]` `index.html` (nhúng Google Fonts, metadata SEO, script chống nhấp nháy theme trước khi hydrate)
* `[NEW]` `public/favicon.svg`
* `[NEW]` `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css`, `src/styles/components.css`
* `[NEW]` `src/hooks/useTheme.js`
* `[NEW]` `src/components/layout/AppShell.jsx`, `Sidebar.jsx`, `TopBar.jsx`, `SearchModal.jsx`
* `[NEW]` `src/components/ui/ReadingPaper.jsx`, `FormulaBox.jsx`, `ScorePill.jsx`, `ComparisonSplit.jsx`, `CollapsibleSection.jsx`, `ProgressRing.jsx`
* `[MODIFY]` `src/App.jsx`, `src/main.jsx` (thiết lập `HashRouter` + 6 route chuẩn + chế độ xem showcase Design System từ `seedData`)

#### Tiêu chí hoàn thành Phase 1
* Chuyển đổi mượt Light/Dark Mode, nhớ trạng thái sau khi tải lại trang.
* Sidebar thu gọn mượt trên Mobile/Tablet, thanh tìm kiếm nhanh mở được bằng phím `Ctrl+K` hoặc nút bấm.
* Kiểm tra trực quan bằng trình duyệt: không tràn ngang trên 375px và 1440px, tỉ lệ tương phản đạt WCAG AA, đúng tinh thần sách giấy tinh tế (không dùng pattern bị cấm).

---

### PHASE 2 — `[NỘI DUNG 1]` Ma trận Sở TP.HCM & 10 Dạng Mức Nhận biết (1,0 điểm)

**Phạm vi:** Biên soạn thuần dữ liệu cho Trang Tổng quan và toàn bộ **Phần 1 (Dạng 1 → Dạng 10)** cùng bộ thẻ Flashcard tương ứng.  
**Không làm ở phase này:** Không sửa CSS hay component giao diện.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/data/overview.js`
  * Ma trận 5 thể loại ngữ liệu (Tiểu thuyết, Truyện ngắn, Truyện truyền kì, Thơ hiện đại/tượng trưng/siêu thực, Nghị luận xã hội) + ghi chú nổi bật *"Không thi Hài kịch ở phần Đọc hiểu"*.
  * Cấu trúc 5 câu hỏi (Nhận biết 1,0đ – Thông hiểu 2,0đ – Vận dụng 2,0đ) và thanh thời gian vàng 30 phút (Nhận biết 5–7p, Thông hiểu 10–12p, Vận dụng 12–15p, Soát bài 3p).
  * 4 Nguyên tắc vàng ăn điểm tuyệt đối của Sở (chấm theo ý & từ khóa, gạch đầu dòng rõ, trích dẫn ngắn `"..."`, viết trọn câu sửa lỗi).
* `[NEW]` `src/data/lessonsNhanBiet.js` — Đầy đủ **10 dạng câu hỏi Nhận biết**:
  * *Nhóm Truyện:* **Dạng 1** (Ngôi kể & người kể chuyện: thứ nhất hạn tri vs thứ ba toàn tri/bán toàn tri), **Dạng 2** (Điểm nhìn trần thuật: người kể vs nhân vật, bên ngoài vs bên trong, dịch chuyển điểm nhìn), **Dạng 3** (Bối cảnh không gian–thời gian, nhân vật chính, sự kiện chính), **Dạng 4** (Chi tiết tiêu biểu / yếu tố kì ảo — bắt buộc trích đầy đủ nguyên văn).
  * *Nhóm Thơ:* **Dạng 5** (Thể thơ — bảng mẹo đếm 4–6 dòng cho 7 thể thơ phổ biến), **Dạng 6** (Phân biệt rạch ròi Nhân vật trữ tình vs Đối tượng trữ tình), **Dạng 7** (Từ ngữ, hình ảnh, biểu tượng hoặc BPTT).
  * *Nhóm NLXH:* **Dạng 8** (Luận đề — mẹo đọc nhan đề, câu đầu, câu kết, gọi tên bằng cụm danh từ khái quát), **Dạng 9** (Phân biệt Luận điểm – Lí lẽ – Bằng chứng), **Dạng 10** (6 Thao tác lập luận & 6 Phương thức biểu đạt + bẫy từ khóa *"chính/chủ yếu"* chỉ ghi 1 đáp án).
  * *Mỗi dạng* đều có: công thức điền khuyết, ví dụ trích dẫn cụ thể, đáp án chuẩn `0,5/0,5đ`, bài làm lỗi hay gặp & lời phân tích vì sao bị trừ điểm.
* `[NEW]` `src/data/flashcards.js` (khởi tạo mảng flashcard cho 10 dạng Nhận biết).

#### Tiêu chí hoàn thành Phase 2
* `npm run validate:data` pass 100%, xác nhận đủ 10/10 dạng Nhận biết có ví dụ minh họa và đối chiếu tốt/xấu.

---

### PHASE 3 — `[NỘI DUNG 2]` 7 Dạng Mức Thông hiểu (2,0 điểm) & 3 Dạng Mức Vận dụng Câu 5 (2,0 điểm)

**Phạm vi:** Biên soạn thuần dữ liệu cho **Phần 2 (Dạng 11 → Dạng 17)** và **Phần 4 (Dạng 18 → Dạng 20)** cùng kho mẫu câu nối học thuật và Flashcard tương ứng.  
**Không làm ở phase này:** Không sửa CSS hay component giao diện.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/data/lessonsThongHieu.js` — Đầy đủ **7 dạng câu hỏi Thông hiểu (1,0đ/câu)**:
  * **Dạng 11 (Siêu trọng tâm):** Phân tích tác dụng BPTT theo công thức **3 lớp ý bất bại** (`Chỉ ra 0,25đ` + `Tác dụng nghệ thuật 0,25đ` chi tiết đủ 5 nhóm BPTT + `Tác dụng nội dung 0,5đ`).
  * **Dạng 12:** Vai trò/ý nghĩa chi tiết tiêu biểu hoặc yếu tố kì ảo (3 lớp ý: nghệ thuật tự sự – nhân vật & hiện thực – tư tưởng tác giả).
  * **Dạng 13:** Tác dụng ngôi kể / điểm nhìn / sự dịch chuyển điểm nhìn (tách rõ 3 trường hợp).
  * **Dạng 14:** Giải thích ý nghĩa câu văn / dòng thơ / hình ảnh biểu tượng / nhan đề (3 bước: Nghĩa đen → Nghĩa bóng/tương giao tượng trưng-siêu thực → Khái quát giá trị).
  * **Dạng 15:** Nhận xét tính cách, tâm trạng nhân vật / thái độ, tình cảm tác giả (3 bước: 2–3 tính từ chuẩn → Chứng minh ngắn bắt buộc `"..."` → Ý nghĩa).
  * **Dạng 16:** Mối quan hệ luận điểm – lí lẽ – bằng chứng (NLXH).
  * **Dạng 17:** Chủ đề, tư tưởng, thông điệp chính & Nhận xét cấu tứ thơ (tách rõ 2 khung công thức).
* `[NEW]` `src/data/lessonsVanDung.js` — Đầy đủ **3 dạng câu hỏi Vận dụng Câu 5 (2,0đ/câu)**:
  * **Dạng 18:** Bày tỏ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần) theo **khung 4 bước** (`0,25đ + 0,75đ + 0,5đ phản đề nhẹ + 0,5đ liên hệ thực tế`), nhấn mạnh mẹo chọn *"đồng tình một phần"* cho nhận định tuyệt đối.
  * **Dạng 19:** Rút ra thông điệp/bài học ý nghĩa nhất theo **khung 4 bước** (`0,25đ chọn duy nhất 1 thông điệp + 1,0đ lí giải 2 chiều thuận–nghịch + 0,25đ gắn bối cảnh người trẻ thời AI/MXH + 0,5đ 2 hành động cụ thể`).
  * **Dạng 20:** Nhận xét tác động của văn bản đến bản thân / So sánh ngắn với trải nghiệm hoặc tác phẩm khác theo **khung 3 bước** (`0,75đ điểm tương đồng + 0,5đ nét riêng + 0,75đ đánh giá tác động nhận thức/cảm xúc/hành động`).
  * Mỗi dạng Câu 5 đính kèm **1 bài mẫu đạt trọn 2,0/2,0đ dài chuẩn 10–12 dòng** (có phân tích từng câu tương ứng mức điểm) so sánh với **1 bài viết sơ sài 3–4 dòng chỉ đạt 0,75đ**.
* `[MODIFY]` `src/data/flashcards.js` (bổ sung thẻ lật cho Dạng 11–20 + bộ câu mở đầu chuyển ý cho Câu 5).

#### Tiêu chí hoàn thành Phase 3
* `npm run validate:data` pass 100%, xác nhận đủ trọn vẹn **20/20 dạng câu hỏi** trong cẩm nang gốc.

---

### PHASE 4 — `[NỘI DUNG 3]` 4 Chuyên đề Tiếng Việt (Phụ lục 6), Checklist 3 phút & Ngân hàng Luyện tập Nhanh

**Phạm vi:** Biên soạn thuần dữ liệu cho **Phần 3 (4 chuyên đề Tiếng Việt)**, **Checklist 3 phút soát bài** và toàn bộ **Ngân hàng bài tập thực hành nhanh + Xưởng viết Câu 5**.  
**Không làm ở phase này:** Không sửa CSS hay component giao diện.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/data/vietnameseTopics.js`:
  1. **Nói mỉa:** Bản chất, dấu hiệu nhận biết (từ khen trong ngoặc kép, ngữ cảnh lố bịch), công thức Chỉ ra + 3 tác dụng, 3 ví dụ văn học/đời sống kèm giải chi tiết.
  2. **Nghịch ngữ:** Bản chất kết hợp yếu tố đối lập `[A]`–`[B]`, 5 ví dụ kinh điển (*Hạnh phúc của một tang gia*, *tiếng im lặng gào thét*, *chết đứng*...) + 3 ví dụ phân tích trọn vẹn công thức.
  3. **Lỗi logic và cách sửa:** Toàn bộ 4 kiểu lỗi (bao hàm/bị bao hàm, liệt kê lệch phạm trù, mâu thuẫn ngữ nghĩa, sai quan hệ từ), mỗi kiểu có 2–3 ví dụ câu sai → chẩn đoán → **câu sửa viết lại trọn vẹn**.
  4. **Lỗi câu mơ hồ và cách sửa:** Đủ 2 kiểu (mơ hồ cấu trúc ngữ pháp & mơ hồ từ đa nghĩa/đồng âm), công thức 3 bước bóc tách rõ *Cách hiểu 1* vs *Cách hiểu 2* → viết lại trọn câu 1 nghĩa duy nhất.
* `[NEW]` `src/data/checklist.js`: 5 hạng mục Checklist 3 phút soát bài kèm *"Rủi ro mất điểm nếu quên"* và *"Cách kiểm tra nhanh trong 30 giây"*.
* `[NEW]` `src/data/practiceBank.js`:
  * **18 câu Trắc nghiệm phản xạ Nhận biết:** Xác định nhanh ngôi kể, điểm nhìn, thể thơ, PTBĐ chính, thao tác lập luận, phân biệt nhân vật/đối tượng trữ tình.
  * **16 bài tập Tiếng Việt chuyên sâu:** Phân biệt Nói mỉa vs Nghịch ngữ; bắt bệnh 4 kiểu Lỗi logic & 2 kiểu Câu mơ hồ; thực hành tự gõ câu sửa hoàn chỉnh đối chiếu đáp án chuẩn.
  * **6 đề luyện viết Câu 5 độc lập (mỗi dạng D18, D19, D20 có 2 đề):** Kèm khung tự chấm ba-rem chi tiết từng bước cộng đủ `2,0đ` và bài viết tham khảo 10–12 dòng.
* `[MODIFY]` `src/data/flashcards.js` (bổ sung thẻ lật cho 4 chuyên đề Tiếng Việt).

#### Tiêu chí hoàn thành Phase 4
* `npm run validate:data` pass 100%, kiểm tra đủ 4 chuyên đề, 5 mục checklist, 34+ bài tập nhanh và 6 bài tập xưởng viết Câu 5.

---

### PHASE 5 — `[NỘI DUNG 4]` Bộ 3 Đề Đọc hiểu Mẫu — Nhóm 1: TRUYỆN

**Phạm vi:** Biên soạn 3 đề thi Đọc hiểu hoàn chỉnh (ngữ liệu ≤ 700 chữ + 5 câu 5,0đ + đáp án phân lớp ba-rem + neo dẫn chứng `anchorId`) phủ trọn 3 tiểu thể loại truyện trong ma trận Sở TP.HCM.  
**Không làm ở phase này:** Không sửa CSS hay component giao diện.

#### Tệp tạo mới
* `[NEW]` `src/data/examsTruyen.js` — Gồm **3 đề hoàn chỉnh**:

| Mã đề | Tiểu thể loại | Phủ dạng câu hỏi & Chuyên đề Tiếng Việt |
| :--- | :--- | :--- |
| `de-truyen-01` | **Tiểu thuyết** (hiện đại / trào phúng – tâm lí) | **Câu 1 (0,5đ):** D1 Ngôi kể & người kể chuyện • **Câu 2 (0,5đ):** D2 Điểm nhìn & sự dịch chuyển • **Câu 3 (1,0đ):** Chuyên đề **Nói mỉa** (hoặc D13 Tác dụng dịch chuyển điểm nhìn) • **Câu 4 (1,0đ):** D15 Nhận xét tâm trạng/thái độ châm biếm • **Câu 5 (2,0đ):** D18 Bày tỏ quan điểm (mẫu *Đồng tình một phần*) |
| `de-truyen-02` | **Truyện ngắn** (tâm lí đời sống) | **Câu 1 (0,5đ):** D3 Bối cảnh không gian–thời gian & nhân vật chính • **Câu 2 (0,5đ):** D4 Chi tiết tiêu biểu (trích nguyên văn) • **Câu 3 (1,0đ):** D11 Phân tích tác dụng BPTT 3 lớp ý • **Câu 4 (1,0đ):** D12 Vai trò/ý nghĩa chi tiết tiêu biểu 3 lớp ý • **Câu 5 (2,0đ):** D19 Rút ra 1 thông điệp ý nghĩa nhất (4 bước) |
| `de-truyen-03` | **Truyện truyền kì** (có yếu tố kì ảo) | **Câu 1 (0,5đ):** D1 Ngôi kể & D3 Không gian/thời gian • **Câu 2 (0,5đ):** D4 Chỉ ra đầy đủ các chi tiết kì ảo • **Câu 3 (1,0đ):** D12 Phân tích vai trò 3 lớp ý của yếu tố kì ảo • **Câu 4 (1,0đ):** D14 Giải thích ý nghĩa chi tiết/nhan đề & tư tưởng nhân văn • **Câu 5 (2,0đ):** D20 Tác động văn bản / So sánh với trải nghiệm hoặc tác phẩm khác (3 bước) |

#### Yêu cầu chất lượng nội dung cho mỗi đề
* Văn phong tiếng Việt giàu chất văn học, có xung đột, chi tiết đắt giá và độ sâu tâm lí; đếm chính xác `wordCount` (450–680 chữ).
* Mỗi `rubricSegment` có đủ: nhãn lớp ý, mức điểm (`0,25đ`/`0,5đ`/`0,75đ`), lời giải đạt chuẩn thi, mảng `keywords` ăn điểm, mảng `passageAnchorIds` trỏ chuẩn xác tới câu/từ ngữ trong ngữ liệu gốc, và lời khuyên của giám khảo.

#### Tiêu chí hoàn thành Phase 5
* `npm run validate:data` xác nhận cả 3 đề truyện đạt `wordCount <= 700`, tổng điểm mỗi đề = `5.0`, mọi `anchorId` khớp 100% chuỗi gốc trong ngữ liệu.

---

### PHASE 6 — `[NỘI DUNG 5]` Bộ 3 Đề Đọc hiểu Mẫu — Nhóm 2: THƠ

**Phạm vi:** Biên soạn 3 đề thi Đọc hiểu Thơ hoàn chỉnh phủ trọn các sắc thái thơ hiện đại, thơ tượng trưng và thơ có yếu tố siêu thực.  
**Không làm ở phase này:** Không sửa CSS hay component giao diện.

#### Tệp tạo mới
* `[NEW]` `src/data/examsTho.js` — Gồm **3 đề hoàn chỉnh**:

| Mã đề | Tiểu thể loại | Phủ dạng câu hỏi & Chuyên đề Tiếng Việt |
| :--- | :--- | :--- |
| `de-tho-01` | **Thơ tự do hiện đại** (chủ đề quê hương / ký ức gia đình) | **Câu 1 (0,5đ):** D5 Xác định thể thơ tự do • **Câu 2 (0,5đ):** D6 Phân biệt nhân vật trữ tình & đối tượng trữ tình • **Câu 3 (1,0đ):** D11 Phân tích tác dụng BPTT 3 lớp ý (điệp cấu trúc / ẩn dụ) • **Câu 4 (1,0đ):** D17 Nhận xét cấu tứ & mạch cảm xúc bài thơ • **Câu 5 (2,0đ):** D19 Rút thông điệp ý nghĩa nhất (4 bước) |
| `de-tho-02` | **Thơ có yếu tố tượng trưng** (thơ 7 chữ / 8 chữ hoặc 5 chữ) | **Câu 1 (0,5đ):** D5 Thể thơ • **Câu 2 (0,5đ):** D7 Chỉ ra từ ngữ/hình ảnh biểu tượng • **Câu 3 (1,0đ):** Chuyên đề **Nghịch ngữ** (hoặc BPTT ẩn dụ chuyển đổi cảm giác) • **Câu 4 (1,0đ):** D14 Giải thích ý nghĩa dòng thơ biểu tượng (nghĩa đen – tương giao nghĩa bóng – giá trị) • **Câu 5 (2,0đ):** D20 Nhận xét tác động đến bản thân / so sánh ngắn (3 bước) |
| `de-tho-03` | **Thơ có yếu tố siêu thực / chiêm nghiệm hiện đại** | **Câu 1 (0,5đ):** D7 Chỉ ra hình ảnh siêu thực/độc đáo • **Câu 2 (0,5đ):** D6 Nhân vật trữ tình & sắc thái cảm xúc • **Câu 3 (1,0đ):** D11 Phân tích tác dụng câu hỏi tu từ / tương phản • **Câu 4 (1,0đ):** D15 & D17 Thái độ tác giả và chủ đề tư tưởng • **Câu 5 (2,0đ):** D18 Bày tỏ quan điểm (4 bước có phản đề nhẹ) |

#### Tiêu chí hoàn thành Phase 6
* `npm run validate:data` pass 100%, thơ trình bày theo đúng khổ thơ (`stanzas`), mỗi dòng thơ có `anchorId` để người học nhấp là tô sáng đúng câu thơ dẫn chứng.

---

### PHASE 7 — `[NỘI DUNG 6]` Bộ 3 Đề Đọc hiểu Mẫu — Nhóm 3: NGHỊ LUẬN XÃ HỘI

**Phạm vi:** Biên soạn 3 đề thi Đọc hiểu Nghị luận xã hội hoàn chỉnh (tích hợp sâu Lỗi logic, Câu mơ hồ, lập luận và BPTT trong văn nghị luận), đồng thời cập nhật `src/data/index.js` nối toàn bộ dữ liệu thật từ Phase 2–7.  
**Không làm ở phase này:** Không sửa CSS hay component giao diện.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/data/examsNLXH.js` — Gồm **3 đề hoàn chỉnh**:

| Mã đề | Chủ đề NLXH | Phủ dạng câu hỏi & Chuyên đề Tiếng Việt |
| :--- | :--- | :--- |
| `de-nlxh-01` | **Tư duy độc lập & năng lực tự học thời đại AI** | **Câu 1 (0,5đ):** D8 Xác định luận đề • **Câu 2 (0,5đ):** D9 Chỉ ra lí lẽ & bằng chứng • **Câu 3 (1,0đ):** D16 Phân tích mối quan hệ luận điểm–lí lẽ–bằng chứng • **Câu 4 (1,0đ):** Chuyên đề **Lỗi logic và cách sửa** (trích câu giả định gắn bối cảnh bài, viết trọn câu sửa) • **Câu 5 (2,0đ):** D18 Bày tỏ quan điểm *đồng tình một phần* |
| `de-nlxh-02` | **Bản sắc cá nhân & áp lực đồng trang lứa (Peer Pressure)** | **Câu 1 (0,5đ):** D10 Xác định thao tác lập luận / PTBĐ chính • **Câu 2 (0,5đ):** D9 Chỉ ra luận điểm trung tâm • **Câu 3 (1,0đ):** D14 Giải thích ý nghĩa câu văn hàm súc • **Câu 4 (1,0đ):** Chuyên đề **Lỗi câu mơ hồ và cách sửa** (phân tích đủ 2 cách hiểu + viết trọn câu 1 nghĩa) • **Câu 5 (2,0đ):** D19 Rút thông điệp ý nghĩa nhất cho tuổi trẻ (4 bước) |
| `de-nlxh-03` | **Sự tử tế thầm lặng & giá trị bền vững giữa thế giới tốc độ** | **Câu 1 (0,5đ):** D8 Luận đề & D10 Thao tác lập luận • **Câu 2 (0,5đ):** D7/D9 Chỉ ra hình ảnh / dẫn chứng tiêu biểu • **Câu 3 (1,0đ):** D11 Phân tích BPTT trong văn nghị luận (liệt kê / điệp cấu trúc / đối lập) hoặc **Nghịch ngữ** • **Câu 4 (1,0đ):** D15 Nhận xét thái độ tác giả kèm dẫn chứng • **Câu 5 (2,0đ):** D20 Tác động đến nhận thức & hành động bản thân (3 bước) |

* `[MODIFY]` `src/data/index.js`: Chuyển nguồn xuất chính từ `seedData` sang toàn bộ dữ liệu hoàn chỉnh (Ma trận + 20 Dạng + 4 Chuyên đề Tiếng Việt + Checklist + Flashcards + PracticeBank + 9 Đề mẫu = 45 câu hỏi).

#### Tiêu chí hoàn thành Phase 7
* `npm run validate:data` pass 100% toàn bộ kho dữ liệu: 20 dạng, 4 chuyên đề Tiếng Việt, 9 đề mẫu × 5 câu = 45 câu hỏi (tổng 45,0 điểm), mọi liên kết `relatedExamIds` ↔ `linkedLessonIds` đối xứng hai chiều.

---

### PHASE 8 — `[GIAO DIỆN TÍNH NĂNG 1]` Trang Tổng quan Ma trận, Thư viện 20 Dạng & 4 Chuyên đề Tiếng Việt

**Phạm vi:** Xây dựng đầy đủ giao diện và trải nghiệm học tập cho 3 trang kiến thức nền tảng, kết nối 100% dữ liệu thật từ Phase 2–4.  
**Không làm ở phase này:** Không thay đổi nội dung học trong `src/data/`; chưa xây dựng Phòng Soi đề mẫu (Phase 9) và Phòng Luyện tập/Ôn cấp tốc (Phase 10).

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/pages/HomePage.jsx`:
  * Hero học thuật tinh gọn: tiêu đề chính (`<h1>`), sơ đồ phân bổ điểm 5,0đ & dòng thời gian chiến thuật 30 phút (tương tác nhấn vào từng chặng để xem mục tiêu).
  * Bản đồ Ma trận 5 thể loại (bấm vào từng thể loại nhảy sang danh sách dạng câu hỏi & đề mẫu tương ứng).
  * Khối 4 Nguyên tắc vàng chấm điểm của Sở TP.HCM + lối tắt vào 9 đề mẫu & thanh tiến độ tổng thể.
* `[NEW]` `src/pages/LessonsPage.jsx` + `src/components/lessons/LessonFilterBar.jsx`, `LessonList.jsx`, `LessonDetail.jsx`:
  * Bộ lọc kết hợp theo **Mức độ** (`Tất cả` / `Nhận biết` / `Thông hiểu` / `Vận dụng`), **Thể loại** (`Truyện` / `Thơ` / `NLXH` / `Chung`) và thanh tìm kiếm từ khóa tiếng Việt không dấu/có dấu.
  * Chi tiết từng dạng:
    * Hộp **Công thức điền khuyết tương tác** (nhấn vào từng `[vùng điền]` hiện gợi ý và ví dụ thay thế).
    * Bảng phân nhánh con (ví dụ: 5 nhóm BPTT, 6 thao tác lập luận, 7 thể thơ).
    * Khối **So sánh song song** *"Bài đạt trọn điểm"* vs *"Bài mất điểm oan"* có nút bật chế độ **"Mực đỏ giám khảo"** gạch chân lỗi sai.
    * Khối liên kết thẳng tới các Đề mẫu trong bộ 9 đề có áp dụng dạng này.
* `[NEW]` `src/pages/VietnamesePage.jsx` + `src/components/lessons/VietnameseTopicView.jsx`:
  * 4 tab chuyên đề Phụ lục 6 (Nói mỉa, Nghịch ngữ, Lỗi logic, Câu mơ hồ).
  * Trực quan hóa từng kiểu lỗi theo sơ đồ 3 bước: `Câu gốc có lỗi` → `Phân tích bản chất / 2 cách hiểu` → `Câu viết lại trọn vẹn`.
* `[MODIFY]` `src/components/layout/SearchModal.jsx`: Tìm kiếm toàn cục xuyên suốt 20 dạng, 4 chuyên đề và 9 đề mẫu.
* `[MODIFY]` `src/App.jsx` (nối `HomePage`, `LessonsPage`, `VietnamesePage`).

#### Tiêu chí hoàn thành Phase 8
* Toàn bộ 20 dạng và 4 chuyên đề hiển thị rõ ràng, lọc mượt, tìm kiếm không dấu hoạt động chuẩn (ví dụ gõ `noi mia` ra ngay chuyên đề *Nói mỉa*), giao diện responsive đẹp trên Desktop & Mobile.

---

### PHASE 9 — `[GIAO DIỆN TÍNH NĂNG 2]` Phòng "Soi đề mẫu" Tương tác (9 Đề Split-Pane)

**Phạm vi:** Xây dựng trải nghiệm học đỉnh cao nhất của website — **Phòng Soi 9 Đề mẫu** chia đôi màn hình (Ngữ liệu bên trái – Câu hỏi & Đáp án giải phẫu ba-rem bên phải) với đồng bộ highlight hai chiều.  
**Không làm ở phase này:** Không thay đổi nội dung đề trong `src/data/`; chưa làm quiz luyện tập hay flashcard (Phase 10).

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/pages/ExamsPage.jsx`
* `[NEW]` `src/components/exams/ExamSelector.jsx`: Chọn nhanh 9 đề phân theo 3 nhóm (`Truyện` 3 đề / `Thơ` 3 đề / `Nghị luận xã hội` 3 đề), hiện rõ tiểu thể loại, số chữ, các chuyên đề Tiếng Việt lồng ghép và trạng thái đã xem/đã tự chấm.
* `[NEW]` `src/components/exams/PassagePane.jsx`:
  * Trình bày ngữ liệu như trang sách in (`Lora`, cỡ chữ tùy chỉnh `A- / A+`, đánh số đoạn/khổ thơ).
  * Nhận `activeAnchorIds` từ cột đáp án: tự động cuộn mượt (`scrollIntoView`) tới đúng đoạn văn/dòng thơ chứa dẫn chứng và tô sáng màu xanh ngọc `--highlight-anchor`!
* `[NEW]` `src/components/exams/RubricAnswerPane.jsx`:
  * Điều hướng nhanh `Câu 1` → `Câu 5` kèm điểm số mỗi câu.
  * **4 nấc lộ trình tự học** cho từng câu:
    1. *Đọc đề & tự suy nghĩ* (ẩn đáp án)
    2. *Bật gợi ý công thức* (`formulaHint` + tag link tới Dạng bài tương ứng)
    3. *Lật từng lớp ý ba-rem* (bấm mở lần lượt `Lớp 1 • 0,25đ` → `Lớp 2 • 0,25đ` → `Lớp 3 • 0,5đ`)
    4. *Hiện trọn bộ bài giải 5,0/5,0*
  * Nút gạt **"Bút nhớ từ khóa ăn điểm"** (tô vàng toàn bộ `keywords` mà giám khảo quét tìm ngay trong đáp án mẫu).
  * Nút **"Soi dẫn chứng trong ngữ liệu"** trên từng lớp ý kích hoạt highlight đồng bộ bên `PassagePane`.
  * Hộp **"Chú thích giám khảo & Bẫy mất điểm"** cho từng câu.
* `[MODIFY]` `src/App.jsx` (nối `ExamsPage`, hỗ trợ deep-link `#/de-mau/de-truyen-01?cau=3` từ Thư viện bài giảng).

#### Tiêu chí hoàn thành Phase 9
* Chuyển mượt giữa cả 9 đề; bấm soi dẫn chứng ở bất kỳ câu nào đều tự cuộn & tô sáng chính xác đoạn ngữ liệu bên trái; trên màn hình Mobile có thanh chuyển nhanh giữa tab `Ngữ liệu` và `Câu hỏi & Đáp án` mà không mất vị trí đang đọc.

---

### PHASE 10 — `[GIAO DIỆN TÍNH NĂNG 3]` Phòng Luyện tập Tự chấm Ba-rem, Ôn cấp tốc & Lưu tiến độ

**Phạm vi:** Xây dựng hệ thống thực hành chủ động, công cụ ôn cấp tốc trước giờ thi và tầng lưu trữ tiến độ cục bộ (`localStorage`).  
**Không làm ở phase này:** Không sửa dữ liệu gốc trong `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/hooks/useStudyProgress.js`:
  * Lưu trữ tập trung dưới 1 namespace `literature12_tphcm_progress_v1` gồm: danh sách dạng đã nắm vững (`masteredLessons`), trạng thái flashcard (`known` / `review`), điểm số & bài nháp tự chấm cho 9 đề mẫu + 6 bài xưởng viết Câu 5, lịch sử điểm quiz nhanh, trạng thái checklist 3 phút.
  * Hỗ trợ **Xuất/Nhập sao lưu JSON** và **Đặt lại tiến độ**.
* `[NEW]` `src/hooks/useExamTimer.js`: Đồng hồ đếm ngược 30 phút có thể chạy bền bỉ khi người dùng chuyển giữa các trang (chế độ thanh nổi thu gọn ở góc màn hình), tự nhắc nhẹ theo 4 chặng: Nhận biết (0–7p) → Thông hiểu (7–19p) → Vận dụng (19–27p) → Soát bài (27–30p).
* `[NEW]` `src/pages/PracticePage.jsx` + các component trong `src/components/practice/`:
  * `QuickQuiz.jsx`: Luyện phản xạ Nhận biết & Tiếng Việt theo chủ đề hoặc trộn ngẫu nhiên, phản hồi tức thì + giải thích chi tiết + thống kê dạng hay sai cần ôn lại.
  * `ErrorFixer.jsx`: Chế độ thực hành chuyên biệt cho **Lỗi logic & Câu mơ hồ** — người học tự gõ lại trọn câu đã sửa rồi bấm so sánh song song với đáp án mẫu & tiêu chí bắt buộc.
  * `EssayRubricGrader.jsx`: **Xưởng viết & Tự chấm Câu 5 (2,0đ) / Trọn đề 5 câu** — khung soạn thảo có bộ đếm chữ & ước lượng số dòng (cảnh báo xanh khi đạt chuẩn 8–12 dòng cho Câu 5), lưu nháp tự động, mở bảng checkbox tự chấm từng lớp ý (`0,25đ` / `0,5đ` / `0,75đ`) tính điểm tự động ngay bên cạnh bài mẫu 2,0/2,0đ.
* `[NEW]` `src/pages/CramPage.jsx`:
  * `FlashcardDeck.jsx`: Thẻ lật 3D mượt bằng CSS (`rotateY`), lọc theo nhóm (Nhận biết / Thông hiểu / Tiếng Việt / Vận dụng / Chỉ thẻ chưa thuộc), hỗ trợ phím tắt `Space` lật thẻ và `←` / `→` chuyển thẻ.
  * `ChecklistWidget.jsx`: Checklist 3 phút soát bài 5 bước có thể tick trực tiếp, hiện mẹo kiểm tra nhanh & nút reset cho đề tiếp theo.
  * `ExamTimerWidget.jsx`: Bảng điều khiển đồng hồ thi thử 30 phút (hoặc 15 phút luyện riêng Câu 5).
* `[MODIFY]` `src/components/layout/AppShell.jsx`, `src/pages/HomePage.jsx`, `src/pages/LessonsPage.jsx`, `src/pages/ExamsPage.jsx` (gắn nút "Đánh dấu đã học", huy hiệu tiến độ và thanh đồng hồ thu gọn).

#### Tiêu chí hoàn thành Phase 10
* Toàn bộ tương tác quiz, sửa lỗi, tự viết & tự chấm ba-rem, flashcard 3D, đồng hồ 30p và checklist 3p vận hành trơn tru; tải lại trang vẫn giữ nguyên 100% tiến độ và bài viết nháp trong `localStorage`.

---

### PHASE 11 — `[KIỂM THỬ, TỐI ƯU & TRIỂN KHAI]` Kiểm định Chất lượng Toàn diện, SEO & GitHub Pages

**Phạm vi:** Đảm bảo chất lượng cấp sản phẩm cuối cùng trước khi bàn giao hoàn chỉnh trên GitHub.

#### Các tệp tạo mới / cập nhật
* `[MODIFY]` `src/App.jsx` (tối ưu hiệu năng bằng `React.lazy` + `Suspense` tách chunk cho 9 đề mẫu và các trang luyện tập; cập nhật động `<title>` và meta description theo từng route).
* `[NEW]` `.github/workflows/deploy.yml` (CI kiểm tra `validate:data`, `lint`, `build` và tự động deploy lên GitHub Pages).
* `[NEW]` `README.md` (tài liệu dự án bằng tiếng Việt: giới thiệu ứng dụng, cấu trúc thư mục, hướng dẫn chạy cục bộ & cập nhật thêm đề mẫu mới).

---

## 5. Kế hoạch Kiểm thử & Xác minh (Verification Plan)

### Kiểm thử Tự động (Automated Verification)
Chạy sau mỗi phase liên quan và chạy đầy đủ ở Phase 11 trong `/home/antigravity/NgVietKhang/Literature`:
1. **Kiểm định toàn vẹn dữ liệu nội dung:**
   ```bash
   npm run validate:data
   ```
   Xác minh: đủ 20 dạng bài, 4 chuyên đề Tiếng Việt, 5 mục checklist, 9 đề thi (3 Truyện + 3 Thơ + 3 NLXH), mọi ngữ liệu `<= 700` chữ, mọi đề tổng đúng `5,0` điểm, mọi `rubricSegment` cộng đúng điểm từng câu, mọi `passageAnchorIds` & `linkedLessonIds` hợp lệ 100%.
2. **Kiểm tra chất lượng mã & đóng gói sản phẩm:**
   ```bash
   npm run lint && npm run build
   ```
   Đảm bảo 0 lỗi ESLint, 0 lỗi biên dịch Vite, bundle tách chunk sạch.

### Kiểm thử Thủ công & Trực quan trên Trình duyệt (Browser & Manual Verification)
1. **Giao diện & Đáp ứng (Phase 1, 8, 9, 10, 11):**
   * Chạy `npm run dev` và kiểm tra trực tiếp trên trình duyệt ở 2 kích thước **Desktop (1440×900)** và **Mobile (390×844)** với cả **Light Mode (Giấy & Mực)** và **Dark Mode đọc đêm**.
   * Xác minh không lỗi font dấu tiếng Việt, không vỡ bố cục, không có lỗi console.
2. **Kịch bản người dùng cuối (End-to-End Flow):**
   * Tra cứu **Dạng 11 (BPTT)** → bấm chế độ mực đỏ so sánh bài đạt điểm tối đa vs mất điểm → bấm link nhảy thẳng sang 1 câu BPTT trong đề mẫu.
   * Mở **Phòng Soi đề mẫu** → thử đủ cả 3 nhóm (Truyện, Thơ, NLXH) → mở gợi ý công thức → lật từng lớp ý → bấm **Soi dẫn chứng** xác nhận ngữ liệu tự cuộn & highlight chuẩn xác → bật/tắt **Bút nhớ từ khóa ăn điểm**.
   * Mở **Phòng Luyện tập** → làm 1 lượt trắc nghiệm Nhận biết, sửa 1 câu Lỗi logic, viết thử 1 Câu 5 (kiểm tra bộ đếm dòng) & tick ba-rem tự chấm → tải lại trang xác nhận `localStorage` giữ nguyên dữ liệu.
   * Mở **Ôn cấp tốc** → lật Flashcard, chạy thử đồng hồ 30 phút và tick trọn 5 mục Checklist 3 phút.

---

## 6. Quy ước Thực thi các Phiên Tiếp theo

Sau khi bạn duyệt Megaplan này, ở các phiên làm việc tiếp theo bạn chỉ cần nhắn ngắn gọn theo từng phase (ví dụ: *"Thực hiện Phase 0"*, *"Thực hiện Phase 1"*, *"Thực hiện Phase 2"*...). Mỗi phase kết thúc sẽ có báo cáo kiểm thử rõ ràng và commit gọn gàng trên nhánh `main` của repo `NgVietKhang/Literature`.
