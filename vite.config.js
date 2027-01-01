import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { VITE_API_BASE_URL } = loadEnv(mode, process.cwd(), 'VITE_API_BASE_URL')

  const baseURL = VITE_API_BASE_URL?.trim() ?? ''
  const url = URL.canParse(baseURL) ? new URL(baseURL) : null
  if (!url || !['http:', 'https:'].includes(url.protocol) ||
      url.username || url.password || url.search || url.hash) {
    throw new Error('Set VITE_API_BASE_URL to an HTTP or HTTPS backend URL without credentials, a query, or a fragment.')
  }

  return { plugins: [react()] }
})
