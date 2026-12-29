// Builds the site, writes one finished HTML file for the home page and one for each game (so the text is
// there before JavaScript runs), and copies the result to the repo root.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { build } from 'vite'

await build()
await build({ build: { ssr: 'src/server.jsx', outDir: 'dist-ssr', copyPublicDir: false } })
const { render, games } = await import('./dist-ssr/assets/server.js')

const SITE = 'https://venomarcade-games.github.io/'
const template = readFileSync('dist/index.html', 'utf8')
const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error('index.html no longer contains: ' + from)
  return html.replaceAll(from, () => to)
}
const home = {
  title: template.match(/<title>(.*?)<\/title>/)[1],
  text: template.match(/name="description" content="(.*?)"/)[1],
}

const write = (file, page, edit = (html) => html) =>
  writeFileSync('dist/' + file, edit(swap(swap(template, '<!--app-->', render(page)), 'data-page="home"', `data-page="${page}"`)))

write('index.html', 'home')
for (const g of games)
  write(g.page + '.html', g.page, (html) => {
    html = swap(html, `<title>${home.title}</title>`, `<title>${g.name} | VenomArcade Games</title>`)
    html = swap(html, home.text, g.text)
    html = swap(html, `content="${home.title}"`, `content="${g.name}"`)
    html = swap(html, `rel="canonical" href="${SITE}"`, `rel="canonical" href="${SITE}${g.page}.html"`)
    html = swap(html, `property="og:url" content="${SITE}"`, `property="og:url" content="${SITE}${g.page}.html"`)
    return swap(html, SITE + 'images/share.jpg', SITE + g.art)
  })

rmSync('../assets', { recursive: true, force: true }) // drops files of older builds
cpSync('dist', '..', { recursive: true })
console.log('Copied to the repo root.')
