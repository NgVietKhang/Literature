import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Sử dụng đường dẫn tương đối (`./`) để đảm bảo build tĩnh hoạt động ổn định
// cả khi chạy cục bộ lẫn khi triển khai trên GitHub Pages subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
});
