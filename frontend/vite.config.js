import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      // 只代理业务后端的接口前缀，避免前端源码 api/*.js 模块被误转发
      '^/api/(jiankang|jiedian|shangpin|suyuan|danzheng)(/|$)': {
        target: 'http://127.0.0.1:4000',
        changeOrigin: true,
      },
    },
  },
})
