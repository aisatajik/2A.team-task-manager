import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // آدرس گیت‌هاب پیج: https://aisatajik.github.io/2A.team-task-manager/
  base: '/2A.team-task-manager/',
  plugins: [react()],
})
