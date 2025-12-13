import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default {
  server: {
    proxy: {
      "/echo": {
        target: "https://postman-echo.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/echo/, ""),
      },
    },
  },
};
