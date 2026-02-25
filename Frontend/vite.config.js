import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // server: {   // Removed the array brackets
  //   proxy: {
  //     '/api': {
  //       target: 'http://localhost:3000',
  //       // target: 'https://rentease-p2wx.onrender.com',
  //       changeOrigin: true,
  //       secure: false,
  //     }
  //   }
  // },
  plugins: [react()],
  
})
