import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://backend:8000',  // 修改为 Docker 容器内的后端服务名
        changeOrigin: true
      }
    }
  }
})