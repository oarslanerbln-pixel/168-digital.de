/**
 * One clock for picture and sound.
 *
 * words.json is what ElevenLabs returned: every word with start/end seconds in
 * voice.mp3. A joke usually needs a longer beat than the voice leaves, so
 * reel.json may add `holds`. Both the scene and the mixer read the shifted
 * times from here, which is why they can never drift apart.
 *
 * A reel with a deadline has `variants`: "03-kleingedrucktes@5-tage" is the
 * same film with one extra take spliced in after `insert.after`. The number of
 * days is never typed, it is counted from the posting day to `validUntil`, both
 * included, so picture, voice and calendar cannot disagree.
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

const DAY = 86400000
/** Posting day to last day, both included. */
export const daysLeft = (post, until) => Math.round((Date.parse(until) - Date.parse(post)) / DAY) + 1

export function load(id) {
  const [base, key] = id.split('@')
  const dir = join(ROOT, 'reels', base)
  const { variants, ...film } = JSON.parse(readFileSync(join(dir, 'reel.json'), 'utf8'))
  if (variants && !variants[key]) throw new Error(`${base} needs a version: ${Object.keys(variants).map((k) => `${base}@${k}`).join(', ')}`)
  const v = variants?.[key] ?? {}
  const reel = { ...film, ...v, sfx: [...(film.sfx ?? []), ...(v.sfx ?? [])] }
  if (v.captionLead) reel.caption = `${v.captionLead}\n\n${film.caption}`
  const raw = JSON.parse(readFileSync(join(dir, 'words.json'), 'utf8'))
  const lead = reel.lead ?? 0.2
  const take = v.insert && JSON.parse(readFileSync(join(dir, `${v.insert.take}.json`), 'utf8'))
  // Cut in the middle of the pause that follows the word, i.e. in silence. A negative hold tightens the pause.
  const cut = (h) => {
    const i = find(raw.words, h.after, h.n)
    return { i, at: (raw.words[i][2] + (raw.words[i + 1]?.[1] ?? raw.duration)) / 2, add: h.add }
  }
  const cuts = (reel.holds ?? []).map(cut)
  if (take) cuts.push({ ...cut(v.insert), add: v.insert.before + take.duration + v.insert.behind, take: v.insert.take })
  cuts.sort((a, b) => a.i - b.i)
  const pushed = (i) => lead + cuts.filter((c) => c.i < i).reduce((sum, c) => sum + c.add, 0)
  const words = raw.words.flatMap(([text, s, e], i) => {
    const word = [text, s + pushed(i), e + pushed(i)], c = cuts.find((x) => x.take && x.i === i)
    if (!c) return [word]
    c.start = c.at + pushed(i) + v.insert.before
    return [word, ...take.words.map(([w, a, z]) => [w, a + c.start, z + c.start])]
  })
  const voiceEnd = pushed(raw.words.length) + raw.duration
  const days = v.post ? daysLeft(v.post, reel.validUntil) : null
  return { id, base, out: key ? `${base}-${key}` : base, dir, reel, words, cuts, lead, days, post: v.post, rawDuration: raw.duration, takeDuration: take?.duration, total: voiceEnd + (reel.tail ?? 2.6) }
}

/** Resolve a cue like {"word":"Zange,","n":1,"offset":0.1} or {"t":3} to seconds. */
export function cueTime(tl, cue) {
  if (cue.t != null) return cue.t + (cue.offset ?? 0)
  const w = tl.words[find(tl.words, cue.word, cue.n)]
  return (cue.edge === 'end' ? w[2] : w[1]) + (cue.offset ?? 0)
}

/** Every sound with its second. A cue with `each: "day"` runs from one word to another, once per remaining day. */
export function cues(tl) {
  return (tl.reel.sfx ?? []).flatMap((c) => {
    if (c.each !== 'day') return [{ ...c, time: cueTime(tl, c) }]
    const n = tl.days + (c.extra ?? 0), a = cueTime(tl, c.from), b = cueTime(tl, c.to)
    return Array.from({ length: n }, (_, i) => ({ ...c, time: n > 1 ? a + ((b - a) * i) / (n - 1) : b, rate: (c.rise ?? 1) ** i }))
  })
}
