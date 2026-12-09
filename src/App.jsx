import { DATA_MODE, getDatasetStats, overview } from './data/index.js';

// Khung kiểm chứng tối giản của Phase 0 — hệ thống giao diện chi tiết sẽ được xây dựng ở Phase 1.
export default function App() {
  const stats = getDatasetStats();

  return (
    <main style={{ maxWidth: '720px', margin: '3rem auto', padding: '0 1.5rem', fontFamily: 'system-ui, sans-serif', lineHeight: 1.6 }}>
      <p>Phase 0 — Hạ tầng &amp; Hợp đồng Dữ liệu</p>
      <h1>{overview.title}</h1>
      <p>{overview.subtitle}</p>
      <ul>
        <li>Chế độ dữ liệu hiện tại: <strong>{DATA_MODE}</strong></li>
        <li>Số dạng câu hỏi đã nạp: <strong>{stats.lessonsCount}</strong></li>
        <li>Số chuyên đề Tiếng Việt: <strong>{stats.vietnameseTopicsCount}</strong></li>
        <li>Số đề thi mẫu: <strong>{stats.examsCount}</strong> ({stats.examQuestionsCount} câu hỏi)</li>
        <li>Ngân hàng luyện tập: <strong>{stats.quickQuizzesCount}</strong> trắc nghiệm • <strong>{stats.errorFixCount}</strong> sửa lỗi • <strong>{stats.essayPromptsCount}</strong> xưởng Câu 5</li>
        <li>Thẻ Flashcard: <strong>{stats.flashcardsCount}</strong> • Hạng mục Checklist: <strong>{stats.checklistCount}</strong></li>
      </ul>
    </main>
  );
}
