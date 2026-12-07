import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("motion")) return "motion";
          if (id.includes("react-router") || id.includes("react-dom") || id.includes(`${"node_modules"}/react/`)) {
            return "react";
          }
        },
      },
    },
  },
})
