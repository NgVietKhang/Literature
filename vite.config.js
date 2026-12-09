import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Sử dụng đường dẫn tương đối (`./`) để đảm bảo build tĩnh hoạt động ổn định
// cả khi chạy cục bộ lẫn khi triển khai trên GitHub Pages subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');

          if (
            normalized.includes('/node_modules/react/') ||
            normalized.includes('/node_modules/react-dom/') ||
            normalized.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }

          if (
            normalized.includes('/node_modules/react-router/') ||
            normalized.includes('/node_modules/react-router-dom/')
          ) {
            return 'vendor-router';
          }

          if (
            normalized.includes('/src/data/examsTruyen.js') ||
            normalized.includes('/src/data/examsTho.js') ||
            normalized.includes('/src/data/examsNLXH.js')
          ) {
            return 'data-exams';
          }

          if (
            normalized.includes('/src/data/lessonsNhanBiet.js') ||
            normalized.includes('/src/data/lessonsThongHieu.js') ||
            normalized.includes('/src/data/lessonsVanDung.js')
          ) {
            return 'data-lessons';
          }

          if (
            normalized.includes('/src/data/vietnameseTopics.js') ||
            normalized.includes('/src/data/overview.js')
          ) {
            return 'data-topics';
          }

          if (
            normalized.includes('/src/data/practiceBank.js') ||
            normalized.includes('/src/data/flashcards.js') ||
            normalized.includes('/src/data/checklist.js')
          ) {
            return 'data-practice';
          }

          return undefined;
        },
      },
    },
  },
});
