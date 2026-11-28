import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve: {
    // Resolve the "@/*" alias declared in tsconfig.json (used by the
    // shadcn "@/components/ui" and "@/lib/utils" conventions).
    tsconfigPaths: true,
  },
})
