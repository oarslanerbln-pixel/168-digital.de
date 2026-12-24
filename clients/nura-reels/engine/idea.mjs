/**
 * node engine/idea.mjs [n]
 * Proposes the next reels. "Different" is enforced, not hoped for: principle,
 * form, world and service of the last three reels are blocked.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './timing.mjs'

const ideas = JSON.parse(readFileSync(join(ROOT, 'ideas.json'), 'utf8'))
const brand = JSON.parse(readFileSync(join(ROOT, 'brand.json'), 'utf8'))
const made = readdirSync(join(ROOT, 'reels')).sort().map((d) => join(ROOT, 'reels', d, 'reel.json')).filter(existsSync).map((f) => JSON.parse(readFileSync(f, 'utf8')))
const recent = made.slice(-3)
const used = (key, list = recent) => new Set(list.map((r) => r[key]))
const want = Number(process.argv[2] ?? 3)

const clash = (b, list) => ['principle', 'form', 'world', 'service'].filter((k) => used(k, list).has(b[k]))
const queue = ideas.briefs.filter((b) => !made.some((r) => r.title === b.title)).map((b) => ({ ...b, clash: clash(b, recent) })).sort((a, b) => a.clash.length - b.clash.length)

console.log(`Bisher ${made.length} Reels. Gesperrt durch die letzten drei: ${[...used('principle'), ...used('world'), ...used('form')].join(', ')}\n`)
const picks = []
for (const b of queue) { if (picks.length === want) break; if (!clash(b, picks).length) picks.push(b) }
for (const b of picks) {
  const p = ideas.principles[b.principle]
  console.log(`■ ${b.title}  (${b.service})\n  Prinzip: ${p.name}: ${p.kern}\n  Fair:    ${p.fair}\n  Form:    ${b.form}   Welt: ${b.world}: ${ideas.worlds[b.world]}\n  Hook:    ${b.hook}\n  Wendung: ${b.twist}\n  Beleg:   ${b.beleg}${b.clash.length ? `\n  Achtung: wiederholt ${b.clash.join(', ')}` : ''}\n`)
}
// Out of prepared briefs: hand back untouched combinations to write from.
if (picks.length < want) {
  const free = (keys, key) => keys.filter((k) => !used(key, [...made, ...picks]).has(k))
  const P = free(Object.keys(ideas.principles), 'principle'), F = free(ideas.forms, 'form'), W = free(Object.keys(ideas.worlds), 'world'), S = free(Object.values(brand.services).flat(), 'service')
  for (let i = 0; i < want - picks.length; i++) console.log(`□ Noch ohne Text: ${S[i % S.length]} × ${P[i % P.length] ?? 'Prinzip wiederholen'} × ${F[i % F.length] ?? 'Form wiederholen'} × ${W[i % W.length] ?? 'Welt wiederholen'}`)
}
