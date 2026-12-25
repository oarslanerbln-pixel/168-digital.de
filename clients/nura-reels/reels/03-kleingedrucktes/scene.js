/**
 * "Kleingedrucktes" – the small print gets the big stage.
 * People distrust a discount until they have found the catch, so the asterisk
 * itself does the reading: it hides in the price, gets found, and then bounces
 * from word to word like the ball in a sing-along. Every landing on a new clause
 * throws the next colour over the screen.
 *
 * The countdown is real (engine/timing.mjs counts it), so it may be loud. It
 * always shows its dates: a reel is still being watched the day after it was posted.
 */
import { C, clamp, el, expo, inOut, lerp, out, rnd, seg, spring } from 'core'
import { endcard } from 'endcard'

const TAU = Math.PI * 2
const W = 1080, H = 1920

/** Six-armed asterisk, centre at 0/0, arm length r. */
const star = (r, w, fill) => [0, 60, 120].map((a) => `<rect x="${-w / 2}" y="${-r}" width="${w}" height="${2 * r}" transform="rotate(${a})" fill="${fill}"/>`).join('')
const face = (size, o) => `font-size="${size}" font-weight="${o.w ?? 800}" style="font-stretch:${o.st ?? 100}%;white-space:pre" letter-spacing="${(o.ls ?? -0.04) * size}" word-spacing="${0.05 * size}"`
const txt = (x, y, size, s, o = {}) => `<text x="${x}" y="${y}" ${face(size, o)} fill="${o.f ?? C.ink}" text-anchor="${o.a ?? 'start'}">${s}</text>`
/** What a hit leaves behind: 1 at the moment of contact, ringing out within half a second. */
const ring = (q, f = 3.2, d = 8) => (q < 0 ? 0 : Math.exp(-d * q) * Math.cos(f * TAU * q))
/** Squash around a base line. */
const squash = (x, y, k, body, side = 0.7) => `<g transform="translate(${x} ${y}) scale(${1 + k * side} ${1 - k}) translate(${-x} ${-y})">${body}</g>`

const WEEKDAY = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']

