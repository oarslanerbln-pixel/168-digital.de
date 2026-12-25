/**
 * node engine/render.mjs <reel>                 all frames -> out/<reel>.mp4 (with mix.wav if present)
 * node engine/render.mjs <reel> --still 1,4.5   single frames -> out/<reel>/still-*.jpg
 * A reel with a deadline is rendered per version: 03-kleingedrucktes@5-tage
 * --samples n                                   light samples per frame for 3D reels (fewer = faster preview)
 */
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { extname, join, normalize } from 'node:path'
import { FPS, ROOT, load } from './timing.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const [id, ...rest] = process.argv.slice(2)
const opt = (k, d) => (rest.includes(k) ? rest[rest.indexOf(k) + 1] : d)
const tl = load(id)
const brand = JSON.parse(readFileSync(join(ROOT, 'brand.json'), 'utf8'))
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (path.startsWith('/__timeline/')) return res.end(JSON.stringify({ words: tl.words, total: tl.total, days: tl.days, post: tl.post, reel: tl.reel, brand }))
  const file = normalize(join(ROOT, path))
  if (!file.startsWith(ROOT)) return res.writeHead(403).end()
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' }).end(body)
  } catch { res.writeHead(404).end() }
}).listen(0, '127.0.0.1')
await new Promise((r) => server.once('listening', r))
const url = `http://127.0.0.1:${server.address().port}/engine/stage.html?reel=${tl.base}&version=${encodeURIComponent(id)}&samples=${opt('--samples', '')}`

async function open() {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } })
  page.on('console', (m) => m.type() === 'error' && console.error('[page]', m.text()))
  await page.goto(url)
  await page.waitForFunction('window.ready || window.failed', null, { timeout: 120000 })
  const failed = await page.evaluate('window.failed')
  if (failed) throw new Error(failed)
  return { browser, shot: async (t, path) => { await page.evaluate((x) => window.frame(x), t); await page.screenshot({ path, type: 'jpeg', quality: 94 }) } }
}

const outDir = join(ROOT, 'out', tl.out)
mkdirSync(outDir, { recursive: true })
const stills = opt('--still')
if (stills) {
  const p = await open()
  for (const s of stills.split(',')) { const a = Date.now(); await p.shot(Number(s), join(outDir, `still-${Number(s).toFixed(2).padStart(5, '0')}.jpg`)); if (rest.includes('--time')) console.log(s, `${Date.now() - a} ms`) }
  await p.browser.close()
} else {
  const frames = Math.ceil(tl.total * FPS)
  const dir = join(outDir, 'frames')
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir)
  let next = 0
  const started = Date.now()
  await Promise.all(Array.from({ length: Number(opt('--workers', 4)) }, async () => {
    const p = await open()
    while (next < frames) {
      const f = next++
      await p.shot(f / FPS, join(dir, `${String(f).padStart(5, '0')}.jpg`))
      if (f % 150 === 0) console.log(`${f}/${frames} ${((Date.now() - started) / 1000).toFixed(0)}s`)
    }
    await p.browser.close()
  }))
  const wav = join(outDir, 'mix.wav')
  const audio = existsSync(wav)
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(dir, '%05d.jpg'), ...(audio ? ['-i', wav] : []),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-maxrate', '14M', '-bufsize', '28M', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', ...(audio ? ['-c:a', 'aac', '-b:a', '256k', '-shortest'] : []),
    '-movflags', '+faststart', join(ROOT, 'out', `${tl.out}.mp4`)], { stdio: 'inherit' })
  if (r.status) process.exit(r.status)
  rmSync(dir, { recursive: true, force: true })
  console.log(`out/${tl.out}.mp4  ${tl.total.toFixed(2)}s`)
}
server.close()
