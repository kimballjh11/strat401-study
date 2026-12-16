import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// A content hash of the walkthrough page. The app loads the page in an iframe at a fixed path, so
// without this, browsers keep showing a cached copy after the page changes.
const walkthroughVersion = createHash('sha256')
  .update(readFileSync(new URL('./public/401/midterm-walkthrough.html', import.meta.url)))
  .digest('hex')
  .slice(0, 10)

export default defineConfig({
  base: './',
  define: { __WALKTHROUGH_VERSION__: JSON.stringify(walkthroughVersion) },
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true },
})
