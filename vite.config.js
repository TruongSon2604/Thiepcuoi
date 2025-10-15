// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // cho phép truy cập từ network
    port: 3000,
    strictPort: false,
    allowedHosts: [
      "6281964fa6e2.ngrok-free.app", // Thêm host ngrok của bạn
      // nếu muốn cho phép mọi host, dùng 'all'
      // "all",
    ],
  },
});
