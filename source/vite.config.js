import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The code files carry a hash of their content in their name. Browsers keep a file for ten minutes, so with a
// fixed name a returning visitor would get the new page with the old code. Fonts never change and keep plain
// names, because privacy-policy.html links to one.
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: isSsrBuild
        ? { entryFileNames: 'assets/[name].js' }
        : { assetFileNames: (file) => (file.names?.[0]?.endsWith('.woff2') ? 'assets/[name][extname]' : 'assets/[name]-[hash][extname]') },
    },
  },
}))
