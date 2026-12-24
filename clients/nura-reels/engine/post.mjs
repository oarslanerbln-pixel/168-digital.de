/**
 * node engine/post.mjs <reel ...>  -> out/<reel>-cover.jpg and out/<reel>-caption.txt
 * The cover is a frame of the finished file, so grid and reel can never differ.
 * JPEG expects the BT.601 matrix, the video is BT.709: without the conversion the orange goes dull.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './timing.mjs'

for (const id of process.argv.slice(2)) {
  const r = JSON.parse(readFileSync(join(ROOT, 'reels', id, 'reel.json'), 'utf8'))
  const mp4 = join(ROOT, 'out', `${id}.mp4`)
  if (!existsSync(mp4)) throw new Error(`${id}: render first`)
  const run = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(r.cover), '-i', mp4, '-frames:v', '1', '-vf', 'scale=in_color_matrix=bt709:out_color_matrix=bt601:out_range=pc', '-q:v', '2', join(ROOT, 'out', `${id}-cover.jpg`)], { stdio: 'inherit' })
  if (run.status) process.exit(run.status)
  writeFileSync(join(ROOT, 'out', `${id}-caption.txt`), `${r.caption}\n\n${r.hashtags}\n`)
  console.log(`${id}: cover @${r.cover}s, caption ${r.caption.length} Zeichen${r.validUntil ? `, spätestens posten vor ${r.validUntil}` : ''}`)
}
