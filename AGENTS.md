# Literature — Đọc hiểu Ngữ văn 12 TP.HCM (Mục tiêu 5,0/5,0 điểm)

Cẩm nang học và luyện thi **Đọc hiểu Ngữ văn 12 theo ma trận Sở GD&ĐT TP.HCM (HK1 2026–2027)** — gồm 20 dạng câu hỏi, 4 chuyên đề Tiếng Việt (Phụ lục 6), 9 đề mẫu Split-Pane đồng bộ dẫn chứng, Phòng Luyện tập tự chấm ba-rem và Trung tâm Ôn cấp tốc 3D.

> **Đọc tệp này trước tiên ở đầu mọi phiên làm việc mới.** Đây là bản đồ kiến trúc, quy ước thiết kế **Warm Editorial 2.0**, ràng buộc bảo toàn dữ liệu và quy trình Git tự động PR & merge của repo `NgVietKhang/Literature`.

---

## Stack

- **React 19** + **Vite 6** + **React Router v7** (`HashRouter`, lazy-loaded routes trong `src/App.jsx`, manual chunks trong `vite.config.js`).
- **100% Vanilla CSS** — tuyệt đối **không** cài TailwindCSS hay thư viện UI ngoài.
- **Google Fonts** tối ưu thanh dấu tiếng Việt (khai báo trong `index.html`):
  - `Lora` (`--font-serif`): tiêu đề H1/H2 và ngữ liệu văn học.
  - `Be Vietnam Pro` (`--font-sans`): giao diện, nhãn, văn bản giảng giải.
  - `JetBrains Mono` (`--font-mono`): **chỉ dùng cho số liệu** (`0,25đ`, `30:00`, `01/20`, `%`, phím tắt `Ctrl K`).
- **Lưu trữ cục bộ (Client-only, không cần backend):** `localStorage` + `useSyncExternalStore` cho tiến độ học, cài đặt đọc toàn cục và đồng hồ thi thử.
- **Triển khai:** GitHub Pages tự động qua `.github/workflows/deploy.yml` mỗi khi `main` có commit mới (`base: './'` trong `vite.config.js`).

---

## Commands

Nếu môi trường mới chưa có `node_modules`, chạy `npm install` trước.

| Command | Mục đích |
| :--- | :--- |
| `npm run validate:data:full` | Kiểm định toàn bộ schema, đủ 20 dạng, 4 chuyên đề TV, 9 đề = 45 câu = 45,0đ, mọi ngữ liệu `<= 700` chữ, mọi `anchorId` & dữ liệu luyện tập/flashcard hợp lệ. |
| `npm run lint` | Chạy ESLint (`eslint.config.js`, 0 lỗi & 0 cảnh báo). |
| `npm run build` | Build production vào `dist/` (Vite + manual chunks). |
| `npm run dev` | Chạy Vite dev server cục bộ. |
| `npm run preview -- --port 4173 --host 127.0.0.1` | Chạy bản build production để kiểm thử trực quan trên trình duyệt. |

**Cổng kiểm định bắt buộc trước mỗi lần commit/PR:**

```bash
npm run validate:data:full && npm run lint && npm run build
```

Sau khi build đạt 0 lỗi, kiểm thử trực quan bằng trình duyệt trên cả **Desktop (`1440×900` / `1280×800`)** và **Mobile (`390×844`)** trên cả **3 chế độ giấy** (*Giấy kem / Giấy trắng / Đọc đêm*) — đảm bảo 0 lỗi console và 0 tràn ngang (`scrollWidth <= innerWidth`).

---

## Where things are (Bản đồ mã nguồn)

