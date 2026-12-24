/**
 * One clock for picture and sound.
 *
 * words.json is what ElevenLabs returned: every word with start/end seconds in
 * voice.mp3. A joke usually needs a longer beat than the voice leaves, so
 * reel.json may add `holds`. Both the scene and the mixer read the shifted
 * times from here, which is why they can never drift apart.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const FPS = 30

export function find(words, text, n = 1) {
  const hits = words.map((w, i) => (w[0] === text ? i : -1)).filter((i) => i >= 0)
  if (hits.length < n) throw new Error(`Word "${text}" (#${n}) is not in words.json`)
  return hits[n - 1]
}

export function load(id) {
  const dir = join(ROOT, 'reels', id)
  const reel = JSON.parse(readFileSync(join(dir, 'reel.json'), 'utf8'))
  const raw = JSON.parse(readFileSync(join(dir, 'words.json'), 'utf8'))
  const lead = reel.lead ?? 0.2
  // Cut in the middle of the pause that follows the word, i.e. in silence.
  const cuts = (reel.holds ?? [])
    .map((h) => {
      const i = find(raw.words, h.after, h.n)
      return { i, at: (raw.words[i][2] + (raw.words[i + 1]?.[1] ?? raw.duration)) / 2, add: h.add }
    })
    .sort((a, b) => a.i - b.i)
  const words = raw.words.map(([text, s, e], i) => {
    const shift = lead + cuts.filter((c) => c.i < i).reduce((sum, c) => sum + c.add, 0)
    return [text, s + shift, e + shift]
  })
  const voiceEnd = lead + raw.duration + cuts.reduce((s, c) => s + c.add, 0)
  return { id, dir, reel, words, cuts, lead, rawDuration: raw.duration, total: voiceEnd + (reel.tail ?? 2.6) }
}

/** Resolve a cue like {"word":"Zange,","n":1,"offset":0.1} or {"t":3} to seconds. */
export function cueTime(tl, cue) {
  if (cue.t != null) return cue.t + (cue.offset ?? 0)
  const w = tl.words[find(tl.words, cue.word, cue.n)]
  return (cue.edge === 'end' ? w[2] : w[1]) + (cue.offset ?? 0)
}