export default async function scene(tl) {
  const { at, end, brand, words, days, post } = tl
  const svg = el('div', 'position:absolute;inset:0')
  const probe = el('div', 'position:absolute;visibility:hidden')
  const width = (s, size, o) => { probe.innerHTML = `<svg><text ${face(size, o)}>${s}</text></svg>`; return probe.querySelector('text').getComputedTextLength() }

  /** Lays spoken words out in lines; every word keeps the second it is said. */
  const lay = (first, counts, { y = 1400, size = 108, pitch = 150, max = 900, x = 90, times, ...o } = {}) => {
    o = { w: 700, st: 96, ls: -0.035, ...o }
    let i = words.findIndex((q) => q[0] === first)
    const rows = counts.map((c) => words.slice(i, (i += c)))
    const z = Math.min(size, ...rows.map((r) => (size * max) / width(r.map((q) => q[0]).join(' '), size, o)))
    let nth = 0
    return rows.flatMap((row, r) => row.map((q, j) => {
      const before = row.slice(0, j).map((b) => b[0] + ' ').join('')
      return { s: q[0], x: x + (before ? width(before, z, o) : 0), w: width(q[0], z, o), y: y + r * pitch, size: z, t: times ? times(nth++) : q[1], o }
    }))
  }
  /** A word jumps up when it is said and gives way when the asterisk lands on it. */
  const say = (t, line, f = C.ink) => line.map((w) => {
    const p = t - w.t + 0.07
    if (p <= 0) return ''
    const k = spring(p, 2.3, 12), cx = w.x + w.w / 2
    return `<g transform="translate(${cx} ${w.y + 12 * ring(t - w.t, 3, 9)}) scale(${lerp(0.5, 1, k)} ${k}) translate(${-cx} ${-w.y})">${txt(w.x, w.y, w.size, w.s, { ...w.o, f })}</g>`
  }).join('')
  const top = (w, r, c, more) => ({ t: w.t, x: w.x + w.w / 2, y: w.y - w.size * 0.74, r, c, ...more })

  // ---- the asterisk ------------------------------------------------------
  const body = (x, y, r, rot, k, c) => `<g transform="translate(${x} ${y}) scale(${1 + k * 0.7} ${1 - k}) translate(0 ${-r * 0.92}) rotate(${rot})">${star(r, r * 0.43, c)}</g>`
  /** Hops along keys {t, x, y, r, c}; y is where it touches down. */
  const path = (keys) => (t) => {
    let i = keys.length - 1
    while (i > 0 && t < keys[i].t) i--
    const a = keys[i], b = keys[i + 1], fly = b ? Math.min(b.t - a.t, b.fly ?? 0.56) : 0
    if (!b || t < b.t - fly) return body(a.x, a.y, a.r, Math.sin((t - a.t) * 5) * 5 * seg(t, a.t + 0.2, a.t + 0.6), 0.45 * ring(t - a.t), a.c)
    const p = seg(t, b.t - fly, b.t), h = b.h ?? clamp(fly * fly * 1000, 40, 260)
    const v = Math.abs(1 - 2 * p) // fast at both ends: stretched there, round at the top
    return body(lerp(a.x, b.x, p), lerp(a.y, b.y, p) - h * 4 * p * (1 - p), lerp(a.r, b.r, p), (fly < 0.3 ? 60 : 180) * p, -0.22 * v * clamp(h / 120), b.early ? b.c : a.c)
  }

  const T = {
    statt: at('statt'), alt: at('129.'), und: at('Und'), stern: at('Sternchen.'), hier: at('Hier'), read: at('Hier') + 0.42,
    dez: at('Dezember.'), das: at('Das'), drin: at('drin.') - 0.02, leer: end('drin.') + 0.28, war: at('war') - 0.24,
    micro: at('Microneedling.') - 0.18, oder: at('Oder'), mikro: at('Mikrodermabrasion.'), noch: at('Noch'), gross: at('normaler'), nura: at('Nura') - 0.15,
  }

  // ---- the days that are left --------------------------------------------
  const sheets = Array.from({ length: days }, (_, i) => {
    const d = new Date(Date.parse(`${post}T12:00:00Z`) + i * 864e5), wd = WEEKDAY[d.getUTCDay()]
    return { wd, no: d.getUTCDate(), closed: wd === 'So' } // hours in brand.json: Mo–Sa
  })
  // Steps as wide as the sheets, so that no date disappears behind the next one.
  const S = Math.min(0.31, 940 / (days * 740)), foot = 370 * S
  const step = (i) => ({ x: lerp(84 + foot, 984 - foot, i / (days - 1)), y: lerp(540, 1090, i / (days - 1)) })
  const hopAt = (i) => lerp(at('sind'), at('Tage.'), i / (days - 1)) // same formula as the sounds in reel.json
  const ripAt = (i) => (days > 2 ? lerp(at('Gültig') + 0.2, at('31.') - 0.05, i / (days - 2)) : at('31.') - 0.05)
  const roof = (i) => ({ x: step(i).x, y: step(i).y - 430 * S })
  const zu = sheets[0].closed ? at('zu.') : Infinity, party = sheets[0].closed ? Infinity : at('mitgezählt.') - 0.09 // top of the leap

  // ---- captions -----------------------------------------------------------
  const L = {
    und: lay('Und', [4], { y: 1330, size: 92, max: 800, x: 120 }), stern: lay('das', [2], { y: 1470, size: 92, x: 120 }),
    hier: lay('Hier', [3], { y: 800, size: 168, w: 800, st: 92, times: (i) => T.read + 0.02 + i * 0.07 }), wir: lay('Wir', [3, 1], { y: 1010, size: 138, pitch: 176, w: 500, st: 86 }),
    a: lay('Gültig', [2, 2]), tage: lay('Das', [3, 2]),
    mit: sheets[0].closed ? lay('Sonntag', [2, 4]) : lay('Silvester', [1, 1]),
    b: lay('Solange', [2, 2]), c: lay('Nicht', [2, 2, 1], { y: 1262, pitch: 142 }), d: lay('Mehrwertsteuer', [1, 2]),
  }
  const swim = [...'Aquafacial'].map((c, i, all) => ({ c, x: 80 + (i ? width(all.slice(0, i).join(''), 172, { st: 92 }) : 0) }))
  const digit = width('9', 700, { st: 88, ls: -0.07 }), nine = 60 + digit

  const O = C.orange
  const hop = path([
    { t: T.read - 0.3, x: 820, y: -120, r: 46, c: O }, top(L.hier[2], 46, O, { fly: 0.5, t: T.read + 0.3, h: 0 }), ...L.wir.map((w) => top(w, 40, O)),
    ...L.a.map((w) => top(w, 34, O)),
    ...sheets.map((_, i) => ({ t: hopAt(i), ...roof(i), r: 44, c: O, h: i ? 90 : 240 })),
    ...(sheets[0].closed
      ? [{ t: at('Sonntag') + 0.12, ...roof(0), r: 44, c: O, h: 330 }, { t: zu + 0.3, ...roof(0), r: 44, c: O, h: 150, fly: 0.36 }]
      : [{ t: at('mitgezählt.') + 0.42, ...roof(days - 1), r: 44, c: O, h: 470, fly: 1.06 }]),
    ...L.b.map((w) => top(w, 34, O)), ...L.c.map((w) => top(w, 34, O)), ...L.d.map((w) => top(w, 34, C.cream)),
    { t: T.war, x: 540, y: 772, r: 24, c: O, h: 60, fly: 0.4 },
    { t: at('Dafür'), x: 250, y: 280, r: 44, c: O }, { t: at('Aquafacial'), x: 420, y: 700, r: 44, c: O, h: 60 },
    { t: at('Microneedling.'), x: 560, y: 985, r: 44, c: O }, { t: T.oder + 0.06, x: 170, y: 945, r: 44, c: C.cream, early: true }, { t: T.mikro, x: 600, y: 1025, r: 44, c: C.cream },
    { t: T.noch, x: 170, y: 527, r: 62, c: O },
  ])
  const hide = path([
    { t: -1, x: 936, y: 698, r: 62, c: C.cream }, { t: T.statt + 0.12, x: 936, y: 698, r: 62, c: C.cream, h: 130 },
    { t: T.und + 0.24, x: nine + digit * 0.47, y: 862, r: 62, c: C.cream, h: 330 }, { t: T.stern + 0.12, x: 936, y: 698, r: 62, c: C.cream, h: 170, fly: 0.34 },
  ])

  // ---- acts -----------------------------------------------------------------
  const clause = (t, n, t0) => txt(90, 330, 44, `${n} von 4`, { w: 600, ls: -0.01 }) + [1, 2, 3, 4].map((i) => {
    const k = i === n ? spring(t - t0 - 0.1, 2.2, 7) : 1
    return `<g transform="translate(${760 + i * 56} 315) rotate(${i === n ? 180 * k : 0}) scale(${k})" opacity="${i <= n ? 1 : 0.22}">${star(21, 9, C.ink)}</g>`
  }).join('')

  const badge = (t, look, gone) => {
    const pts = Array.from({ length: 36 }, (_, i) => { const r = i % 2 ? 178 : 206, a = (i / 36) * TAU; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}` }).join(' ')
    const beat = 0.09 * (ring(t - 0.12) + ring(t - T.alt - 0.45))
    return `<g transform="translate(${lerp(296, 262, look)} ${lerp(436, 416, look)}) scale(${(1 + beat) * lerp(1, 0.84, look) * gone})"><g transform="rotate(${t * 14})"><polygon points="${pts}" fill="${C.ink}"/></g><g transform="rotate(${-9 + 3 * Math.sin(t * 5.4)})">
      ${txt(0, -58, 60, 'noch', { a: 'middle', w: 600, f: C.cream, ls: -0.02 })}${txt(0, 44, 116, `${days} Tage`, { a: 'middle', f: C.ochre, st: 88 })}${txt(0, 106, 52, 'bis 31.12.', { a: 'middle', w: 600, f: C.cream, ls: -0.02 })}</g></g>`
  }

  function offer(t) {
    // The price, the hunt for its asterisk, and the dive through it.
    const look = inOut(seg(t, T.und - 0.25, T.und + 0.4)), dive = expo(seg(t, T.hier - 0.3, T.hier + 0.5)), aim = inOut(seg(t, T.hier - 0.3, T.hier + 0.02))
    const z = lerp(1 + 0.012 * t, 1.42, look) * Math.exp(Math.log(130) * dive)
    const fx = lerp(lerp(540, 640, look), 936, aim), fy = lerp(lerp(960, 840, look), 641, aim), sx = 540, sy = lerp(lerp(960, 800, look), 860, aim)
    const hidden = t > T.und + 0.05 && t < T.stern - 0.1
    const cut = inOut(seg(t, T.alt + 0.42, T.alt + 0.72))
    const nudge = hidden ? 0.05 * ring(t - T.und - 0.24) : 0
    let h = `<g transform="translate(${sx} ${sy}) scale(${z}) translate(${-fx} ${-fy})">`
    if (hidden) h += hide(t)
    h += squash(60 + digit / 2, 1130, 0.15 * ring(t - at('99')), txt(60, 1130, 700, '9', { st: 88 }))
    h += squash(nine + digit / 2, 1130, 0.15 * ring(t - at('99') - 0.16) + nudge, txt(nine, 1130, 700, '9', { st: 88 }))
    h += squash(890, 1130, 0.22 * ring(t - at('Euro')), txt(810, 1130, 250, '€'))
    h += `<g transform="translate(0 ${520 * look})">` // the old price leaves, the captions need its place
    h += squash(450, 1370, 0.25 * ring(t - T.statt), txt(72, 1370, 200, 'statt 129 €', { w: 600, st: 84, ls: -0.045 }))
    if (cut) h += `<path d="M392 1322L${lerp(392, 836, cut)} ${lerp(1322, 1284, cut)}" stroke="${C.cream}" stroke-width="24" stroke-linecap="round"/>`
    h += '</g>'
    if (!hidden) h += hide(t)
    const gone = 1 - seg(t, T.hier - 0.24, T.hier - 0.08)
    h += '</g>' + badge(t, look, gone) // the sticker is on the lens, not on the price: it stays while the camera hunts
    const tag = (line, t0, w, rot) => (t < t0 || !gone ? '' : `<g transform="translate(90 ${line[0].y}) rotate(${rot}) scale(${gone * spring(t - t0, 2, 10)}) translate(-90 ${-line[0].y})"><rect x="90" y="${line[0].y - 98}" width="${w}" height="130" fill="${C.cream}"/>${say(t, line)}</g>`)
    const right = (line) => { const w = line.at(-1); return w.x + w.w - 60 }
    h += tag(L.und, T.und + 0.02, right(L.und), -2) + tag(L.stern, at('das') - 0.04, right(L.stern), 1.5)
    return h + `<rect x="-60" y="-60" width="1200" height="2040" fill="${C.cream}" opacity="${seg(t, T.hier + 0.3, T.hier + 0.42)}"/>`
  }

  const read = (t) => say(t, L.hier) + say(t, L.wir)

  /** One calendar sheet around its centre. Big on the block, small on the stairs, so the weekday carries the header. */
  const sheet = (s, { x, y, k, rot = 0, on = 0, flip = 1 }) => {
    const shut = flip < 0
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k * Math.max(0.03, Math.abs(flip))} ${k})"><rect x="-346" y="-406" width="740" height="860" fill="${C.ink}"/><rect x="-370" y="-430" width="740" height="860" fill="${shut ? C.ink : C.cream}"/>
      <rect x="-370" y="-430" width="740" height="240" fill="${on ? O : C.ink}"/>${txt(0, -248, 190, s.wd, { a: 'middle', f: on ? C.ink : C.cream, ls: -0.02 })}
      ${shut ? txt(0, 230, 420, 'zu', { a: 'middle', f: C.cream, st: 100 }) : txt(-14, 226, 500, s.no, { a: 'middle', st: 88, ls: -0.06 }) + txt(0, 366, 100, 'Dezember', { a: 'middle', w: 600, ls: -0.02 })}
      <circle cx="-190" cy="-434" r="24" fill="${C.lilac}"/><circle cx="190" cy="-434" r="24" fill="${C.lilac}"/></g>`
  }
  function calendar(t) {
    // The block loses its days down to the 31st, then lays them out as stairs to be counted.
    const t0 = at('Gültig') - 0.04, land = spring(t - t0, 1.6, 8), fan = T.das - 0.34, block = { x: 540, y: 760 }
    let h = clause(t, 1, t0), front = ''
    for (let i = days - 1; i >= 0; i--) {
      const s = sheets[i], last = i === days - 1, back = seg(t, fan + i * 0.05, fan + 0.36 + i * 0.05), to = step(i)
      const seen = hopAt(i), on = t >= seen, dip = 26 * ring(t - seen, 3, 8) + (last && t > party ? 30 * ring(t - party - 0.51, 3, 7) : 0)
      const flip = i === 0 && t > zu - 0.06 ? Math.cos(Math.PI * inOut(seg(t, zu - 0.06, zu + 0.22))) : 1
      const tilt = (i % 2 ? 2.5 : -2.5) + 5 * ring(t - seen, 2.4, 6) + (i === 0 && t > zu ? 9 * ring(t - zu - 0.1, 2, 4) : 0)
      if (back > 0) {
        const k = last ? inOut(back) : out(back), from = last ? block : { x: i % 2 ? 1400 : -320, y: to.y - 260 }
        front = sheet(s, { x: lerp(from.x, to.x, k), y: lerp(from.y, to.y, k) + dip, k: lerp(last ? 0.88 : S * 1.3, S, k), rot: lerp(last ? -2 : i % 2 ? 60 : -60, tilt, k), on, flip }) + front
        continue
      }
      const p = last ? 0 : t - ripAt(i), dir = i % 2 ? 1 : -1
      if (p > 0.7) continue
      if (p <= 0 && i > 1 && t < ripAt(i - 2)) continue // covered anyway
      const away = p > 0 ? { x: block.x + dir * (260 * p + 2300 * p * p), y: block.y - 900 * p + 2300 * p * p, rot: dir * 190 * p } : { x: block.x, y: lerp(-520, block.y, land), rot: -2 + (1 - land) * 10 + (i % 2 ? 1.2 : 0) + 3 * ring(t - ripAt(i - 1), 3, 9) }
      h += sheet(s, { ...away, k: 0.88 })
    }
    h += front
    const count = sheets.filter((_, i) => t >= hopAt(i)).length
    if (count) h += squash(230, 1236, 0.24 * ring(t - hopAt(count - 1)), txt(80, 1236, 500, count, { st: 92, ls: -0.05 }))
    if (t > party) for (let i = 0; i < 42; i++) {
      // New Year's Eve counts too. Rockets only where the date has earned them.
      const q = t - party, a = (i / 42) * TAU + rnd(i) * 0.3, v = 330 + 330 * rnd(i, 2), r = v * (1 - Math.exp(-3.4 * q)), len = 70 * Math.exp(-2.2 * q)
      const cx = roof(days - 1).x, cy = roof(days - 1).y - 500 + 260 * q * q, c = [O, C.red, C.cream, C.ink, C.ochre][i % 5]
      h += `<path d="M${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}l${Math.cos(a) * len} ${Math.sin(a) * len}" stroke="${c}" stroke-width="17" stroke-linecap="round" opacity="${1 - seg(q, 0.75, 1.2)}"/>`
    }
    const mit = L.mit[0].t - 0.07
    return h + (t < T.das - 0.07 ? say(t, L.a) : t < mit ? say(t, L.tage) : say(t, L.mit))
  }

  function slots(t) {
    // Frei or voll. Most slots stay free and one comes back: a wall that fills
    // up would be fake scarcity, in the one reel that promises not to do that.
    const t0 = at('Solange') - 0.04
    let h = clause(t, 2, t0)
    for (let i = 0; i < 16; i++) {
      const c = i % 4, r = Math.floor(i / 4), x = 195 + c * 230, y = 505 + r * 196, turn = t - t0 - 0.34 - ((i * 7) % 16) * 0.055
      const f = Math.cos(clamp(turn * 10, 0, i === 10 ? TAU : [1, 4, 7, 13, 14].includes(i) ? Math.PI : 0)), free = f > 0
      const k = spring(t - t0 - (c + r) * 0.035, 2, 9), wave = 9 * Math.sin(t * 7 - (c + r) * 0.8)
      h += `<g transform="translate(${x} ${y + wave}) rotate(${(1 - k) * 25}) scale(${k} ${k * Math.max(0.03, Math.abs(f))})"><rect x="-102" y="-84" width="204" height="168" fill="${free ? C.cream : C.ink}"/>${txt(0, 22, 68, free ? 'frei' : 'voll', { a: 'middle', w: 700, f: free ? C.ink : C.blue, ls: -0.03 })}</g>`
    }
    return h + say(t, L.b)
  }

  function clash(t) {
    // Two offers that will not go together, whatever the run-up.
    const t0 = at('Nicht') - 0.04, hits = [at('anderen') + 0.04, at('Aktionen') + 0.14, at('kombinierbar.') + 0.1], [, , ko] = hits
    const push = (c, a, b) => Math.exp(-(((t - c) / (t < c ? a : b)) ** 2)), near = Math.max(push(hits[0], 0.11, 0.16), push(hits[1], 0.13, 0.18), push(ko, 0.16, 0.2))
    const inn = spring(t - t0, 1.5, 8), gap = lerp(760, 300, inn) - near * 96, q = Math.max(0, t - ko), calm = spring(q, 1.4, 6)
    const cx = t < ko ? 540 - gap : lerp(540 - 204, 540, calm), bx = t < ko ? 540 + gap : 540 + 204 + 1500 * q, by = t < ko ? 770 : 770 - 700 * q + 1500 * q * q
    let h = clause(t, 3, t0)
    const k = t < ko ? near * 0.24 : 0.24 * ring(q, 2.6, 6)
    h += `<g transform="translate(${bx} ${by}) rotate(${t < ko ? near * 10 : 10 + 330 * q}) scale(${1 - (t < ko ? near * 0.16 : 0)} ${1 + (t < ko ? near * 0.07 : 0)})"><rect x="-206" y="-206" width="412" height="412" fill="${C.ink}"/>${txt(0, -6, 92, 'andere', { a: 'middle', f: C.ochre, st: 88 })}${txt(0, 88, 92, 'Aktion', { a: 'middle', f: C.ochre, st: 88 })}</g>`
    h += `<g transform="translate(${cx} 770) rotate(${-near * 8}) scale(${1 - k} ${1 + k * 0.6})"><circle r="232" fill="${O}"/>${txt(0, 54, 158, '99 €', { a: 'middle', st: 84 })}</g>`
    for (const [i, c] of hits.entries()) {
      const u = t - c
      if (u > 0 && u < 0.34) for (let j = 0; j < 11; j++) { const a = -Math.PI / 2 + (j - 5) * 0.27, r = 170 + (i === 2 ? 640 : 420) * out(u / 0.34), len = 110 * (1 - u / 0.34); h += `<path d="M${540 + Math.cos(a) * r} ${800 + Math.sin(a) * r}l${Math.cos(a) * len} ${Math.sin(a) * len}" stroke="${C.red}" stroke-width="18" stroke-linecap="round"/>` }
    }
    return h + say(t, L.c)
  }

  function tax(t) {
    // The tax drops into the counter of the 9, and the price does not change.
    const t0 = at('Mehrwertsteuer') - 0.04, p = seg(t, T.drin - 0.46, T.drin), q = t - T.drin
    const y = q < 0 ? lerp(-140, 742, p * p) : 742 - 46 * Math.abs(Math.sin(q * 11)) * Math.exp(-6 * q)
    const big = (x, d) => squash(x + 230, 1130, 0.2 * ring(t - t0 - d, 2.6, 7) + 0.13 * ring(q - d * 0.5, 3, 7), txt(x, 1130, 860, '9', { ls: 0 }))
    return clause(t, 4, t0) + big(56, 0) + big(540, 0.07) + (p > 0 ? `<g transform="translate(302 ${y}) rotate(${q < 0 ? -40 + 34 * p : -6 * ring(q, 2.4, 6)})"><rect x="-90" y="-48" width="180" height="96" rx="48" fill="${C.cream}"/>${txt(0, 19, 55, 'MwSt.', { a: 'middle', w: 700, ls: -0.02 })}</g>` : '') + say(t, L.d)
  }

  // Silence. A whole screen of nothing left to hide.
  const nothing = (t) => (t >= T.war - 0.04 ? txt(540, 830, 40, 'Das war alles.', { a: 'middle', w: 600, ls: -0.01 }) : '')

  function treat(t) {
    // What you actually get. The lower half is the choice.
    const f = inOut(seg(t, T.oder - 0.06, T.oder + 0.32))
    let h = ''
    for (let i = 0; i < 15; i++) { const u = (t * (0.3 + 0.2 * rnd(i)) + i / 15) % 1, r = 20 + 74 * rnd(i, 3); h += `<circle cx="${70 + 940 * rnd(i, 4) + 26 * Math.sin(t * 3 + i)}" cy="${930 - u * 800}" r="${r * Math.sin(u * Math.PI)}" fill="${i % 3 ? C.deep : C.cream}" opacity="${i % 3 ? 0.55 : 0.9}"/>` }
    h += txt(90, 400, 60, 'Für 99 € gibt es', { w: 700, ls: -0.02 })
    swim.forEach(({ c, x }, i) => { const k = spring(t - at('Aquafacial') + 0.08 - i * 0.03, 2, 8); if (k) h += `<g transform="translate(${x} ${840 + 260 * (1 - k) + 13 * Math.sin(t * 6 - i * 0.75) + 14 * ring(t - at('Aquafacial') - i * 0.02)}) rotate(${4 * Math.sin(t * 6 - i * 0.75)})">${txt(0, 0, 172, c, { st: 92 })}</g>` })
    const panel = (y, col, inner) => `<g transform="translate(0 ${y})"><rect x="-60" y="900" width="1200" height="1100" fill="${col}"/>${inner}</g>`
    const name = (s, x, y, size, st, t1, f1) => { const k = spring(t - t1, 2.1, 10); return k ? `<g transform="translate(${x} ${y}) scale(${lerp(0.6, 1, k)} ${k})">${txt(0, 0, size, s, { st, f: f1 })}</g>` : '' }
    let needles = '', grain = ''
    for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) { const d = 44 * Math.max(0, Math.sin(t * 13 - i * 0.55 - j * 0.9)); needles += `<path d="M${110 + i * 78} ${1180 + j * 100 + d}v54" stroke="${j % 2 ? C.ochre : C.cream}" stroke-width="15" stroke-linecap="round"/>` }
    for (let i = 0; i < 190; i++) { const a = i * 2.39996 + t * (1.6 - i * 0.004), r = 13 * Math.sqrt(i); grain += `<circle cx="${540 + Math.cos(a) * r * 2.5}" cy="${1340 + Math.sin(a) * r * 1.02}" r="${4 + (i % 4) * 2.8}" fill="${i % 5 ? C.ink : C.cream}"/>` }
    h += '<clipPath id="low"><rect x="-60" y="900" width="1200" height="1100"/></clipPath><g clip-path="url(#low)">'
    h += panel(0, C.deep, name('+ Microneedling', 80, 1100, 140, 74, T.micro, C.cream) + `<g opacity="${seg(t, T.micro, T.micro + 0.15)}">${needles}</g>`)
    if (f > 0) h += panel(1060 * (1 - f), O, txt(80, 1010, 72, 'oder', { w: 700, ls: -0.02 }) + name('+ Mikrodermabrasion', 80, 1130, 122, 66, T.mikro - 0.14, C.ink) + grain)
    return h + '</g>'
  }

  function slider(t) {
    // The slider is the joke: "normal" is a decision. The asterisk pushes it.
    const g = spring(t - T.gross + 0.12, 1.15, 6), size = lerp(36, 164, g), kx = lerp(170, 840, g)
    let h = `<path d="M110 470H970" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M110 470H${kx}" stroke="${O}" stroke-width="24" stroke-linecap="round"/>`
    h += txt(102, 370, 36, 'A', { w: 700 }) + txt(904, 370, 104 + 30 * ring(t - T.gross - 0.2) * (t > T.gross + 0.2 ? 1 : 0), 'A', { w: 700 })
    const small = lay('Noch', [2, 3], { y: 790, size: 38, pitch: 54, w: 600, st: 100, ls: 0 })
    if (t < at('In') - 0.12) h += say(t, small)
    else h += ['In normaler', 'Schrift-', 'größe.'].map((s, i) => txt(90, 800 + i * size * 1.02 + g * 60, size, s, { w: lerp(600, 800, clamp(g)), st: lerp(100, 92, g), ls: lerp(0, -0.045, g) })).join('')
    return h + (t >= T.noch ? body(kx, 527, 62, 540 * g + (g ? 0 : 6 * Math.sin(t * 5)), 0.4 * ring(t - T.noch), O) : '')
  }

  const touch = (w) => ({ x: w.x + w.w / 2, y: w.y - w.size * 0.7 })
  const acts = [
    { t: -9, bg: O, draw: offer },
    { t: T.read, bg: C.cream, draw: read },
    { t: at('Gültig') - 0.02, bg: C.lilac, draw: calendar, hit: touch(L.a[0]), deco: [930, 470] },
    { t: at('Solange') - 0.02, bg: C.blue, draw: slots, hit: touch(L.b[0]), deco: [120, 1300] },
    { t: at('Nicht') - 0.02, bg: C.ochre, draw: clash, hit: touch(L.c[0]), deco: [980, 1240] },
    { t: at('Mehrwertsteuer') - 0.02, bg: O, draw: tax, hit: touch(L.d[0]), deco: [160, 420] },
    { t: T.leer, bg: C.cream, draw: nothing },
    { t: at('Dafür') - 0.02, bg: C.blue, draw: treat, hit: { x: 250, y: 280 } },
    { t: T.noch - 0.02, bg: C.cream, draw: slider, hit: { x: 170, y: 500 } },
  ]
  const paint = (a, t) => `<rect x="-60" y="-60" width="1200" height="2040" fill="${a.bg}"/>${a.deco ? `<g opacity=".07" transform="translate(${a.deco}) rotate(${t * 22})">${star(720, 250, C.ink)}</g>` : ''}${a.draw(t)}`

  const [first] = sheets
  const card = endcard({ brand, t0: T.nura, extra: brand.prices[0].terms, note: `Noch ${days} Tage: ${first.no}. bis 31. Dezember` })

  return (t) => {
    if (t < T.nura) {
      let i = acts.length - 1
      while (t < acts[i].t) i--
      const a = acts[i], p = a.hit ? seg(t, a.t, a.t + 0.3) : 1, jolt = a.hit ? 16 * ring(t - a.t, 5, 9) : 0
      let h = p < 1 ? paint(acts[i - 1], t) : ''
      // The landing throws the next colour over the screen.
      h += p < 1 ? `<clipPath id="wipe"><circle cx="${a.hit.x}" cy="${a.hit.y}" r="${2100 * p ** 1.5}"/></clipPath><g clip-path="url(#wipe)">${paint(a, t)}</g>` : paint(a, t)
      if (t >= T.read && t < T.noch) h += hop(t)
      svg.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><g transform="translate(0 ${jolt})">${h}</g></svg>`
    } else svg.innerHTML = ''
    card(t)
  }
}