| Khu vực | Tệp / Thư mục chính | Ghi chú quan trọng |
| :--- | :--- | :--- |
| Entry & Anti-FOUC | `index.html`, `src/main.jsx`, `src/App.jsx` | Script chống FOUC trong `index.html` áp dụng `data-theme`, `data-font-scale`, `data-line-density` trước first paint. `src/App.jsx` quản lý 6 route + SEO meta động. |
| Design System & CSS | `src/styles/tokens.css`, `base.css`, `layout.css`, `primitives.css`, `pages/*.css`, `legacy.css` | Xem mục **Kiến trúc CSS & Di trú** bên dưới. `legacy.css` là tệp tạm chứa style trang cũ, sẽ xóa hoàn toàn ở cuối Phase UI-6. |
| AppShell & Điều hướng | `src/components/layout/AppShell.jsx`, `TopBar.jsx`, `Sidebar.jsx`, `MobileBottomNav.jsx`, `ReadingSettingsPopover.jsx`, `SearchModal.jsx`, `navItems.js` | TopBar `54px` có nút `Aa` chỉnh đọc toàn cục; Sidebar `248px` có thanh tiến độ mảnh; `MobileBottomNav` cố định đáy cho `<= 1023px`; `AppShell` quản lý `data-focus-mode`. |
| Shared UI Primitives | `src/components/ui/` (`index.js`, `SlideOverDrawer.jsx`, `FormulaBox.jsx`, `ComparisonSplit.jsx`, `ReadingPaper.jsx`, `CollapsibleSection.jsx`, `ScorePill.jsx`, `ProgressRing.jsx`) | Tái sử dụng trước khi viết component mới. `SlideOverDrawer` tự đổi từ Side Drawer (Desktop) sang Bottom Sheet (Mobile). |
| State Hooks (Store) | `src/hooks/useReadingPreferences.js`, `useTheme.js`, `useStudyProgress.js`, `useExamTimer.js` | Dùng `useSyncExternalStore`. `useTheme.js` là wrapper tương thích ngược của `useReadingPreferences.js`. |
| 6 Trang ứng dụng | `src/pages/HomePage.jsx` (`/`), `LessonsPage.jsx` (`/dang-bai`), `VietnamesePage.jsx` (`/tieng-viet`), `ExamsPage.jsx` (`/de-mau`), `PracticePage.jsx` (`/luyen-tap`), `CramPage.jsx` (`/on-cap-toc`) | Các component con chia theo thư mục tương ứng trong `src/components/home/`, `lessons/`, `exams/`, `practice/`. |
| Dữ liệu học thuật | `src/data/` (`index.js`, `overview.js`, `lessonsNhanBiet.js`, `lessonsThongHieu.js`, `lessonsVanDung.js`, `vietnameseTopics.js`, `examsTruyen.js`, `examsTho.js`, `examsNLXH.js`, `practiceBank.js`, `flashcards.js`, `checklist.js`) | **Nguồn sự thật học thuật.** Schema kiểm định tại `src/schemas/contentSchemas.js` và `scripts/validate-data.mjs`. |
| Tiện ích văn bản | `src/utils/vietnameseText.js` | Chuẩn hóa tiếng Việt không dấu cho tìm kiếm và đếm chữ. |
| Kế hoạch & Tài liệu | `docs/plans/megaplan-ui-ux-v2.md`, `docs/megaplan-ngu-van-12-doc-hieu.md`, `docs/cam-nang-goc-ngu-van-12-tphcm.md` | Kế hoạch cải tổ giao diện Warm Editorial 2.0 gồm 7 phase độc lập. |

---

## Design — Warm Editorial 2.0

Phong cách **Sách học thuật hiện đại**: ấm áp, thoáng rộng, phẳng tinh tế, dễ đọc lâu dài trên cả laptop và điện thoại.

- **3 chế độ giấy đọc toàn cục (`html[data-theme]`):**
  - `cream` (**Giấy kem** — mặc định, `#F7F3EA`),
  - `white` (**Giấy trắng** — sáng sạch hiện đại, `#FAFAFA`),
  - `dark` (**Đọc đêm** — giấy than ấm `#1B1917`, **tuyệt đối không dùng sắc tím / violet / neon**).
