/**
 * node engine/lint.mjs [reel ...]   checks every reel when called without one
 * Copy rules as code: what must never reach the voice-over, because credits are
 * spent and because a wrong price or a cure promise is a legal problem.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT, daysLeft } from './timing.mjs'

const read = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'))
const ideas = read('ideas.json'), brand = read('brand.json')
const today = process.env.TODAY ?? new Date().toISOString().slice(0, 10)

const CLICHE = [
  /\bg[öo]nn(e|') dir\b/i, /\bstell dir vor\b/i, /\bentdecke\b/i, /\btauch(e)? ein\b/i, /\bwohlf[üu]hl/i, /\bauszeit\b/i, /\bstrahlend/i, /\bmagisch|\bmagie\b/i, /\bverw[öo]hn/i,
  /\bmehr als nur\b/i, /\bnicht nur\b/i, /\bdu verdienst\b/i, /\bdas geheimnis\b/i, /\bin einer welt\b/i, /\bdein(e)? reise\b/i, /\bnatürliche schönheit\b/i, /\bbeste version\b/i, /\bneu definiert\b/i,
  /\bganzheitlich/i, /\bmaßgeschneidert/i, /\bnächste(s|n)? level\b/i, /\bselbstliebe\b/i, /\bdas ergebnis\?/i, /\bund das beste\b/i, /\bsei es\b/i, /\bkein(e)? [^.,]+, kein(e)? [^.,]+, (nur|einfach)\b/i, /\bnicht [^.,]{2,40}, sondern\b/i,
]
const CLAIM = [/\bgarantier/i, /\bheilt?\b/i, /\bschmerzfrei/i, /\bf(ü|ue)r immer\b/i, /\bdauerhaft/i, /\bklinisch/i, /\bwissenschaftlich bewiesen/i, /\bkostenlos|\bgratis\b/i, /\bnur noch \d+/i, /\bletzte chance\b/i, /\bfaltenfrei/i, /\bporentief/i]

const all = readdirSync(join(ROOT, 'reels')).filter((d) => existsSync(join(ROOT, 'reels', d, 'reel.json'))).sort()
let bad = 0
for (const id of process.argv.slice(2).length ? process.argv.slice(2) : all) {
  const r = read(`reels/${id}/reel.json`), err = [], warn = []
  const plain = (x) => x.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim()
  const versions = Object.entries(r.variants ?? {})
  const spoken = plain(r.script), extra = versions.map(([, v]) => plain(v.insert.script))
  const text = [spoken, ...extra, r.caption, ...versions.map(([, v]) => v.captionLead)].join('\n')
  for (const re of CLICHE) if (re.test(text)) err.push(`Klischee: „${text.match(re)[0]}“`)
  for (const re of CLAIM) if (re.test(text)) err.push(`Nicht belegbar oder Druck: „${text.match(re)[0]}“`)
  if (/!/.test(text)) err.push('Ausrufezeichen')
  if (/—|–/.test(spoken)) err.push('Gedankenstrich im Sprechtext')
  for (const s of spoken.split(/(?<=[.?])\s+/)) if (s.split(' ').length > 16) err.push(`Satz zu lang (${s.split(' ').length} Wörter): ${s}`)
  const n = spoken.split(' ').length + Math.max(0, ...extra.map((x) => x.split(' ').length))
  if (n > 90) err.push(`${n} Wörter, höchstens 90 (ca. 32 s)`)
  const amounts = [...text.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:€|Euro)/g)].map((m) => m[1])
  for (const a of new Set(amounts)) {
    const p = brand.prices.find((x) => x.amounts.includes(a))
    if (!p) err.push(`Preis ${a} € steht nicht in brand.json`)
    else if (p.validUntil < today) err.push(`Aktion mit ${a} € ist seit ${p.validUntil} abgelaufen`)
    else if (r.validUntil !== p.validUntil) err.push(`validUntil fehlt oder weicht ab (${p.validUntil})`)
  }
  // A countdown is only fair while it is true: the spoken and written number must be the real one on the posting day.
  versions.forEach(([k, v], i) => {
    const real = daysLeft(v.post, r.validUntil)
    for (const m of `${extra[i]} ${v.captionLead}`.matchAll(/(\d+) Tage/g)) if (Number(m[1]) !== real) err.push(`${k}: „${m[0]}“, am ${v.post} sind es aber ${real}`)
    if (v.post < today) warn.push(`${k}: Posting-Tag ${v.post} ist vorbei`)
    if (read(`reels/${id}/${v.insert.take}.json`).words.map((w) => w[0]).join(' ') !== extra[i]) err.push(`${k}: Aufnahme und Skript weichen voneinander ab`)
  })
  if (!ideas.principles[r.principle]) err.push(`Unbekanntes Prinzip ${r.principle}`)
  if (!ideas.worlds[r.world]) err.push(`Unbekannte Bildwelt ${r.world}`)
  const i = all.indexOf(id)
  for (const p of all.slice(Math.max(0, i - 2), i)) { const o = read(`reels/${p}/reel.json`); for (const k of ['principle', 'form', 'world']) if (o[k] === r[k]) warn.push(`${k} wie in ${p}`) }
  if (existsSync(join(ROOT, 'reels', id, 'words.json'))) {
    const said = read(`reels/${id}/words.json`).words.map((w) => w[0]).join(' ')
    if (said !== spoken) err.push('Aufnahme und Skript weichen voneinander ab')
  }
  console.log(`${err.length ? '✗' : '✓'} ${id}  ${n} Wörter${err.map((e) => `\n    ✗ ${e}`).join('')}${warn.map((e) => `\n    ! ${e}`).join('')}`)
  bad += err.length
}
process.exit(bad ? 1 : 0)
