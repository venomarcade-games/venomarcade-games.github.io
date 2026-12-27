// Builds the site, writes the finished HTML into index.html (so the page has
// its text before JavaScript runs) and copies the result to the repo root.
import { cpSync, readFileSync, writeFileSync } from 'node:fs'
import { build } from 'vite'

await build()
await build({ build: { ssr: 'src/server.jsx', outDir: 'dist-ssr', copyPublicDir: false } })
const { render } = await import('./dist-ssr/assets/server.js')

const page = readFileSync('dist/index.html', 'utf8')
if (!page.includes('<!--app-->')) throw new Error('index.html has no <!--app--> mark')
writeFileSync('dist/index.html', page.replace('<!--app-->', () => render()))
cpSync('dist', '..', { recursive: true })
console.log('Copied to the repo root.')