- **Cài đặt đọc động:** `data-font-scale="sm|md|lg"` điều khiển `--reading-scale` (`0.92 / 1 / 1.12`); `data-line-density="compact|airy"` điều khiển `--reading-leading` (`1.64 / 1.82`). Mọi trang và `ReadingPaper` phải ăn theo các token này.
- **Tokens semantic, không hardcode màu:** Luôn dùng biến trong `src/styles/tokens.css`, đặc biệt `--border-jade`, `--border-ochre`, `--border-vermilion`, `--surface-tint-jade`, `--surface-tint-ochre`, `--surface-tint-vermilion`. Không viết `hsla(...)` rời rạc cho viền hay nền tint.
- **Làm phẳng & giảm nhiễu thị giác:**
  - Tối đa **1 tầng nâng** (không lồng 3–4 khung viền vào nhau).
  - Tối đa **2 badge/pill** trên mỗi tiêu đề thẻ; ưu tiên `.meta-inline` (`Nhận biết · 0,5đ · 3p`).
  - **Không lạm dụng `border-left: 3px solid`**; dùng đường kẻ mảnh, chấm màu tinh tế hoặc nền tint siêu nhẹ.
  - Chỉ dùng `JetBrains Mono` cho số liệu, bộ đếm, tỷ lệ, phím tắt — không dùng mono chữ hoa cho tiêu đề hay nhãn nhóm tiếng Việt.
- **Ngôn ngữ thân thiện học sinh lớp 12:** Tuyệt đối không để lộ thuật ngữ lập trình (`localStorage`, `Namespace`, `data=full`, `Paper & Ink UI`) lên giao diện hiển thị.
- **Kiến trúc CSS & chiến lược di trú an toàn (Phase UI-1 → UI-6):**
  - Thứ tự import trong `src/main.jsx`: `tokens.css` → `base.css` → `layout.css` → `primitives.css` → `pages/*.css` → `legacy.css`.
  - Khi đại tu một trang (UI-2 → UI-6), tạo/cập nhật tệp `src/styles/pages/<page>.css` mới, import vào `src/main.jsx`, và **cắt bỏ phần style cũ tương ứng khỏi `src/styles/legacy.css`**. Đến cuối Phase UI-6, xóa hẳn `legacy.css`.
- **Responsive & Accessibility:**
  - Không bao giờ xếp 2 sidebar song song trên cùng màn hình (dùng `SlideOverDrawer` hoặc ẩn `AppSidebar` khi ghim mục lục).
  - Trên Mobile (`<= 1023px`), mọi thanh nổi (như `FloatingExamTimer`) phải né `MobileBottomNav` (`calc(var(--bottom-nav-height) + env(safe-area-inset-bottom, 0px) + 10px)`).
  - Một `<h1>` mỗi trang, `:focus-visible` rõ nét, tôn trọng `prefers-reduced-motion`, hỗ trợ phím tắt bàn phím nhưng luôn bỏ qua khi tiêu điểm đang ở `input`/`textarea`.

---

## Data Integrity & Storage Contracts (Zero Content Loss)

- **Không làm mất bất kỳ nội dung học thuật nào** trong `src/data/` khi cải tổ UI/UX:
  - 20 dạng câu hỏi (10 Nhận biết, 7 Thông hiểu, 3 Vận dụng Câu 5) đủ 6 khối nội dung.
  - 4 chuyên đề Tiếng Việt (Nói mỉa, Nghịch ngữ, 4 kiểu Lỗi logic, 2 kiểu Câu mơ hồ) đủ ví dụ & 2 cách hiểu.
  - 9 đề mẫu (3 Truyện, 3 Thơ, 3 NLXH = 45 câu = 45,0đ, mỗi ngữ liệu `<= 700` chữ, đủ `anchorId` highlight hai chiều).
  - 20 câu trắc nghiệm, 16 bài sửa lỗi Tiếng Việt, 6 đề Xưởng viết Câu 5, 37 Flashcard 3D, 5 bước Checklist 3 phút.
- **Giữ nguyên khóa `localStorage` & tương thích ngược JSON sao lưu:**
  - `literature12_tphcm_progress_v1` (`src/hooks/useStudyProgress.js`) — không đổi cấu trúc schema tiến độ đã lưu của học sinh.
  - `literature12_tphcm_reading_prefs_v1` + khóa đồng bộ cũ `literature12_tphcm_theme` (`src/hooks/useReadingPreferences.js`).
  - Khóa đồng hồ thi thử trong `src/hooks/useExamTimer.js`.

---

## Git Workflow (Tự động PR & Tự động Merge vào `main`)

> **Quy tắc bắt buộc do chủ dự án chỉ định:** Mỗi phiên làm việc chạy trên VM độc lập clone từ GitHub `main`. Do đó **KHÔNG ĐƯỢC chỉ commit cục bộ** — kết thúc mỗi phase/tác vụ đã kiểm thử xong, agent phải tự động đẩy code, mở PR và merge thẳng vào `main` mà **không cần chờ chủ dự án rà soát** để phiên mới luôn thấy đầy đủ thay đổi mới nhất.

