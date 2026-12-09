# MEGAPLAN v2 — CẢI TỔ TOÀN DIỆN GIAO DIỆN & TRẢI NGHIỆM (WARM EDITORIAL 2.0)

> **Dự án:** Website học & luyện thi **Đọc hiểu Ngữ văn 12 — Sở GD&ĐT TP.HCM (Mục tiêu 5,0/5,0 điểm)**  
> **Kho mã nguồn:** [`/home/antigravity/NgVietKhang/Literature`](file:///home/antigravity/NgVietKhang/Literature) (nhánh `main`)  
> **Định hướng đã chốt:** **Warm Editorial 2.0** (*Sách học thuật hiện đại* — Giấy kem / Giấy trắng / Đọc đêm) · Cải tổ mạnh bố cục & luồng học · Tối ưu đồng đều **Desktop + Mobile** · **100% Vanilla CSS** · **Không mất bất kỳ nội dung học thuật nào**  
> **Trạng thái hiện tại:** **Hoàn tất trọn vẹn 7/7 Phase (UI-1 → UI-7)** — Giao diện Warm Editorial 2.0, 8 tệp CSS module thuần, vi tương tác, WCAG AA/AAA và kiểm thử toàn diện Desktop/Mobile × 3 Theme × Cỡ chữ lớn đã được xác minh 0 lỗi.

## 0. Trạng thái Tiến độ 7 Phase

- [x] **Phase UI-1** — Design System Warm Editorial 2.0, 3 chế độ giấy, `useReadingPreferences`, `SlideOverDrawer`, `ReadingSettingsPopover`, `MobileBottomNav`, tách `primitives.css` / `legacy.css`
- [x] **Phase UI-2** — Trang Tổng quan (`HomePage`) tinh gọn & `SearchModal 2.0`
- [x] **Phase UI-3** — Thư viện 20 Dạng (`LessonsPage`) & 4 Chuyên đề Tiếng Việt (`VietnamesePage`)
- [x] **Phase UI-4** — Phòng Soi 9 Đề mẫu Split-Pane (`ExamsPage`)
- [x] **Phase UI-5** — Phòng Luyện tập (`PracticePage`: Quiz, Sửa lỗi TV, Xưởng viết Câu 5)
- [x] **Phase UI-6** — Trung tâm Ôn cấp tốc 3 Tab (`CramPage`), Flashcard 3D tự giãn & Xóa `legacy.css`
- [x] **Phase UI-7** — Đánh bóng Vi tương tác, QA Toàn diện (Desktop/Mobile × 3 Theme) & Tối ưu

---

## 1. Tóm tắt Vấn đề & Chẩn đoán Hiện trạng (UX/UI Audit)

Qua rà soát toàn bộ 6 trang, 22 component và 6.849 dòng CSS (trong đó riêng [`components.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/components.css) phình to tới **6.125 dòng**), kho nội dung học thuật hiện tại rất giá trị nhưng trải nghiệm sử dụng đang vướng **6 điểm nghẽn chí mạng**:

| # | Điểm nghẽn hiện tại | Vị trí trong mã nguồn | Tác động tới học sinh | Hướng giải quyết ở v2 |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Trang chủ quá dài & lặp số liệu** | [`HomePage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/HomePage.jsx) (658 dòng) | Hiện cùng lúc **5 vòng tròn `ProgressRing`**, lặp thống kê tiến độ 2 lần (`home-progress-strip` + `dataset-stats-grid`), lặp 4 chặng 30p thành 2 hàng nút chồng nhau, lưới 5 thể loại bị lẻ 1 thẻ cọc cạch → mới vào bị ngợp, không biết bắt đầu từ đâu. | Tái cấu trúc thành **Lộ trình khởi hành tinh gọn**: Hero thoáng + 1 thẻ **Gợi ý bước học tiếp theo** + 1 bản đồ hợp nhất `5,0đ · 30p` + 5 thể loại dạng Tab + Kệ 9 đề gọn (giảm >50% chiều cao cuộn). |
| **2** | **"Rừng badge" & Khung lồng khung** | Toàn site ([`RubricAnswerPane.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/exams/RubricAnswerPane.jsx), [`LessonDetail.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/LessonDetail.jsx), [`components.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/components.css)) | Mỗi thẻ chứa 4–7 pill/badge cạnh tranh sự chú ý, lồng 3–4 lớp khung viền, lạm dụng sọc `border-left: 3px solid` ở hơn 10 thành phần và `font-mono` chữ hoa rải khắp nơi → mắt không biết đâu là ý chính. | Áp dụng quy tắc **Tối đa 2 badge/tiêu đề thẻ**, làm phẳng bề mặt (tối đa 1 tầng nâng), thay khung lồng bằng đường kẻ mảnh & khoảng trắng, chỉ dùng `JetBrains Mono` cho số liệu (`0,25đ`, `30:00`, `01/20`). |
| **3** | **Header & 2 Sidebar bóp nghẹt nội dung** | [`ExamsPage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/ExamsPage.jsx), [`LessonsPage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/LessonsPage.jsx), [`ErrorFixer.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/ErrorFixer.jsx) | Phòng Soi Đề bị gần **500px** header + bộ chọn đề chiếm hết nửa trên màn hình; Thư viện 20 Dạng đặt 2 thanh bên song song (`272px` + `332px` = `604px` chrome!). | Thu gọn đầu trang thành **Workspace Bar ~56px**, chuyển danh sách 20 dạng / 9 đề / 16 bài sửa lỗi sang **Ngăn kéo trượt (`SlideOverDrawer`)**, thêm **Chế độ Tập trung (Focus Mode)** ẩn sidebar tức thì. |
| **4** | **Khó quét nhanh & Sơ đồ bị ép hẹp** | [`VietnameseTopicView.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/VietnameseTopicView.jsx), [`LessonDetail.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/LessonDetail.jsx) | `.three-step-flow` chia 3 cột dọc song song khiến mỗi cột chỉ rộng ~240px → chữ văn học bị bóp dài ngoằng; bài giảng 20 dạng đổ toàn bộ 6 khối lớn cùng lúc, không có chế độ ôn nhanh. | Chuyển Sơ đồ Tiếng Việt sang **Tiến trình 3 tầng dọc thoáng rộng** (có ẩn/hiện bước 3 để tự thử sửa); thêm chế độ **Xem nhanh (Công thức) ↔ Học sâu** và **Điền thử ví dụ** trên `FormulaBox`. |
| **5** | **Thực hành nhiều tầng tab & dễ Spoiler** | [`PracticePage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/PracticePage.jsx), [`EssayRubricGrader.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/EssayRubricGrader.jsx), [`CramPage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/CramPage.jsx) | Xưởng viết Câu 5 mở sẵn bài mẫu (`showModelEssay = true`) ngay dưới khung viết; `QuickQuiz` thiếu phím tắt `1–4 / Enter`; `CramPage` xếp chồng cả 4 công cụ trên 1 trang dài; Flashcard 3D có thanh cuộn xấu khi mặt sau dài. | Chuyển `CramPage` sang **3 Tab tập trung**, ẩn bài mẫu mặc định ở Xưởng Câu 5, thêm **Thước đo 8–12 dòng trực quan**, hỗ trợ phím tắt đầy đủ và sửa Flashcard 3D tự giãn chiều cao (CSS Grid overlay) + vuốt cảm ứng Mobile. |
| **6** | **Trải nghiệm Mobile & Tệp CSS 6.125 dòng** | [`layout.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/layout.css), [`components.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/components.css), [`AppShell.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/layout/AppShell.jsx) | Mobile không có thanh điều hướng dưới đáy, danh sách dạng bài chiếm 360px phía trên nội dung, đồng hồ nổi dễ che nút cuối trang; chữ kỹ thuật (`localStorage`, `data=full`, `Namespace`) lộ ra giao diện học sinh; CSS dồn 1 tệp khó bảo trì. | Thêm **Mobile Bottom Nav**, **Cài đặt đọc toàn cục (`Aa`)** lưu vĩnh viễn, xóa sạch jargon kỹ thuật, tách CSS thành **8 tệp module sạch** (xóa `legacy.css` hoàn toàn sau Phase UI-6). |

---

## 2. User Review Required

> [!IMPORTANT]
> **1. Cam kết Bảo toàn 100% Nội dung & Dữ liệu Tiến độ (Zero Content Loss)**
> * Toàn bộ thư mục [`src/data/`](file:///home/antigravity/NgVietKhang/Literature/src/data/index.js) (**20 dạng câu hỏi**, **4 chuyên đề Tiếng Việt**, **9 đề mẫu = 45 câu**, **20 quiz**, **16 bài sửa lỗi**, **6 đề Câu 5**, **37 flashcard**, **5 bước checklist**) được **giữ nguyên vẹn 100%**, không cắt xén bất kỳ ví dụ hay chú thích giám khảo nào.
> * Tầng lưu trữ tiến độ [`useStudyProgress.js`](file:///home/antigravity/NgVietKhang/Literature/src/hooks/useStudyProgress.js) giữ nguyên khóa `literature12_tphcm_progress_v1` và cấu trúc JSON sao lưu — mọi tiến độ và nháp học sinh đã lưu trước đó tương thích ngược 100%.

> [!NOTE]
> **2. Chiến lược Di trú CSS An toàn qua 7 Phase (Không vỡ giao diện giữa các phiên)**
> * Vì [`components.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/components.css) hiện có 6.125 dòng dùng chung cho cả 6 trang, ở **Phase UI-1** ta sẽ tách phần nền tảng & UI Primitives sang `primitives.css`, đồng thời chuyển phần style trang cũ sang tạm `legacy.css`.
> * Từ **Phase UI-2 → Phase UI-6**, mỗi khi hoàn tất đại tu 1 trang, ta chuyển style trang đó sang tệp `src/styles/pages/<page>.css` mới và **cắt bỏ phần tương ứng khỏi `legacy.css`**. Đến cuối **Phase UI-6**, tệp `legacy.css` sẽ rỗng và được xóa bỏ hoàn toàn.
> * Nhờ vậy, sau **mỗi phiên làm việc đơn lẻ**, toàn bộ website vẫn luôn chạy đẹp, build sạch, không có giai đoạn "đập bỏ chờ sửa".

> [!TIP]
> **3. Quy ước Ngôn ngữ Thiết kế Warm Editorial 2.0**
> * **3 chế độ giấy đọc toàn cục:** *Giấy kem* (mặc định — dịu mắt đọc dài), *Giấy trắng* (sáng sạch hiện đại), *Đọc đêm* (giấy than ấm — tuyệt đối không dùng tông tím/neon).
> * **Chỉ dùng Vanilla CSS thuần** — không cài thêm TailwindCSS hay thư viện UI nặng.
> * **Ngôn ngữ thân thiện học sinh lớp 12:** Loại bỏ toàn bộ từ ngữ lập trình (`localStorage`, `Namespace`, `data=full`, `Paper & Ink UI`) khỏi giao diện hiển thị.

---

## 3. Kiến trúc Tổng thể & Lộ trình 7 Phase Độc lập

### Biểu đồ Phụ thuộc 7 Phase (Mỗi Phase = 1 Phiên làm việc riêng)

```mermaid
flowchart TD
    U1["Phase UI-1: Design System 2.0, 3 Theme, Global Reading Prefs, AppShell & Mobile Bottom Nav"]
    U2["Phase UI-2: Trang Tong quan (HomePage) tinh gon & SearchModal 2.0"]
    U3["Phase UI-3: Thu vien 20 Dang (Quick/Deep + FormulaBox 2.0) & 4 Chuyen de Tieng Viet"]
    U4["Phase UI-4: Phong Soi 9 De mau Split-Pane (Workspace Bar + Drawer + Rubric gon)"]
    U5["Phase UI-5: Phong Luyen tap (Quiz phim tat + ErrorFixer rong + Xuong Cau 5 chong spoiler)"]
    U6["Phase UI-6: Trung tam On cap toc 3 Tab (Flashcard 3D tu gian + Checklist nhanh + Xoa legacy.css)"]
    U7["Phase UI-7: Vi tuong tac, Kiem thu Desktop/Mobile x 3 Theme, A11y & Toi uu Bundle"]

    U1 --> U2
    U1 --> U3
    U1 --> U4
    U1 --> U5
    U1 --> U6
    U2 --> U7
    U3 --> U7
    U4 --> U7
    U5 --> U7
    U6 --> U7
```

### Bảng Tóm tắt Nhanh 7 Phase

| Phase | Trọng tâm chính | Thành quả nổi bật cho người dùng | Phạm vi tệp chính |
| :--- | :--- | :--- | :--- |
| **Phase UI-1** | **Design System 2.0, AppShell & Cài đặt Đọc** | 3 chế độ giấy (Kem / Trắng / Tối), cỡ chữ & giãn dòng toàn cục `Aa`, Focus Mode, Mobile Bottom Nav, `SlideOverDrawer`, dọn jargon kỹ thuật, tách tầng CSS | `index.html`, `src/styles/*`, `src/hooks/useReadingPreferences.js`, `src/components/layout/*`, `src/components/ui/*` |
| **Phase UI-2** | **Trang chủ (`HomePage`) & Tìm kiếm Toàn năng** | Bỏ 5 vòng tròn & khối lặp, thêm thẻ "Bước học tiếp theo", bản đồ hợp nhất `5,0đ · 30p`, 5 thể loại dạng Tab, tìm kiếm mở rộng cả Flashcard/Quiz/Checklist | `src/pages/HomePage.jsx`, `src/components/home/*`, `src/components/layout/SearchModal.jsx`, `src/styles/pages/home.css` |
| **Phase UI-3** | **Thư viện 20 Dạng & 4 Chuyên đề Tiếng Việt** | Bỏ 2 sidebar song song, thêm Drawer chọn 20 dạng, chế độ **Xem nhanh ↔ Học sâu**, nút "Điền thử ví dụ" ở `FormulaBox`, Sơ đồ 3 bước Tiếng Việt dọc thoáng | `src/pages/LessonsPage.jsx`, `src/pages/VietnamesePage.jsx`, `src/components/lessons/*`, `FormulaBox.jsx`, `ComparisonSplit.jsx`, `src/styles/pages/lessons.css` |
| **Phase UI-4** | **Phòng Soi 9 Đề mẫu Split-Pane** | Thu gọn 500px chrome còn Workspace Bar 56px + Drawer 9 đề, tinh giản cột Ba-rem thành 1 nút hành động thông minh, phím tắt `1–5 / H / F`, nút quay lại câu trên Mobile | `src/pages/ExamsPage.jsx`, `src/components/exams/*`, `src/styles/pages/exams.css` |
| **Phase UI-5** | **Phòng Luyện tập (Quiz, Sửa lỗi, Xưởng Câu 5)** | Phím tắt Quiz `1–4 / A–D / Enter`, ErrorFixer mở toàn chiều ngang + Drawer 16 bài, Xưởng Câu 5 ẩn bài mẫu mặc định + Thước đo 8–12 dòng trực quan | `src/pages/PracticePage.jsx`, `QuickQuiz.jsx`, `ErrorFixer.jsx`, `EssayRubricGrader.jsx`, `src/styles/pages/practice.css` |
| **Phase UI-6** | **Trung tâm Ôn cấp tốc 3 Tab & Dọn sạch CSS cũ** | Chia 3 Tab gọn (Flashcard 3D / Checklist 3p / Đồng hồ & Sao lưu), sửa Flashcard 3D tự giãn chiều cao + vuốt Mobile, xóa hoàn toàn `legacy.css` | `src/pages/CramPage.jsx`, `FlashcardDeck.jsx`, `ChecklistWidget.jsx`, `ExamTimerWidget.jsx`, `FloatingExamTimer.jsx`, xóa `legacy.css` |
| **Phase UI-7** | **Đánh bóng, Kiểm thử Toàn diện & QA 3 Theme** | Vi tương tác mượt, kiểm thử trình duyệt Desktop & Mobile trên cả 3 theme + cỡ chữ lớn, kiểm định bảo toàn 100% nội dung, tối ưu bundle & `README.md` | Toàn dự án (chỉnh polish, `README.md`, báo cáo QA) |

### Kiến trúc CSS Module Đích (sau Phase UI-6)

```text
src/styles/
├── tokens.css           # 3 chế độ giấy (cream/white/dark), thang cỡ chữ/giãn dòng động, semantic borders, shadows
├── base.css             # Reset, typography Lora/Be Vietnam Pro/JetBrains Mono, vân giấy mịn, focus-visible, reduced-motion
├── layout.css           # AppShell, Desktop Sidebar thu gọn, TopBar 52px, MobileBottomNav, Focus Mode, Grids & Split-Pane
├── primitives.css       # Buttons, ScorePill tinh giản, SlideOverDrawer, ReadingSettingsPopover, FormulaBox 2.0, ComparisonSplit 2.0, ReadingPaper, CollapsibleSection
└── pages/
    ├── home.css         # HomePage Editorial + NextStepBanner + Unified Map + Tabbed Matrix + Exam Shelf
    ├── lessons.css      # LessonsPage + VietnamesePage (Quick/Deep, Lesson Drawer, Vertical 3-Step Flow)
    ├── exams.css        # ExamsPage Workspace Bar + Exam Drawer + PassagePane + Streamlined RubricAnswerPane
    └── practice.css     # PracticePage + CramPage (QuickQuiz, ErrorFixer, EssayRubricGrader, Flashcard 3D, Checklist, Timer)
```

---

## 4. Đặc tả Chi tiết Từng Phase (Proposed Changes)

---

### PHASE UI-1 — `[NỀN TẢNG]` Design System Warm Editorial 2.0, Cài đặt Đọc Toàn cục, AppShell & Mobile Bottom Nav

**Mục tiêu:** Đặt nền móng thẩm mỹ, nhịp thở không gian, 3 chế độ giấy đọc, cài đặt đọc toàn cục (`Aa`) và bộ khung điều hướng desktop/mobile hiện đại cho toàn bộ 6 trang.  
**Không làm ở phase này:** Chưa thiết kế lại bố cục chi tiết bên trong từng trang (`HomePage`, `LessonsPage`, `VietnamesePage`, `ExamsPage`, `PracticePage`, `CramPage`); không sửa dữ liệu `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[MODIFY]` [`index.html`](file:///home/antigravity/NgVietKhang/Literature/index.html)
  * Mở rộng script chống FOUC (dòng 84–108) để đọc và gắn ngay `data-theme` (`cream` | `white` | `dark`, tự chuyển `light` cũ → `cream`), `data-font-scale` (`sm` | `md` | `lg`) và `data-line-density` (`compact` | `airy`) lên `<html>` trước khi render.
  * Cập nhật `meta[name="theme-color"]` tương ứng: `#F7F3EA` (`cream`), `#FAFAFA` (`white`), `#1B1917` (`dark`).
* `[NEW]` `src/hooks/useReadingPreferences.js`
  * Lưu trữ 1 khóa thống nhất `literature12_tphcm_reading_prefs_v1` (và đồng bộ tương thích với khóa cũ `literature12_tphcm_theme`):
    ```javascript
    // Hợp đồng hook dùng chung toàn ứng dụng (useSyncExternalStore)
    export const READING_PREFS_DEFAULT = {
      theme: 'cream',        // 'cream' | 'white' | 'dark'
      fontScale: 'md',       // 'sm' (0.93) | 'md' (1.0) | 'lg' (1.12)
      lineDensity: 'airy',   // 'compact' | 'airy'
      sidebarCollapsed: false,
      focusMode: false,
    };
    ```
  * Cập nhật [`useTheme.js`](file:///home/antigravity/NgVietKhang/Literature/src/hooks/useTheme.js) trở thành lớp bọc mỏng gọi `useReadingPreferences` để tương thích ngược tuyệt đối.
* `[MODIFY]` [`src/styles/tokens.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/tokens.css)
  * Bổ sung đầy đủ 3 bảng màu HSL tinh chỉnh cao cấp (`[data-theme='cream']`, `[data-theme='white']`, `[data-theme='dark']`).
  * Chuyển mọi màu viền accent đang hardcode `hsla(...)` thành biến semantic: `--border-jade`, `--border-ochre`, `--border-vermilion`, `--surface-tint-jade`, `--surface-tint-ochre`, `--surface-tint-vermilion`.
  * Định nghĩa hệ biến đọc động:
    ```css
    :root {
      --reading-scale: 1;
      --reading-leading: 1.82;
      --topbar-height: 54px;
      --bottom-nav-height: 62px;
      --sidebar-width: 248px;
    }
    [data-font-scale='sm'] { --reading-scale: 0.92; }
    [data-font-scale='lg'] { --reading-scale: 1.12; }
    [data-line-density='compact'] { --reading-leading: 1.64; }
    ```
* `[MODIFY]` [`src/styles/base.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/base.css) & [`src/styles/layout.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/layout.css)
  * Giảm nhẹ độ dày viền mặc định, tăng độ thoáng giữa các section (`--space-10` → `--space-12`), làm dịu `page-header` (bỏ kiểu masthead nặng nề).
  * Bổ sung trạng thái **Focus Mode** (`.app-shell[data-focus-mode='true']`): ẩn hoàn toàn Sidebar, mở rộng khung đọc cân đối ở giữa màn hình, hiện nút nhỏ *"Thoát Tập trung"* trên TopBar.
  * Thêm layout cho **Mobile Bottom Navigation** (`.mobile-bottom-nav`) với `padding-bottom: env(safe-area-inset-bottom)` và tự động chừa `padding-bottom` cho `.app-main-column` ở `<= 1023px`.
* `[NEW]` `src/styles/primitives.css` & `[NEW]` `src/styles/legacy.css` (di chuyển phần page-specific từ [`components.css`](file:///home/antigravity/NgVietKhang/Literature/src/styles/components.css), sau đó xóa `components.css` và cập nhật [`src/main.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/main.jsx)).
  * Tinh chỉnh toàn bộ UI Primitives trong `primitives.css`: `.btn`, `.paper-card` (phẳng tinh tế, không nặng bóng), `.score-pill` (nhẹ hơn, bớt bão hòa màu), `.editorial-note` (bỏ viền sọc cứng, dùng icon/chấm màu thanh lịch + nền tint siêu nhẹ), `.drawer-backdrop` / `.drawer-panel` (SlideOver desktop + Bottom Sheet mobile), `.reading-popover`, `.segmented-tabs`, `.meta-inline` (hiển thị siêu gọn `Nhận biết · 0,5đ · 3p`).
* `[NEW]` `src/components/ui/SlideOverDrawer.jsx`
  * Ngăn kéo đa dụng có `role="dialog"`, khóa cuộn nền, tự đóng khi bấm `Esc` hoặc backdrop, tự đổi từ **Side Drawer (Desktop)** sang **Bottom Sheet bo tròn trên (Mobile)** — sẽ dùng lại cho Mục lục 20 Dạng (UI-3), Bộ chọn 9 Đề (UI-4), Danh sách 16 bài sửa lỗi (UI-5).
* `[NEW]` `src/components/layout/ReadingSettingsPopover.jsx`
  * Nút `Aa` ngay trên TopBar mở popover gọn đẹp cho phép chỉnh tức thì:
    1. **Màu giấy:** Giấy kem / Giấy trắng / Đọc đêm
    2. **Cỡ chữ đọc:** Nhỏ (`A−`) / Vừa / Lớn (`A+`)
    3. **Giãn dòng:** Gọn / Thoáng
    4. **Chế độ Tập trung:** Bật / Tắt (ẩn thanh điều hướng bên trái)
* `[NEW]` `src/components/layout/MobileBottomNav.jsx`
  * Thanh điều hướng cố định dưới đáy cho màn hình `<= 1023px` gồm 5 mục rõ ràng với biểu tượng sắc nét + nhãn ngắn: **Tổng quan**, **20 Dạng**, **9 Đề mẫu**, **Luyện tập**, **Thêm** (mở Drawer Sidebar chứa *4 Chuyên đề Tiếng Việt*, *Ôn cấp tốc* và tiến độ).
* `[MODIFY]` [`src/components/layout/AppShell.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/layout/AppShell.jsx), [`TopBar.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/layout/TopBar.jsx), [`Sidebar.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/layout/Sidebar.jsx)
  * Nối `useReadingPreferences`, gắn `ReadingSettingsPopover` vào `TopBar`, gắn `MobileBottomNav` vào `AppShell`.
  * Làm tinh gọn `Sidebar` (`248px`), đổi chân trang Sidebar sang thanh tiến độ ngang mảnh kèm số phần trăm rõ ràng.
  * Xóa dòng `Paper & Ink UI • data=full` ở `footer` của `AppShell`, thay bằng thông tin học thuật tinh tế và nút quay nhanh đầu trang.
* `[MODIFY]` [`src/components/ui/index.js`](file:///home/antigravity/NgVietKhang/Literature/src/components/ui/index.js) (export `SlideOverDrawer`).

#### Tiêu chí hoàn thành Phase UI-1
* Chuyển đổi mượt cả 3 chế độ giấy (**Giấy kem / Giấy trắng / Đọc đêm**), cỡ chữ và giãn dòng xuyên suốt toàn bộ 6 trang, F5 không bị nháy giao diện (zero FOUC).
* Nút Chế độ Tập trung ẩn/hiện Sidebar mượt mà; Mobile (`390×844`) có thanh `MobileBottomNav` hoạt động chuẩn, không che nội dung.
* `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi.

---

### PHASE UI-2 — `[TRANG CHỦ & TÌM KIẾM]` Lột xác Trang Tổng quan (`HomePage`) & Tìm kiếm Toàn năng (`SearchModal 2.0`)

**Mục tiêu:** Biến Trang chủ từ một bảng thông số dài dằng dặc thành **tấm bản đồ học tập ấm áp, cực dễ hiểu ngay cái nhìn đầu tiên**: vào trang biết ngay mình đang ở đâu, nên làm bước gì tiếp theo, và nắm trọn ma trận đề Sở TP.HCM chỉ trong vài lần lướt mắt.  
**Không làm ở phase này:** Không chỉnh trang 20 Dạng, Tiếng Việt, Đề mẫu, Luyện tập, Ôn cấp tốc; không sửa `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/styles/pages/home.css` (và cắt bỏ Section 12–13 + phần Home của Section 18 khỏi `src/styles/legacy.css`; import `pages/home.css` trong `src/main.jsx`).
* `[NEW]` `src/utils/studyRecommender.js`
  * Hàm thuần tính toán **Gợi ý bước học tiếp theo thông minh** từ `progress` (`useStudyProgress`) và `dataset`:
    * Chưa học dạng nào → gợi ý **Dạng 01** (Nhận biết 0,5đ dễ lấy điểm nhất).
    * Đã học dở nhóm Nhận biết → gợi ý dạng Nhận biết tiếp theo chưa nắm vững.
    * Đã nắm nhiều dạng nhưng chưa soi đề nào → gợi ý mở **Đề Truyện 01** trong Phòng Soi Đề.
    * Đã làm quiz có câu hay sai → gợi ý ôn đúng dạng/chuyên đề hay sai hoặc lật Flashcard chưa thuộc.
    * Luôn trả về `{ badge, title, reason, primaryAction, secondaryAction }`.
* `[NEW]` `src/components/home/NextStepCard.jsx`
  * Thẻ nổi bật duy nhất ngay dưới Hero: hiển thị gợi ý hành động cụ thể + 1 thanh tiến độ tổng mảnh (`summary.overallPercent%`) kèm 4 chỉ số dạng inline thoáng (`X/20 dạng · Y/9 đề · Z/6 Câu 5 · W/37 thẻ`) — **thay thế hoàn toàn cho cả `home-progress-strip`, vòng tròn 5,0đ tĩnh và 5 ô `dataset-stats-grid` bị trùng lặp!**
* `[NEW]` `src/components/home/ExamBlueprintSection.jsx`
  * Hợp nhất Section 01 (*Cấu trúc 5,0 điểm*) và Section 02 (*Chiến thuật 30 phút*) thành **1 bản đồ tương tác duy nhất**:
    * **Thanh tỷ lệ ngang 4 chặng trực quan** (tỷ lệ đúng theo số phút `5p · 10p · 12p · 3p` kèm điểm tương ứng `1,0đ · 2,0đ · 2,0đ · Soát bài`).
    * Bấm từng chặng mở **1 khung chi tiết thoáng rộng duy nhất** gồm: Phạm vi câu hỏi (`Câu 1–2`...), mục tiêu điểm, chiến thuật phòng thi, và nút nhảy thẳng tới nhóm bài học tương ứng (bỏ hoàn toàn 3 thẻ `ProgressRing` trùng nhau và hàng 4 thẻ chặng lặp lại!).
* `[NEW]` `src/components/home/GenreMatrixTabs.jsx`
  * Hiển thị **5 Thể loại trọng tâm TP.HCM** bằng dải 5 tab chọn tinh gọn (*Tiểu thuyết · Truyện ngắn · Truyền kì · Thơ · NLXH*) + 1 dòng chú thích thanh lịch về **Không thi Hài kịch & Phụ lục 6 Tiếng Việt**.
  * Bên dưới hiển thị trọn vẹn nội dung của thể loại đang chọn: mô tả, danh sách tín hiệu ra đề rõ nét, số dạng áp dụng, nút học nhóm dạng bài & liên kết mở thẳng từng đề mẫu tương ứng (**xử lý triệt để lỗi lưới 5 thẻ bị lẻ 1 ô ở đáy và giảm 70% chiều cao khối này**).
* `[MODIFY]` [`src/pages/HomePage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/HomePage.jsx)
  * Rút gọn từ 658 dòng xuống cấu trúc 5 phần mạch lạc, giàu khoảng trắng:
    1. **Editorial Hero thoáng** (Eyebrow ngắn · H1 `Lora` · 1 câu mô tả gọn · 2 nút chính rõ thứ bậc).
    2. **`NextStepCard`** (Gợi ý bước học tiếp theo + Tiến độ hợp nhất).
    3. **`ExamBlueprintSection`** (Bản đồ 5,0đ × 30 phút hợp nhất).
    4. **`GenreMatrixTabs`** (Ma trận 5 thể loại + lưu ý không thi Hài kịch).
    5. **4 Nguyên tắc vàng chấm điểm** (Accordion sạch, đối chiếu *Nên viết ✓* vs *Cần tránh ✕* không viền sọc) + **Kệ 9 Đề Đọc hiểu mẫu** (chia 3 nhóm Truyện / Thơ / NLXH tinh gọn, tối đa 2 thông tin phụ mỗi dòng đề).
* `[MODIFY]` [`src/components/layout/SearchModal.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/layout/SearchModal.jsx)
  * Mở rộng chỉ mục tìm kiếm sang **6 loại nội dung**: 20 Dạng, 4 Chuyên đề Tiếng Việt, 9 Đề mẫu, **37 Flashcards** (nhảy tới `/on-cap-toc?tool=flashcards&card=<id>`), **20 Quiz** (`/luyen-tap?tab=quiz`) và **5 bước Checklist** (`/on-cap-toc?tool=checklist`).
  * Tô sáng (highlight) từ khóa khớp ngay trên tiêu đề kết quả, lưu 4 tìm kiếm gần nhất trong `localStorage` để mở lại trong 1 chạm.

#### Tiêu chí hoàn thành Phase UI-2
* Trang chủ ngắn gọn hơn ~50%, **không còn lặp số liệu**, không còn `ProgressRing` rải rác, vẫn giữ đủ 100% nội dung từ [`overview.js`](file:///home/antigravity/NgVietKhang/Literature/src/data/overview.js) và lối tắt cả 9 đề mẫu.
* `Ctrl+K` tìm thấy cả Flashcard, Quiz, Checklist không dấu (`noi mia`, `8-12 dong`, `ngoac kep`...) và điều hướng đúng đích.
* `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi.

---

### PHASE UI-3 — `[BÀI GIẢNG & TIẾNG VIỆT]` Lột xác Thư viện 20 Dạng (`LessonsPage`) & 4 Chuyên đề Tiếng Việt (`VietnamesePage`)

**Mục tiêu:** Đưa trải nghiệm học lý thuyết và công thức lên chuẩn **sách điện tử học thuật cao cấp**: xóa cảnh 2 thanh bên song song gây chật chội, thêm chế độ **Xem nhanh ↔ Học sâu** giúp học sinh ôn gấp không bị ngợp, biến `FormulaBox` thành công cụ có thể "điền thử ví dụ 1 chạm", và sửa triệt để sơ đồ Tiếng Việt bị bóp hẹp.  
**Không làm ở phase này:** Chưa chỉnh `ExamsPage`, `PracticePage`, `CramPage`; không sửa `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/styles/pages/lessons.css` (cắt bỏ Section 14, 15 và phần tương ứng của Section 16 khỏi `src/styles/legacy.css`; import `pages/lessons.css` trong `src/main.jsx`).
* `[MODIFY]` [`src/components/ui/FormulaBox.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/ui/FormulaBox.jsx)
  * Thêm công tắc **"Xem khung `[điền khuyết]` ↔ Điền sẵn ví dụ mẫu"**: khi bật chế độ ví dụ, mọi `[vùng điền]` có `placeholder.example` sẽ hiển thị mượt ngay nội dung ví dụ mẫu màu ngọc đậm (vẫn bấm được để xem gợi ý), giúp học sinh yếu/mới học hiểu ngay cách ghép câu hoàn chỉnh!
  * Thêm nút **Sao chép công thức** (copy dạng gạch đầu dòng sạch vào clipboard, báo `"✓ Đã chép"`).
  * Thiết kế lại từng bước công thức theo danh sách sạch với đường kẻ mảnh ngăn cách thay vì hộp lồng hộp.
* `[MODIFY]` [`src/components/ui/ComparisonSplit.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/ui/ComparisonSplit.jsx)
  * Gọn hóa thanh đầu mục, tăng độ tương phản nhẹ giữa cột **Đạt trọn điểm** và cột **Bị trừ điểm oan**, bỏ viền thừa.
  * Trên Mobile (`<= 768px`), cung cấp thanh chuyển nhanh **Đạt trọn điểm | Bị trừ điểm oan** (hoặc xem nối tiếp tùy chọn) để đối chiếu không phải cuộn quá xa.
* `[MODIFY]` [`src/pages/LessonsPage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/LessonsPage.jsx), [`LessonFilterBar.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/LessonFilterBar.jsx), [`LessonList.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/LessonList.jsx)
  * **Xóa `page-header` cao 200px & khối lọc 3 tầng tốn chỗ!** Thay bằng **Workspace Bar gọn (~54px)** trên cùng:
    * Nút mở **Mục lục 20 Dạng (`SlideOverDrawer`)** (hiển thị `Dạng 01/20 · Ngôi kể ▾`) + Thanh tìm kiếm/lọc tích hợp ngay bên trong Drawer (và nút lọc nhanh Mức độ trên thanh).
    * Trên Desktop rộng (`>= 1280px`), cho phép người dùng chọn **Ghim Mục lục bên trái** (chỉ rộng `256px` và tự động ẩn `AppSidebar` nếu ghim → **tuyệt đối không bao giờ có 2 sidebar song song**!).
    * Trên Mobile, bỏ hẳn hộp danh sách cao `360px` chen phía trên bài giảng — mở trang là đọc thẳng bài giảng, cần đổi dạng chỉ cần 1 chạm mở Bottom Sheet!
* `[MODIFY]` [`src/components/lessons/LessonDetail.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/LessonDetail.jsx)
  * Thêm công tắc **Chế độ đọc:** `Học sâu (Đủ 6 phần)` ↔ `Xem nhanh (Công thức & Bẫy)` (lưu vào state/URL `?view=quick`).
  * Thêm **Mini TOC (Mục lục nhanh trong bài)** dạng dải liên kết nhẹ (`Nhận diện · Công thức · Phân nhánh · So sánh · Bẫy · Đề mẫu`) khi ở chế độ Học sâu.
  * Áp dụng chiều rộng đọc sách lý tưởng (`max-width: 78ch`), giảm badge ở header bài giảng xuống chỉ 1 dòng metadata tinh gọn (`Nhận biết · 0,5đ · 2–3 phút · Truyện`) + nút `✓ Đã nắm vững`.
  * Làm thoáng bảng `subCases` (tăng padding hàng, chia cột 28% / 72% thoáng mắt, làm nổi bật phần `Ví dụ:`).
* `[MODIFY]` [`src/pages/VietnamesePage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/VietnamesePage.jsx) & [`VietnameseTopicView.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/lessons/VietnameseTopicView.jsx)
  * Thu gọn đầu trang, thay 4 ô tab to bằng **Thanh Segmented Tab 4 chuyên đề** thanh lịch (*01 Nói mỉa · 02 Nghịch ngữ · 03 Lỗi logic · 04 Câu mơ hồ*).
  * **Tái thiết kế hoàn toàn Sơ đồ 3 bước (`.three-step-flow`):** Chuyển từ 3 cột hẹp chật chội sang **Luồng Tiến trình 3 tầng dọc có trục nối thanh lịch (Vertical Editorial Flow)**:
    1. **Bước 1 — Câu gốc / Ngữ liệu gốc:** Chữ `Lora` lớn thoáng, nổi bật rõ ràng.
    2. **Bước 2 — Phân tích bản chất:** Toàn chiều ngang! Khi có 2 cách hiểu (`interpretations`), đặt 2 thẻ song song rộng rãi cực dễ phân biệt.
    3. **Bước 3 — Câu viết lại trọn vẹn / Diễn đạt ăn điểm:** Nền xanh ngọc dịu nhẹ + thêm nút **"Tự sửa nhẩm trước / Hiện câu sửa chuẩn"** giúp học sinh chủ động luyện tư duy ngay lúc đọc lý thuyết!

#### Tiêu chí hoàn thành Phase UI-3
* Mở `/dang-bai` trên laptop `1280×800` và Mobile `390×844` thấy ngay nội dung bài giảng ở màn hình đầu tiên, không bao giờ có 2 sidebar song song hay hộp danh sách 360px chắn trên điện thoại.
* Chế độ **Xem nhanh ↔ Học sâu**, nút **Điền sẵn ví dụ mẫu** trên `FormulaBox`, và **Sơ đồ 3 tầng dọc Tiếng Việt** vận hành mượt, giữ đủ 100% nội dung 20 dạng & 4 chuyên đề.
* `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi.

---

### PHASE UI-4 — `[TÍNH NĂNG ĐỈNH CAO]` Nâng cấp Phòng Soi 9 Đề mẫu Split-Pane (`ExamsPage`)

**Mục tiêu:** Biến Phòng Soi 9 Đề mẫu thành một **Phòng đọc & Giải phẫu Ba-rem mẫu mực**: vào trang thấy ngay Ngữ liệu bên trái + Câu hỏi bên phải ngay trên màn hình đầu tiên, cột Ba-rem trong sáng không rối nút, thao tác soi dẫn chứng hai chiều trực quan cả trên Desktop lẫn Mobile.  
**Không làm ở phase này:** Chưa chỉnh `PracticePage` hay `CramPage`; không sửa `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/styles/pages/exams.css` (cắt bỏ Section 17 và phần Exam self-grade của Section 18 khỏi `src/styles/legacy.css`; import `pages/exams.css` trong `src/main.jsx`).
* `[MODIFY]` [`src/components/exams/ExamSelector.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/exams/ExamSelector.jsx) → Chuyển thành bộ đôi gọn nhẹ:
  * **Thanh Ngữ cảnh Đề thi (Workspace Bar ~56px):** Hiển thị nút chọn đề nổi bật (`Đề 01/09 · [Tên đề] ▾`), cặp nút `← / →` chuyển đề nhanh, chỉ số tự chấm tổng `X,XX / 5,0đ`, nút `⏱ Thi thử 30p` (khởi chạy `useExamTimer` chế độ `full-30`), và nút **Tập trung** (ẩn `AppSidebar`).
  * **Ngăn kéo Chọn 9 Đề (dùng `SlideOverDrawer`):** Hiển thị 3 tab nhóm (*Truyện · Thơ · NLXH*) + danh sách 9 đề với tiểu thể loại, số chữ, chuyên đề Tiếng Việt lồng ghép và trạng thái đã xem / điểm tự chấm.
* `[MODIFY]` [`src/pages/ExamsPage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/ExamsPage.jsx)
  * Bỏ hoàn toàn `page-header` cao 200px phía trên — đẩy **Split-Pane** lên sát ngay dưới Workspace Bar (tiết kiệm ~420px chiều cao!).
  * Đồng bộ cỡ chữ `PassagePane` với `useReadingPreferences` toàn cục (vẫn giữ nút `A− / A+` tiện tay ngay trên tờ ngữ liệu).
  * Hỗ trợ phím tắt thông minh (khi không đang gõ trong `textarea`/`input`): `1`–`5` nhảy Câu 1–5, `H` bật/tắt Bút nhớ từ khóa, `F` bật/tắt Chế độ Tập trung.
  * Trên Mobile (`<= 1120px`), khi bấm **Soi dẫn chứng** từ tab Câu hỏi nhảy sang tab Ngữ liệu, hiển thị 1 **nút nổi gọn gàng `"← Quay lại Câu N"`** ở góc dưới để học sinh đối chiếu xong quay lại ngay trong 1 chạm!
* `[MODIFY]` [`src/components/exams/PassagePane.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/exams/PassagePane.jsx)
  * Thêm hiệu ứng nhẹ `anchorPulse` (1 nhịp sáng dịu 600ms) mỗi khi cuộn tới dẫn chứng mới để mắt bắt ngay vị trí.
  * Bố cục trang giấy sách in rộng rãi hơn (`padding`, lề số đoạn tinh tế), thanh banner *"Đang soi dẫn chứng"* thu gọn thành 1 dòng sắc nét có chip nhảy `#1 Đoạn 2` + nút `✕`.
* `[MODIFY]` [`src/components/exams/RubricAnswerPane.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/exams/RubricAnswerPane.jsx)
  * **Tái cấu trúc làm phẳng hoàn toàn cột Đáp án (chia nhỏ thành sub-component rõ ràng nếu cần):**
    * **Thanh Điều hướng Câu 1 → 5 tinh gọn:** 5 tab ngang hiển thị `Câu 1 · 0,5đ` kèm chấm màu trạng thái (trống / đang mở / đã tự chấm).
    * **Công cụ gọn 1 dòng:** Nút gạt **Bút nhớ từ khóa** + nút **Xem đủ 5 câu** + thanh điểm tự chấm đề này (`Reset` gọn trong menu/nút nhẹ).
    * **Lộ trình 4 nấc tinh giản:** Thay 4 hộp nút lớn thành **1 thanh tiến trình 4 bước mảnh** (*Tự nghĩ → Gợi ý → Từng lớp → Trọn đáp án*) kết hợp **1 nút hành động chính nổi bật nhất** theo từng nấc (giảm hơn 60% số nút bấm thừa trên màn hình!).
    * **Thẻ lớp ý (`rubricSegment`) phẳng & dễ quét:** Tách nhau bằng đường kẻ ngang mảnh thay vì hộp viền chồng hộp; phần **Từ khóa ăn điểm** tô vàng trực tiếp trong câu trả lời (chỉ hiện danh sách chip phụ nếu bật hoặc thu gọn tinh tế); dòng **Ghi chú giám khảo** trình bày thanh thoát bằng biểu tượng bút + chữ nghiêng dịu thay vì hộp sọc vàng dày; nút **Soi dẫn chứng** và ô **✓ Đạt +0,25đ** thẳng hàng gọn đẹp.
    * Khung ghi nháp câu trả lời giữ nguyên chức năng tự lưu, thu gọn thanh lịch thành 1 nút nhấn nhẹ ngay dưới đề câu hỏi.

#### Tiêu chí hoàn thành Phase UI-4
* Mở `/de-mau` trên màn hình `1280×800` thấy ngay **cả đoạn ngữ liệu và Câu 1** mà chưa cần cuộn chuột!
* Bấm **Soi dẫn chứng** trên bất kỳ câu nào của cả 9 đề đều cuộn mượt & highlight chính xác; trên Mobile có nút quay lại câu hỏi tức thì; tự chấm ba-rem & lưu nháp giữ nguyên tương thích `useStudyProgress`.
* `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi.

---

### PHASE UI-5 — `[PHÒNG LUYỆN TẬP]` Tái thiết kế Phòng Luyện tập (`PracticePage`: Quiz, Sửa lỗi TV, Xưởng viết Câu 5)

**Mục tiêu:** Xây dựng trải nghiệm luyện tập **mượt tay, tập trung cao độ, phản hồi tức thì, không làm lộ đáp án trước khi viết**, tối ưu cả thao tác bàn phím lẫn màn hình điện thoại.  
**Không làm ở phase này:** Chưa chỉnh `CramPage` và `FloatingExamTimer`; không sửa `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[NEW]` `src/styles/pages/practice.css` (cắt bỏ phần PracticePage, QuickQuiz, ErrorFixer, EssayRubricGrader khỏi `src/styles/legacy.css`; import `pages/practice.css` trong `src/main.jsx`).
* `[MODIFY]` [`src/pages/PracticePage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/PracticePage.jsx)
  * Thu gọn `page-header` cồng kềnh + 3 thẻ tab lớn thành **1 đầu trang gọn & Thanh chuyển 3 phân khu tinh tế** (*Trắc nghiệm · Sửa lỗi Tiếng Việt · Xưởng viết Câu 5*) hiển thị tiến độ ngay cạnh nhãn (`8/16`, `2/6`).
* `[MODIFY]` [`src/components/practice/QuickQuiz.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/QuickQuiz.jsx)
  * **Chế độ làm bài tập trung:** Thay hàng 20 nút số to chiếm nhiều dòng bằng **Thanh tiến trình mượt + Bộ đếm `Câu 04 / 20` (bấm vào mở lưới nhảy câu nhanh)**, giữ trọn bộ 5 chế độ lọc gọn trong 1 hàng pill nhẹ.
  * **Phím tắt thực chiến:** `1`–`4` hoặc `A`–`D` chọn đáp án ngay lập tức, `Enter` hoặc `→` chuyển câu tiếp theo, `←` quay câu trước (hiển thị gợi ý phím nhỏ tinh tế trên Desktop).
  * Nâng cấp thẻ phương án `A/B/C/D` rộng rãi, dễ bấm trên Mobile (`min-height: 52px`), hiệu ứng phản hồi Đúng (xanh ngọc dịu) / Nhầm (đỏ son rõ) sạch sẽ, đặt giải thích + link bài học gọn ngay bên dưới.
  * Gom bảng *Dạng hay sai* & *Lịch sử gần đây* gọn gàng, chỉ nổi bật khi có dữ liệu, tránh làm loãng lúc đang làm câu hỏi.
* `[MODIFY]` [`src/components/practice/ErrorFixer.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/ErrorFixer.jsx)
  * **Giải phóng toàn bộ chiều ngang làm bài:** Bỏ cột rail trái cố định (gây chật chội trên Desktop & box `260px` trên Mobile), thay bằng **Thanh điều hướng bài gọn + Ngăn kéo 16 bài (`SlideOverDrawer`)** lọc theo 4 chuyên đề (*Tất cả 16 · Lỗi logic · Câu mơ hồ · Nói mỉa · Nghịch ngữ*), mặc định hiển thị `Tất cả (16)` (hoặc tab rõ số bài đã xong).
  * Cấu trúc bài làm theo dòng chảy 3 bước tự nhiên:
    1. **Đề bài & Câu gốc có lỗi** (chữ `Lora` cỡ lớn, thoáng mắt).
    2. **Khung tự gõ câu sửa** (có nút mở *Gợi ý bắt bệnh* gọn ở góc, hiển thị trạng thái *"✓ Đã tự động lưu"* thân thiện — bỏ chữ `localStorage`).
    3. **Khối Đối chiếu & Tự rà tiêu chí:** 2 cột *Bài của bạn* vs *Đáp án chuẩn Sở* thoáng rộng + Checklist tiêu chí tick mượt kèm thanh hoàn thành `X/Y tiêu chí`.
* `[MODIFY]` [`src/components/practice/EssayRubricGrader.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/EssayRubricGrader.jsx)
  * **Chống Spoiler mặc định:** Đổi `useState(false)` cho `showModelEssay` (chỉ mở khi học sinh bấm *"Mở bài mẫu 2,0đ đối chiếu"*).
  * **Gọn hóa bộ chọn 6 đề:** Thay lưới 6 thẻ 2 tầng cao bằng **Thanh chọn đề gọn (`Đề 01/06 · [Tiêu đề] ▾` mở `SlideOverDrawer` hoặc thanh cuộn ngang pill gọn)** + nút `⏱ Bấm giờ 15p viết Câu 5` đặt ngay cạnh trình soạn thảo.
  * **Thước đo dung lượng 8–12 dòng trực quan (Visual Line Meter):** Một thanh thước nhỏ có vùng xanh đánh dấu chuẩn `8–12 dòng` (`~170–265 chữ`), kim tiến độ dịch chuyển theo thời gian thực khi gõ, giúp học sinh canh độ dài cực sướng mắt!
  * **Không gian Viết & Tự chấm tối ưu:** Khung soạn thảo mô phỏng giấy thi thoáng (dùng `font-sans` sạch, dòng thoáng), bảng checkbox tự chấm ba-rem 2,0đ thiết kế phẳng sạch với chip từ khóa tự bật xanh khi xuất hiện trong bài viết, không còn lồng nhiều tầng hộp.

#### Tiêu chí hoàn thành Phase UI-5
* Làm trắc nghiệm hoàn toàn bằng bàn phím (`A–D`, `Enter`) trơn tru; ErrorFixer toàn chiều ngang chọn được đủ 16 bài qua Drawer; Xưởng Câu 5 không lộ bài mẫu trước khi viết và hiển thị thước đo 8–12 dòng chuẩn xác.
* Không còn bất kỳ chữ kỹ thuật `localStorage` nào trong giao diện hiển thị của `PracticePage`.
* `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi.

---

### PHASE UI-6 — `[ÔN CẤP TỐC & DỌN CSS]` Trung tâm Ôn cấp tốc 3 Tab (`CramPage`), Flashcard 3D Tự giãn & Xóa `legacy.css`

**Mục tiêu:** Biến trang Ôn cấp tốc thành **bộ công cụ sắc bén nhất trước giờ vào phòng thi** — chia 3 Tab gọn không phải cuộn dài, sửa triệt để lỗi tràn nội dung trên Flashcard 3D + hỗ trợ vuốt Mobile, làm Checklist 3 phút quét được trọn 5 mục trong 1 màn hình, loại bỏ sạch jargon ở Sao lưu, và **xóa vĩnh viễn `legacy.css`**.  
**Không làm ở phase này:** Không sửa `src/data/`.

#### Các tệp tạo mới / cập nhật
* `[MODIFY]` `src/styles/pages/practice.css` (bổ sung toàn bộ style mới cho `CramPage`, `FlashcardDeck`, `ChecklistWidget`, `ExamTimerWidget`, `FloatingExamTimer`).
* `[DELETE]` `src/styles/legacy.css` (và gỡ import trong [`src/main.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/main.jsx)) — **chính thức hoàn tất tái cấu trúc CSS 100%!**
* `[MODIFY]` [`src/pages/CramPage.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/pages/CramPage.jsx)
  * Chuyển từ 1 trang cuộn dài xếp chồng 3 khối lớn sang **3 Tab tập trung đồng bộ URL (`?tool=flashcards|checklist|timer`)**:
    1. **Flashcard 3D** (`37 thẻ`) — hỗ trợ deep-link `&card=<id>` từ SearchModal 2.0!
    2. **Checklist 3 phút** (`5 bước`)
    3. **Đồng hồ 30p & Sao lưu**
* `[MODIFY]` [`src/components/practice/FlashcardDeck.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/FlashcardDeck.jsx)
  * **Sửa triệt để lỗi tràn nội dung mặt sau:** Áp dụng CSS Grid overlay (`display: grid` + cả 2 mặt `.flashcard-face` cùng nằm ở `grid-area: 1 / 1`) để thẻ 3D luôn tự giãn chiều cao mượt theo nội dung dài nhất mà **không bao giờ xuất hiện scrollbar bên trong thẻ**!
  * **Hỗ trợ cảm ứng vuốt (Touch Swipe):** Vuốt trái/phải trên Mobile để chuyển thẻ tiếp/trước, chạm để lật.
  * **Mở rộng phím tắt Desktop:** `Space` lật thẻ, `←` / `→` chuyển thẻ, `1` đánh dấu *Cần ôn lại*, `2` đánh dấu *Đã thuộc*.
  * Thêm thanh tiến độ tuyến tính mảnh ngay đỉnh sân khấu thẻ; bỏ dòng chữ `localStorage` ở chân thẻ.
* `[MODIFY]` [`src/components/practice/ChecklistWidget.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/ChecklistWidget.jsx)
  * Thiết kế 2 tầng cực dễ quét trong 3 phút cuối giờ:
    * Mặc định mỗi mục hiển thị gọn **Checkbox + Số bước + Tiêu đề + Mẹo rà 30 giây** → cả 5 bước nằm gọn trên 1 màn hình!
    * Nút nhỏ *"Chi tiết rủi ro & dạng liên quan ▾"* trên từng bước để mở rộng xem `riskIfSkipped` và `relatedLessonIds` (không làm mất 1 chữ nội dung nào, nhưng lúc rà nhanh siêu thoáng!).
* `[MODIFY]` [`src/components/practice/ExamTimerWidget.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/ExamTimerWidget.jsx) & [`FloatingExamTimer.jsx`](file:///home/antigravity/NgVietKhang/Literature/src/components/practice/FloatingExamTimer.jsx)
  * **Loại bỏ hoàn toàn jargon kỹ thuật:** Xóa `Namespace: literature12_tphcm_progress_v1` và `localStorage`, thay bằng mô tả thân thiện *"Tiến độ học tập được lưu tự động trên trình duyệt này. Bạn có thể tải tệp sao lưu để chuyển sang máy tính hoặc điện thoại khác."*
  * Tinh chỉnh mặt đồng hồ lớn sắc nét hơn, 4 chặng chiến thuật dạng thanh timeline gọn.
  * **`FloatingExamTimer 2.0`:** Trên Mobile (`<= 1023px`), tự động neo cao hơn `MobileBottomNav` (`bottom: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom) + 10px)`) và dạng viên thuốc thu gọn tinh tế để **không bao giờ che nút thao tác dưới trang**.

#### Tiêu chí hoàn thành Phase UI-6
* `CramPage` chuyển mượt 3 Tab; Flashcard 3D không bao giờ có scrollbar trong thẻ, lật/vuốt/phím tắt `Space / ← / → / 1 / 2` mượt; Checklist 5 bước quét trọn trong 1 khung nhìn; `FloatingExamTimer` không đè `MobileBottomNav`.
* Tệp `src/styles/legacy.css` đã bị xóa hoàn toàn; tổng dung lượng CSS giảm đáng kể và sạch 100%.
* `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi.

---

### PHASE UI-7 — `[ĐÁNH BÓNG & KIỂM ĐỊNH]` Vi tương tác, QA Trực quan Toàn diện (Desktop/Mobile × 3 Theme), Accessibility & Tối ưu

**Mục tiêu:** Đảm bảo toàn bộ website đạt độ hoàn thiện cao cấp như một sản phẩm thương mại trước khi bàn giao: mượt ở mọi chuyển động nhỏ, sắc nét trên mọi cỡ màn hình & 3 chế độ giấy, 0 lỗi console, bảo toàn 100% nội dung và tối ưu hiệu năng.

#### Các công việc & tệp cập nhật
* `[MODIFY]` Các tệp CSS trong `src/styles/` & tinh chỉnh nhỏ các component phát hiện trong quá trình QA:
  * Thêm chuyển động vào trang tinh tế (`pageReveal` nhẹ 180ms, tôn trọng `prefers-reduced-motion`).
  * Kiểm tra & cân chỉnh lại toàn bộ độ tương phản màu (WCAG AA/AAA) cho cả **Giấy kem**, **Giấy trắng** và **Đọc đêm** — đặc biệt là màu mực đỏ, bút nhớ vàng, highlight xanh ngọc và trạng thái `:focus-visible`.
  * Kiểm tra chế độ **Cỡ chữ Lớn (`lg`)** trên mọi trang ở Mobile `390×844` để chắc chắn không vỡ chữ hay tràn ngang (`document.documentElement.scrollWidth <= window.innerWidth`).
* `[MODIFY]` [`README.md`](file:///home/antigravity/NgVietKhang/Literature/README.md)
  * Cập nhật mô tả ngắn gọn về giao diện **Warm Editorial 2.0**, hệ thống 3 chế độ giấy + Cài đặt đọc toàn cục, Chế độ Tập trung, Mobile Bottom Nav và kiến trúc CSS module mới.

---

## 5. Kế hoạch Kiểm thử & Xác minh (Verification Plan)

### Kiểm thử Tự động (Chạy bắt buộc sau MỖI Phase)
Chạy trong thư mục `/home/antigravity/NgVietKhang/Literature`:
```bash
npm run validate:data:full
npm run lint
npm run build
```
* **Yêu cầu:** 0 lỗi schema/dữ liệu (`20 dạng`, `4 chuyên đề TV`, `9 đề = 45 câu = 45,0đ`, mọi `wordCount <= 700`, mọi `anchorId` hợp lệ), 0 lỗi ESLint, 0 cảnh báo/lỗi Vite build.

### Kiểm thử Thủ công & Trực quan trên Trình duyệt (Thực hiện theo phạm vi từng Phase và rà tổng thể ở Phase UI-7)
1. **Ma trận Thiết bị × Giao diện:**
   * **Desktop:** `1440×900` và `1280×800` (kiểm tra màn hình đầu tiên above-the-fold của Home, Lessons, Exams Split-Pane).
   * **Mobile:** `390×844` (kiểm tra `MobileBottomNav`, `SlideOverDrawer` Bottom Sheet, `FloatingExamTimer`, vuốt Flashcard, `overflow-x: 0`).
   * **3 Chế độ giấy × Cỡ chữ:** *Giấy kem*, *Giấy trắng*, *Đọc đêm* kết hợp cỡ chữ *Vừa* & *Lớn (`lg`)*.
2. **Kiểm tra Bảo toàn 100% Nội dung (Zero Content Loss Checklist):**
   * Trang chủ: đủ 3 tầng điểm, 4 chặng 30p, 5 thể loại + lưu ý không thi Hài kịch, 4 nguyên tắc vàng (Nên/Tránh), 9 đề mẫu.
   * Thư viện 20 Dạng: đủ Dạng 01 → Dạng 20, mỗi dạng đủ 6 phần (dấu hiệu, công thức + vùng điền, phân nhánh, so sánh mực đỏ, bẫy, đề mẫu liên kết).
   * 4 Chuyên đề Tiếng Việt: đủ Nói mỉa, Nghịch ngữ, 4 kiểu Lỗi logic, 2 kiểu Câu mơ hồ, mọi ví dụ & 2 cách hiểu.
   * Phòng Soi 9 Đề mẫu: đủ 9 đề × 5 câu, 4 nấc lộ trình, Bút nhớ từ khóa, đồng bộ highlight dẫn chứng, ghi nháp & tự chấm.
   * Phòng Luyện tập: đủ 20 Quiz, 16 Sửa lỗi Tiếng Việt, 6 Đề Xưởng Câu 5 + bài mẫu & giải phẫu.
   * Ôn cấp tốc: đủ 37 Flashcard, 5 bước Checklist, Đồng hồ 30p/15p, Xuất/Nhập JSON tương thích `literature12_tphcm_progress_v1`.

---

## 6. Bộ Prompt Copy-Paste cho Từng Phase (Dùng ở Phiên Mới)

> [!TIP]
> **Cách dùng:** Ở mỗi phiên trò chuyện mới, bạn chỉ cần sao chép đúng khối Prompt của Phase tương ứng bên dưới và gửi đi. Mỗi Prompt đã tự đầy đủ ngữ cảnh, ràng buộc chống mất nội dung và lệnh kiểm thử!

---

### Prompt Phase UI-1 — Design System Warm Editorial 2.0, Cài đặt Đọc & Mobile Bottom Nav

```text
/web-app-development Thực hiện PHASE UI-1 của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-1 (Nền tảng Design System, Cài đặt Đọc toàn cục, AppShell & Mobile Bottom Nav):
1. Đọc kỹ hiện trạng `index.html`, `src/main.jsx`, `src/hooks/useTheme.js`, `src/styles/*`, `src/components/layout/*`, `src/components/ui/*`.
2. Xây dựng `src/hooks/useReadingPreferences.js` (dùng `useSyncExternalStore`, lưu `literature12_tphcm_reading_prefs_v1`, tương thích ngược `literature12_tphcm_theme`) quản lý:
   - 3 chế độ giấy: `cream` (Giấy kem mặc định), `white` (Giấy trắng sáng sạch), `dark` (Đọc đêm giấy than ấm — tuyệt đối không dùng sắc tím/neon).
   - 3 cỡ chữ đọc toàn cục: `sm`, `md`, `lg` (`data-font-scale`).
   - 2 mật độ giãn dòng: `compact`, `airy` (`data-line-density`).
   - Trạng thái thu gọn Sidebar và Chế độ Tập trung (`focusMode`).
   - Cập nhật script chống FOUC trong `index.html` để áp dụng ngay theme/font-scale/line-density trước khi vẽ DOM.
   - Giữ `src/hooks/useTheme.js` làm wrapper tương thích ngược.
3. Nâng cấp `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css` theo phong cách Warm Editorial 2.0 (thoáng rộng, phẳng tinh tế, bỏ lạm dụng viền sọc `border-left: 3px solid`, chuyển mọi màu border/tint hardcode sang biến semantic thích ứng tốt cả 3 theme, chỉ dùng JetBrains Mono cho số liệu).
4. Tách `src/styles/components.css` (6.125 dòng) an toàn:
   - Tạo `src/styles/primitives.css` cho UI Primitives + AppShell + TopBar + Sidebar + MobileBottomNav + SlideOverDrawer + ReadingSettingsPopover + Segmented Tabs + inline metadata.
   - Chuyển tạm phần style đặc thù các trang cũ sang `src/styles/legacy.css` để 6 trang vẫn hiển thị nguyên vẹn 100%, xóa `src/styles/components.css`, cập nhật `src/main.jsx`.
5. Tạo các component mới & nâng cấp AppShell:
   - `src/components/ui/SlideOverDrawer.jsx` (Side Drawer trên Desktop, Bottom Sheet trên Mobile, hỗ trợ Esc/backdrop/scroll-lock, export trong `src/components/ui/index.js`).
   - `src/components/layout/ReadingSettingsPopover.jsx` (nút `Aa` trên TopBar chỉnh 3 màu giấy, cỡ chữ, giãn dòng, bật/tắt Focus Mode).
   - `src/components/layout/MobileBottomNav.jsx` (thanh điều hướng đáy cho `<= 1023px` gồm Tổng quan, 20 Dạng, 9 Đề mẫu, Luyện tập, Thêm).
   - Cập nhật `AppShell.jsx`, `TopBar.jsx` (gọn 54px), `Sidebar.jsx` (gọn 248px, thanh tiến độ mảnh). Xóa dòng kỹ thuật `Paper & Ink UI • data=full` ở footer.

Ràng buộc bắt buộc:
- Dùng 100% Vanilla CSS (không cài Tailwind hay UI library).
- KHÔNG sửa bất kỳ tệp nào trong `src/data/` hay làm thay đổi nội dung các trang chi tiết ở phase này.
- Nếu chưa có `node_modules`, chạy `npm install` trước khi kiểm thử.
- Kết thúc phase: chạy `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi; mở trình duyệt kiểm tra trực quan cả Desktop (1440x900) và Mobile (390x844) trên cả 3 theme (Giấy kem / Giấy trắng / Đọc đêm), cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
- Cuối báo cáo, in sẵn Prompt khởi chạy Phase UI-2 cho phiên mới.
```

---

### Prompt Phase UI-2 — Lột xác Trang Tổng quan (`HomePage`) & Tìm kiếm Toàn năng (`SearchModal 2.0`)

```text
/web-app-development Thực hiện PHASE UI-2 của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-2 (Lột xác Trang chủ HomePage & Tìm kiếm Toàn năng SearchModal 2.0):
1. Đọc kỹ hiện trạng `src/pages/HomePage.jsx`, `src/components/layout/SearchModal.jsx`, `src/data/overview.js`, `src/data/index.js`, `src/hooks/useStudyProgress.js` và hệ thống CSS mới (`tokens.css`, `layout.css`, `primitives.css`, `legacy.css`).
2. Tạo `src/utils/studyRecommender.js`: tính toán gợi ý "Bước học tiếp theo" thông minh dựa trên `progress` thực tế (người mới → Dạng 01; đang học dở → dạng tiếp theo chưa nắm vững; đã nắm nhiều dạng → gợi ý soi Đề mẫu; có câu hay sai / thẻ chưa thuộc → gợi ý ôn đúng điểm yếu).
3. Tái cấu trúc `src/pages/HomePage.jsx` với các component gọn sạch trong `src/components/home/`:
   - `NextStepCard.jsx`: 1 thẻ duy nhất ngay dưới Hero gồm Gợi ý bước học tiếp theo + 1 thanh tiến độ tổng mảnh + tóm tắt tiến độ dạng chữ thoáng (`X/20 dạng · Y/9 đề · Z/6 Câu 5 · W/37 thẻ`). Loại bỏ hoàn toàn vòng tròn 5,0đ tĩnh, dải `home-progress-strip` cồng kềnh và khối `dataset-stats-grid` bị lặp số liệu!
   - `ExamBlueprintSection.jsx`: Hợp nhất Cấu trúc 5,0 điểm + Chiến thuật 30 phút thành 1 bản đồ tương tác duy nhất (thanh ngang tỷ lệ 4 chặng `5p · 10p · 12p · 3p` gắn liền điểm số `1,0đ · 2,0đ · 2,0đ · Soát bài`; bấm từng chặng hiện mục tiêu, mẹo phòng thi & nút đi học ngay). Bỏ hoàn toàn 3 vòng tròn `ProgressRing` và 4 thẻ chặng lặp lại!
   - `GenreMatrixTabs.jsx`: Chuyển 5 Thể loại TP.HCM sang thanh 5 Tab chọn gọn (bỏ lưới 2+2+1 lẻ 1 ô), kèm chú thích tinh tế "Không thi Hài kịch · Có thể lồng 1 câu Tiếng Việt Phụ lục 6", hiển thị đầy đủ mô tả, tín hiệu ra đề, nút xem dạng bài & liên kết thẳng đề mẫu.
   - Giữ đủ 4 Nguyên tắc vàng (Accordion sạch, so sánh Nên viết / Cần tránh không viền sọc nặng) và Kệ 9 Đề Đọc hiểu mẫu chia 3 nhóm Truyện / Thơ / NLXH tinh gọn (tối đa 2 thông tin phụ mỗi thẻ đề).
4. Nâng cấp `src/components/layout/SearchModal.jsx`:
   - Mở rộng tìm kiếm không dấu/có dấu sang cả 37 Flashcards (link `/on-cap-toc?tool=flashcards&card=<id>`), 20 QuickQuizzes (`/luyen-tap?tab=quiz`), và 5 bước Checklist (`/on-cap-toc?tool=checklist`) bên cạnh 20 Dạng, 4 Tiếng Việt, 9 Đề mẫu.
   - Highlight từ khóa khớp trên tiêu đề kết quả và lưu tối đa 4 từ khóa tìm gần nhất trong trình duyệt.
5. Tạo `src/styles/pages/home.css` (import vào `src/main.jsx`), cắt bỏ toàn bộ style cũ của `HomePage` và `SearchModal` khỏi `src/styles/legacy.css`.

Ràng buộc bắt buộc:
- Dùng 100% Vanilla CSS, bảo toàn 100% dữ liệu trong `src/data/` (không mất bất kỳ thông tin nào của `overview.js` hay 9 đề mẫu).
- Chạy `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi; kiểm tra trực quan Desktop (1440x900) & Mobile (390x844) trên cả 3 chế độ giấy, cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
- Cuối báo cáo, in sẵn Prompt khởi chạy Phase UI-3 cho phiên mới.
```

---

### Prompt Phase UI-3 — Thư viện 20 Dạng (`LessonsPage`) & 4 Chuyên đề Tiếng Việt (`VietnamesePage`)

```text
/web-app-development Thực hiện PHASE UI-3 của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-3 (Lột xác Thư viện 20 Dạng & 4 Chuyên đề Tiếng Việt):
1. Đọc kỹ hiện trạng `src/pages/LessonsPage.jsx`, `src/pages/VietnamesePage.jsx`, `src/components/lessons/*`, `src/components/ui/FormulaBox.jsx`, `src/components/ui/ComparisonSplit.jsx`, `src/components/ui/SlideOverDrawer.jsx`.
2. Nâng cấp `FormulaBox.jsx` & `ComparisonSplit.jsx`:
   - `FormulaBox 2.0`: Thêm nút chuyển đổi 1 chạm `"Khung điền khuyết ↔ Điền sẵn ví dụ mẫu"` (hiển thị ngay ví dụ thực tế vào các `[vùng điền]` có `example`, vẫn bấm xem gợi ý chi tiết được) + nút `"Sao chép công thức"`. Thiết kế phẳng thoáng, bỏ hộp lồng hộp.
   - `ComparisonSplit 2.0`: Tinh gọn thanh đầu mục, giữ mực đỏ giám khảo sắc nét dễ đọc ở cả 3 chế độ giấy, thêm tab chuyển nhanh trên Mobile để so sánh cột Đạt trọn điểm / Mất điểm oan không phải cuộn xa.
3. Lột xác `LessonsPage.jsx`, `LessonFilterBar.jsx`, `LessonList.jsx`, `LessonDetail.jsx`:
   - Thay `page-header` cao 200px + khối lọc 3 tầng tốn chỗ bằng **Workspace Bar gọn (~54px)** ngay đầu trang: nút chọn dạng (`Dạng 01/20 · Tên dạng ▾`) mở `SlideOverDrawer` chứa ô tìm kiếm + lọc Mức độ/Thể loại + danh sách 20 dạng có trạng thái nắm vững.
   - Đảm bảo **không bao giờ xuất hiện 2 sidebar song song** bóp nghẹt nội dung (trên Desktop rộng, nút ghim mục lục trái sẽ tự ẩn `AppSidebar`; trên Mobile xóa hẳn hộp danh sách cao 360px phía trên bài giảng).
   - Thêm công tắc **Xem nhanh (Công thức & Bẫy) ↔ Học sâu (Đủ 6 phần)** trên `LessonDetail` + thanh **Mini TOC** nhảy nhanh tới từng phần trong bài, tối ưu chiều rộng đọc sách (`~78ch`), gọn hóa badge thành 1 dòng metadata sạch + nút `✓ Đã nắm vững`.
4. Lột xác `VietnamesePage.jsx` & `VietnameseTopicView.jsx`:
   - Thay 4 ô tab to bằng thanh **Segmented Tab 4 chuyên đề** thanh lịch.
   - **Sửa triệt để lỗi ép 3 cột hẹp ở `.three-step-flow`:** Chuyển sang **Sơ đồ Tiến trình 3 tầng dọc thoáng rộng** (Tầng 1: Câu gốc chữ `Lora` lớn → Tầng 2: Phân tích bản chất / Tách 2 cách hiểu xếp song song rộng rãi → Tầng 3: Câu viết lại trọn vẹn có công tắc `"Tự sửa nhẩm trước / Hiện đáp án chuẩn"`).
5. Tạo `src/styles/pages/lessons.css` (import vào `src/main.jsx`), cắt bỏ toàn bộ style cũ của `LessonsPage` và `VietnamesePage` khỏi `src/styles/legacy.css`.

Ràng buộc bắt buộc:
- Dùng 100% Vanilla CSS, bảo toàn 100% nội dung 20 dạng bài và 4 chuyên đề Tiếng Việt (không sửa `src/data/`).
- Chạy `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi; kiểm tra trực quan Desktop (1280x800 & 1440x900) + Mobile (390x844) trên cả 3 chế độ giấy, cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
- Cuối báo cáo, in sẵn Prompt khởi chạy Phase UI-4 cho phiên mới.
```

---

### Prompt Phase UI-4 — Phòng Soi 9 Đề mẫu Split-Pane (`ExamsPage`)

```text
/web-app-development Thực hiện PHASE UI-4 của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-4 (Nâng cấp Đỉnh cao Phòng Soi 9 Đề mẫu Split-Pane):
1. Đọc kỹ hiện trạng `src/pages/ExamsPage.jsx`, `src/components/exams/ExamSelector.jsx`, `PassagePane.jsx`, `RubricAnswerPane.jsx`, `src/hooks/useExamTimer.js`, `src/hooks/useReadingPreferences.js`.
2. Tái thiết kế đầu trang `ExamsPage` & `ExamSelector`:
   - Bỏ hoàn toàn `page-header` cao 200px và thẻ chọn đề 3 cột luôn mở chiếm ~250px phía trên Split-Pane!
   - Thay bằng **1 Thanh Ngữ cảnh Đề thi mảnh (~56px)** ngay trên cùng: nút chọn đề (`Đề 01/09 · Tên đề ▾` mở `SlideOverDrawer` hiển thị 3 nhóm Truyện / Thơ / NLXH kèm điểm tự chấm & chuyên đề Tiếng Việt lồng ghép), nút `← / →` chuyển đề, điểm tự chấm tổng `X,XX/5,0đ`, nút `⏱ Bấm giờ 30p` (nối `useExamTimer`), và nút bật/tắt **Chế độ Tập trung (ẩn Sidebar)**.
   - Đẩy không gian Split-Pane lên ngay màn hình đầu tiên (above-the-fold thấy ngay cả ngữ liệu lẫn Câu 1!).
3. Nâng cấp `PassagePane.jsx`:
   - Đồng bộ cỡ chữ với `useReadingPreferences` (giữ nút `A− / A+` tiện tay ngay trên tờ ngữ liệu).
   - Tinh gọn banner "Đang soi dẫn chứng" thành 1 dòng bookmark sắc nét, thêm hiệu ứng nhấp nháy ngọc dịu (`anchorPulse`) khi cuộn tới dẫn chứng mới.
   - Trên Mobile (`<= 1120px`), khi nhảy từ Câu hỏi sang Ngữ liệu để soi dẫn chứng, hiển thị 1 nút nổi gọn `"← Quay lại Câu N"` để quay về đáp án trong 1 chạm.
4. Tinh giản & làm sáng rõ `RubricAnswerPane.jsx`:
   - Gom Câu 1 → 5 thành dải tab gọn có chấm trạng thái; gom công cụ thành 1 dòng sạch (`Bút nhớ từ khóa`, `Xem đủ 5 câu`, thanh tự chấm).
   - Biến Lộ trình 4 nấc từ 4 khối nút to thành **thanh tiến trình 4 bước mảnh** + **1 nút hành động chính thông minh duy nhất** theo từng nấc (giảm >60% nút bấm thừa).
   - Làm phẳng thẻ lớp ý ba-rem (`rubricSegment`): tách bằng đường kẻ mảnh thay vì hộp lồng hộp; ưu tiên tô vàng từ khóa ăn điểm ngay trong văn bản; làm gọn chú thích giám khảo; đặt nút `Soi dẫn chứng` và checkbox `Đạt +0,25đ` thẳng hàng rõ ràng.
   - Thêm phím tắt bàn phím (khi không gõ trong input/textarea): `1`–`5` chuyển câu, `H` bật/tắt Bút nhớ từ khóa, `F` bật/tắt Chế độ Tập trung.
5. Tạo `src/styles/pages/exams.css` (import vào `src/main.jsx`), cắt bỏ toàn bộ style cũ của `ExamsPage` khỏi `src/styles/legacy.css`.

Ràng buộc bắt buộc:
- Dùng 100% Vanilla CSS, bảo toàn 100% dữ liệu 9 đề = 45 câu, đồng bộ highlight dẫn chứng và cơ chế lưu tự chấm/nháp trong `useStudyProgress`.
- Chạy `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi; kiểm tra trực quan Desktop (1280x800 & 1440x900) + Mobile (390x844), test soi dẫn chứng trên đủ 3 nhóm Truyện/Thơ/NLXH, cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
- Cuối báo cáo, in sẵn Prompt khởi chạy Phase UI-5 cho phiên mới.
```

---

### Prompt Phase UI-5 — Phòng Luyện tập (`PracticePage`: Quiz, Sửa lỗi TV, Xưởng viết Câu 5)

```text
/web-app-development Thực hiện PHASE UI-5 của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-5 (Tái thiết kế Phòng Luyện tập tập trung, mượt tay, không spoiler):
1. Đọc kỹ hiện trạng `src/pages/PracticePage.jsx`, `src/components/practice/QuickQuiz.jsx`, `ErrorFixer.jsx`, `EssayRubricGrader.jsx`.
2. Thu gọn đầu trang `PracticePage.jsx`: thay `page-header` to + 3 thẻ tab lớn bằng thanh tiêu đề ngắn gọn + **1 thanh Segmented Tab 3 phân khu** (*Trắc nghiệm 20 câu · Sửa lỗi Tiếng Việt 16 bài · Xưởng viết Câu 5 — 6 đề*) hiển thị tiến độ tinh tế.
3. Nâng cấp `QuickQuiz.jsx`:
   - Thay dải 20 chấm số nhiều dòng bằng **Thanh tiến trình mượt + Bộ đếm `Câu X/N`** (bấm vào để mở lưới nhảy câu nhanh khi cần).
   - Thêm phím tắt bàn phím thực chiến: `1–4` hoặc `A–D` chọn đáp án, `Enter` / `→` sang câu tiếp theo, `←` về câu trước.
   - Thiết kế phương án trả lời rộng thoáng dễ bấm trên Mobile, phản hồi Đúng/Sai rõ ràng, màn hình Tổng kết tập trung vào danh sách dạng hay sai kèm nút ôn nhanh.
4. Nâng cấp `ErrorFixer.jsx`:
   - Bỏ cột rail trái cố định (gây 2 sidebar trên Desktop & hộp 260px trên Mobile), thay bằng **Thanh chọn bài gọn + `SlideOverDrawer` 16 bài** lọc theo chuyên đề (mặc định hiển thị `Tất cả (16)` để không giấu mất 8 bài Nói mỉa & Nghịch ngữ!).
   - Trả lại 100% chiều ngang cho không gian làm bài: Câu gốc chữ `Lora` lớn → Khung tự gõ (bỏ chữ kỹ thuật `localStorage`, đổi thành `"✓ Đã tự động lưu"`) → Bảng đối chiếu 2 cột (Bài của bạn vs Đáp án chuẩn Sở) + Checklist tiêu chí tick mượt.
5. Nâng cấp `EssayRubricGrader.jsx`:
   - **Chống Spoiler mặc định:** Đổi `showModelEssay` mặc định thành `false` (hiện nút rõ ràng `"Mở bài mẫu 2,0đ để đối chiếu"` khi học sinh sẵn sàng).
   - Thu gọn bộ chọn 6 đề thành thanh chọn gọn (`Đề 01/06 · Tiêu đề ▾` mở `SlideOverDrawer` hoặc dải pill 1 hàng) + nút `⏱ Bấm giờ 15p viết Câu 5` đặt ngay đầu khung viết.
   - Thêm **Thước đo dung lượng 8–12 dòng trực quan (Visual Line Meter)** đổi màu theo vùng `<8 dòng` / `8–12 dòng chuẩn xanh` / `>12 dòng`.
   - Làm phẳng bảng checkbox tự chấm ba-rem 2,0đ và chip từ khóa tự động phát hiện trong bài viết.
6. Tạo `src/styles/pages/practice.css` (import vào `src/main.jsx`), cắt bỏ toàn bộ style cũ của PracticePage, QuickQuiz, ErrorFixer, EssayRubricGrader khỏi `src/styles/legacy.css`.

Ràng buộc bắt buộc:
- Dùng 100% Vanilla CSS, bảo toàn 100% 20 quiz + 16 bài sửa lỗi + 6 đề Câu 5 và dữ liệu lưu `useStudyProgress`, xóa sạch chữ kỹ thuật `localStorage` khỏi UI hiển thị.
- Chạy `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi; kiểm tra trực quan Desktop & Mobile trên cả 3 phân khu, cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
- Cuối báo cáo, in sẵn Prompt khởi chạy Phase UI-6 cho phiên mới.
```

---

### Prompt Phase UI-6 — Trung tâm Ôn cấp tốc 3 Tab (`CramPage`) & Xóa sạch `legacy.css`

```text
/web-app-development Thực hiện PHASE UI-6 của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-6 (Trung tâm Ôn cấp tốc 3 Tab, Flashcard 3D tự giãn, Xóa vĩnh viễn `legacy.css`):
1. Đọc kỹ hiện trạng `src/pages/CramPage.jsx`, `src/components/practice/FlashcardDeck.jsx`, `ChecklistWidget.jsx`, `ExamTimerWidget.jsx`, `FloatingExamTimer.jsx`, `src/styles/legacy.css`, `src/styles/pages/practice.css`.
2. Tái cấu trúc `CramPage.jsx` thành **3 Tab tập trung đồng bộ URL (`?tool=flashcards|checklist|timer`)**:
   - Tab 1: **Flashcard 3D (37 thẻ)** — hỗ trợ đọc thêm query `&card=<id>` từ SearchModal 2.0 để mở đúng thẻ tìm kiếm!
   - Tab 2: **Checklist 3 phút soát bài (5 bước)**
   - Tab 3: **Đồng hồ 30p/15p & Sao lưu tiến độ**
3. Nâng cấp `FlashcardDeck.jsx`:
   - Sửa triệt để lỗi tràn nội dung / thanh cuộn bên trong mặt sau bằng kỹ thuật **CSS Grid overlay** (`display: grid` + cả 2 mặt cùng `grid-area: 1 / 1`) để thẻ 3D tự giãn chiều cao mượt theo nội dung.
   - Hỗ trợ **vuốt cảm ứng trái/phải (touch swipe)** trên Mobile để chuyển thẻ + mở rộng phím tắt Desktop: `Space` (lật), `← / →` (chuyển), `1` (Cần ôn lại), `2` (Đã thuộc).
   - Thêm thanh tiến độ thuộc thẻ mảnh ngay đỉnh thẻ; bỏ chữ `localStorage` ở chân thẻ.
4. Nâng cấp `ChecklistWidget.jsx`:
   - Mặc định hiển thị gọn **Checkbox + Số bước + Tiêu đề + Mẹo rà 30 giây** để học sinh quét trọn 5 bước trên 1 màn hình trong phòng thi.
   - Thêm nút mở rộng tinh tế trên từng mục để xem đầy đủ *Rủi ro nếu bỏ sót* và *Dạng bài liên quan* (bảo toàn 100% nội dung).
5. Nâng cấp `ExamTimerWidget.jsx` & `FloatingExamTimer.jsx`:
   - Xóa sạch từ ngữ kỹ thuật (`Namespace: literature12_tphcm_progress_v1`, `localStorage`) → thay bằng tiếng Việt thân thiện học sinh.
   - Định vị `FloatingExamTimer` trên Mobile (`<= 1023px`) nằm gọn phía trên `MobileBottomNav` (`bottom: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom) + 10px)`) để không bao giờ che thanh điều hướng hay nút bấm cuối trang.
6. Hoàn tất tách CSS 100%: chuyển toàn bộ style của `CramPage` + `FloatingExamTimer` vào `src/styles/pages/practice.css`, kiểm tra không còn bất kỳ selector nào phụ thuộc `legacy.css`, **xóa vĩnh viễn `src/styles/legacy.css`** và gỡ dòng import khỏi `src/main.jsx`.

Ràng buộc bắt buộc:
- Dùng 100% Vanilla CSS, bảo toàn 100% 37 flashcard, 5 bước checklist, đồng hồ 30p/15p và tương thích ngược hoàn toàn tính năng Xuất/Nhập JSON của `literature12_tphcm_progress_v1`.
- Chạy `npm run validate:data:full && npm run lint && npm run build` đạt 0 lỗi; kiểm tra trực quan Desktop & Mobile (bao gồm thử chạy đồng hồ nổi khi chuyển qua lại các trang trên Mobile), cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
- Cuối báo cáo, in sẵn Prompt khởi chạy Phase UI-7 cho phiên mới.
```

---

### Prompt Phase UI-7 — Đánh bóng Vi tương tác, QA Toàn diện (Desktop/Mobile × 3 Theme) & Tối ưu

```text
/web-app-development Thực hiện PHASE UI-7 (Phase cuối cùng) của kế hoạch cải tổ giao diện Warm Editorial 2.0 cho website học Đọc hiểu Ngữ văn 12 TP.HCM trong repo `/home/antigravity/NgVietKhang/Literature`.

Mục tiêu Phase UI-7 (Đánh bóng Vi tương tác, Kiểm định Toàn diện, Bảo toàn 100% Nội dung & Tối ưu):
1. Rà soát và tinh chỉnh vi tương tác (micro-interactions) trên toàn hệ thống CSS module (`tokens.css`, `base.css`, `layout.css`, `primitives.css`, `pages/*.css`):
   - Hiệu ứng chuyển đổi tab/chuyển trang/mở drawer mượt nhẹ (tôn trọng `prefers-reduced-motion`).
   - Rà soát độ tương phản WCAG AA/AAA cho cả 3 chế độ giấy (`cream`, `white`, `dark`) và kiểm tra trạng thái `:focus-visible`.
   - Đảm bảo không còn bất kỳ chuỗi kỹ thuật (`localStorage`, `Namespace`, `data=full`) hay CSS chết/trùng lặp nào.
2. Kiểm thử tự động toàn diện:
   - Chạy `npm run validate:data:full` (xác nhận toàn vẹn 100% dữ liệu gốc).
   - Chạy `npm run lint && npm run build` (0 lỗi, so sánh kích thước CSS/JS bundle trước và sau đợt cải tổ).
3. Kiểm thử trực quan & E2E thực tế trên trình duyệt qua toàn bộ 6 route (`/`, `/dang-bai`, `/tieng-viet`, `/de-mau`, `/luyen-tap`, `/on-cap-toc`):
   - Kiểm tra cả **Desktop (1440x900 & 1280x800)** và **Mobile (390x844)** trên cả **3 chế độ giấy (Giấy kem / Giấy trắng / Đọc đêm)** và **Cỡ chữ Lớn (`lg`)**.
   - Xác nhận: 0 lỗi console, 0 tràn ngang (`scrollWidth <= innerWidth`), 0 nút bị che khuất bởi `MobileBottomNav` hoặc `FloatingExamTimer`, 0 mất nội dung ở bất kỳ trang nào.
   - Kiểm thử các luồng tương tác chính: Gợi ý bước tiếp theo → Tìm kiếm Ctrl+K → Xem nhanh/Học sâu & Điền ví dụ ở FormulaBox → Sơ đồ Tiếng Việt → Soi dẫn chứng 2 chiều ở 9 Đề mẫu + Focus Mode → Quiz phím tắt + ErrorFixer + Xưởng Câu 5 + Thước đo 8–12 dòng → Flashcard 3D + Checklist + Đồng hồ nổi + Xuất/Nhập JSON.
   - Sửa ngay mọi lỗi thẩm mỹ/responsive nhỏ phát hiện được trong quá trình QA.
4. Cập nhật `README.md` ngắn gọn phản ánh trải nghiệm Warm Editorial 2.0 và kiến trúc CSS module mới, tạo Walkthrough tổng kết kèm ảnh chụp minh họa, cập nhật trạng thái phase trong `AGENTS.md` & `docs/plans/megaplan-ui-ux-v2.md`, rồi đẩy nhánh tính năng, tự động mở PR và merge thẳng vào `main` (không cần chờ rà soát).
```
