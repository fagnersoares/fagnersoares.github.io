import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site de usuário (fagnersoares.github.io) é servido na raiz, por isso base '/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
