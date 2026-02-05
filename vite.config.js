import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 下面這一行非常重要，前後都要有斜線，名字要跟你在 GitHub 取的一樣
  base: '/sales-dna-app/',
})