Quy trình chuẩn cho mọi phiên:

1. Kiểm tra `git status` và tạo nhánh tính năng từ `main` mới nhất (VD: `ui/phase-ui-2`, `feat/<short-name>`, `fix/<short-name>`).
2. Thực hiện thay đổi, chạy đủ `npm run validate:data:full && npm run lint && npm run build` (0 lỗi) và kiểm tra trực quan trên trình duyệt.
3. Commit gọn gàng theo Conventional Commits (VD: `feat(phase-ui-2): redesign HomePage and upgrade SearchModal 2.0`).
4. Đẩy nhánh lên GitHub:
   ```bash
   git push -u origin <branch-name>
   ```
5. Tạo Pull Request vào `main` và **tự động merge ngay vào `main`** bằng `gh` CLI (nhớ kiểm tra `gh auth status` nếu cần):
   ```bash
   gh pr create --base main --head <branch-name> --title "<tiêu đề ngắn gọn>" --body "<tóm tắt thay đổi & kết quả kiểm thử>"
   gh pr merge --squash --delete-branch
   ```
   *(Nếu repo bật check bắt buộc chưa chạy xong hoặc `--squash` không khả dụng, dùng `--merge --delete-branch` hoặc kiểm tra trạng thái PR rồi merge hoàn tất vào `main`.)*
6. Xác nhận `origin/main` đã chứa commit vừa merge và báo lại URL PR đã merge cho người dùng.

---

## Megaplan Warm Editorial 2.0 — Trạng thái các Phase

Kế hoạch chi tiết từng phase nằm tại `docs/plans/megaplan-ui-ux-v2.md`. Khi hoàn tất một phase, **cập nhật dấu `[x]` tại bảng dưới đây và trong `docs/plans/megaplan-ui-ux-v2.md`**, auto-PR & merge vào `main`, rồi in sẵn **Prompt khởi chạy Phase kế tiếp** ở cuối báo cáo.

| Phase | Nội dung chính | Trạng thái |
| :--- | :--- | :---: |
| **Phase UI-1** | Design System Warm Editorial 2.0, 3 chế độ giấy, `useReadingPreferences`, `SlideOverDrawer`, `ReadingSettingsPopover`, `MobileBottomNav`, tách `primitives.css` / `legacy.css` | `[x]` Hoàn tất |
| **Phase UI-2** | Lột xác `HomePage` (`NextStepCard`, `ExamBlueprintSection`, `GenreMatrixTabs`) & `SearchModal 2.0` + `src/styles/pages/home.css` | `[x]` Hoàn tất |
| **Phase UI-3** | Thư viện 20 Dạng (Quick/Deep, `FormulaBox 2.0`, `ComparisonSplit 2.0`, bỏ 2 sidebar song song) & 4 Chuyên đề Tiếng Việt (Sơ đồ 3 tầng dọc) + `src/styles/pages/lessons.css` | `[x]` Hoàn tất |
| **Phase UI-4** | Phòng Soi 9 Đề mẫu Split-Pane (Workspace Bar 56px + Drawer 9 đề + Rubric làm phẳng + phím tắt) + `src/styles/pages/exams.css` | `[x]` Hoàn tất |
| **Phase UI-5** | Phòng Luyện tập (Quiz phím tắt + ErrorFixer toàn chiều ngang + Xưởng Câu 5 chống spoiler & Thước đo 8–12 dòng) + `src/styles/pages/practice.css` | `[x]` Hoàn tất |
| **Phase UI-6** | Trung tâm Ôn cấp tốc 3 Tab (Flashcard 3D tự giãn CSS Grid + Checklist 2 tầng + Đồng hồ sạch jargon) & **Xóa vĩnh viễn `legacy.css`** | `[x]` Hoàn tất |
| **Phase UI-7** | Đánh bóng vi tương tác, QA toàn diện Desktop/Mobile × 3 Theme × Cỡ chữ lớn, A11y & cập nhật `README.md` | `[ ]` Kế tiếp |
