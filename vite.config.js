import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/ant-design/',  // باید با نام مخزن شما مطابقت داشته باشد
});