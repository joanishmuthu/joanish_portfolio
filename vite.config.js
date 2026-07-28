import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: this must match your GitHub repo name exactly.
// If deploying to a user/org page (username.github.io), set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/joanish_portfolio/',
})
