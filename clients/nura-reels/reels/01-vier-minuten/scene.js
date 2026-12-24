/**
 * "Vier Minuten" – the iris is a clock, and 365 mornings add up to an open mouth.
 * One set of 365 strokes carries the whole argument: calendar -> 24-hour dial ->
 * lips -> dial with a slice handed back. The viewer never has to trust a number
 * they did not see being built.
 */
import { C, captions, clamp, el, expo, inOut, lerp, out, rnd, seg, spring } from 'core'
import { endcard } from 'endcard'

const N = 365
const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`
const TAU = Math.PI * 2

/** One eye, 1080 wide at s=1. lift(i) is the curl of lash i, 0 flat … 1 lifted. */
function eye({ cx, cy, s = 1, o = 1, lift = () => 0, look = [0, 0], hands = null, wedge = 0, flip = 1, lashes = 15, brow = true, iris = C.orange }) {
  const uy = lerp(190, -430, o), ly = lerp(200, 270, o)
  const lidPt = (u) => [lerp(-410, 410, u), 2 * (1 - u) * u * uy]
  const lid = `M-410 0Q0 ${uy} 410 0`
  const id = `e${Math.round(cx)}_${Math.round(cy)}`
  let h = `<g transform="translate(${cx} ${cy}) scale(${s * flip} ${s})"><clipPath id="${id}"><path d="${lid}Q0 ${ly} -410 0Z"/></clipPath>
    <path d="${lid}Q0 ${ly} -410 0Z" fill="#FFFDF8"/><g clip-path="url(#${id})"><g transform="translate(${look[0] * flip} ${look[1] - 40})">
    <circle r="186" fill="${iris}"/>`
  if (hands) {
    for (let i = 0; i < 12; i++) h += `<path d="M0 -${i % 3 ? 158 : 146}V-174" transform="rotate(${i * 30})" stroke="${C.ink}" stroke-width="${i % 3 ? 7 : 11}" stroke-linecap="round"/>`
    if (wedge > 0) { const a = wedge * TAU; h += `<path d="M0 0V-140A140 140 0 0 1 ${P(Math.sin(a) * 140, -Math.cos(a) * 140)}Z" fill="${C.cream}"/>` }
    h += `<circle r="50" fill="${C.ink}"/><path d="M0 0V-84" stroke="${C.ink}" stroke-width="22" stroke-linecap="round" transform="rotate(${hands[0]})"/><path d="M0 0V-134" stroke="${C.ink}" stroke-width="13" stroke-linecap="round" transform="rotate(${hands[1]})"/>`
  } else h += `<circle r="92" fill="${C.ink}"/>`
  h += `<circle cx="${(hands ? 17 : 52) * flip}" cy="${hands ? -17 : -62}" r="${hands ? 12 : 30}" fill="#FFFDF8"/></g><path d="${lid}" stroke="${C.ink}" stroke-opacity=".16" stroke-width="70" fill="none"/></g>`
  for (let i = 0; i < lashes; i++) {
    const u = 0.04 + (0.92 * i) / (lashes - 1), k = (u - 0.5) * 2, L = clamp(lift(i / (lashes - 1)), -0.1, 1.15)
    const [x, y] = lidPt(u)
    const len = lerp(78 + 46 * Math.abs(k), 182 * (1 - 0.14 * k * k), L)
    // Flat lashes stick out and droop; lifted ones leave the lid and curl upwards.
    const open = Math.min(1, o * 1.2)
    const dx = lerp(k * 0.95, k * 0.82, L), dy = lerp(lerp(1, -0.42 + 0.3 * Math.abs(k), open), lerp(0.55, -1, open), L)
    const m = Math.hypot(dx, dy)
    const ex = x + (dx / m) * len, ey = y + (dy / m) * len
    const mx = x + (dx / m) * len * 0.5 + k * lerp(4, 34, L), my = y + (dy / m) * len * 0.5 + lerp(-14, 26, L)
    h += `<path d="M${P(x, y)}Q${P(mx, my)} ${P(ex, ey)}" stroke="${C.ink}" stroke-width="15" fill="none" stroke-linecap="round"/>`
  }
  h += `<path d="${lid}" stroke="${C.ink}" stroke-width="24" fill="none" stroke-linecap="round"/>`
  if (brow) h += `<path d="M-372 ${-330 - o * 34}Q-60 ${-520 - o * 40} 372 ${-372 - o * 20}Q-40 ${-446 - o * 40} -372 ${-330 - o * 34}Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="26" stroke-linejoin="round"/>`
  return h + '</g>'
}

/** Eyelash curler; shut 0 open … 1 clamped. Origin at the clamp. */
function curler(x, y, s, rot, shut) {
  const g = lerp(74, 8, shut), a = lerp(15, 4, shut), m = C.deep
  const st = `fill="none" stroke-linecap="round" stroke-linejoin="round"`
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M-190 ${-g}Q0 ${-g - 92} 190 ${-g}" ${st} stroke="${m}" stroke-width="34"/>
    <path d="M-190 26Q0 -66 190 26" ${st} stroke="${C.ink}" stroke-width="30"/>
    <path d="M-190 ${-g - 10}V210Q-190 250 -150 262L-40 292M190 ${-g - 10}V210Q190 250 150 262L40 292" ${st} stroke="${m}" stroke-width="26"/>
    <g transform="translate(0 300)"><g transform="rotate(${a})"><path d="M0 0V250" ${st} stroke="${m}" stroke-width="30"/><ellipse cy="345" rx="78" ry="98" ${st} stroke="${m}" stroke-width="30"/></g>
    <g transform="rotate(${-a})"><path d="M0 0V250" ${st} stroke="${C.ink}" stroke-width="30"/><ellipse cy="345" rx="78" ry="98" ${st} stroke="${C.ink}" stroke-width="30"/></g><circle r="24" fill="${C.cream}" stroke="${C.ink}" stroke-width="12"/></g></g>`
}

function wand(x, y, rot, s = 1, len = 470) {
  let b = ''
  for (let i = 0; i < 17; i++) b += `<path d="M${-46 + 8 * Math.abs(Math.sin(i))} ${-i * 19}H${46 - 8 * Math.abs(Math.cos(i))}" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/>`
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${b}<path d="M0 -320V150" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><rect x="-54" y="130" width="108" height="${len}" rx="26" fill="${C.red}"/><rect x="-54" y="130" width="108" height="54" fill="${C.ochre}"/></g>`
}

/** Lips as a closed shape around a dark opening. o 0 shut … 1 wide open. */
function mouth(x, y, s, o, fill = C.red) {
  const w = lerp(230, 185, o), h = lerp(10, 215, o), W = w + 76, Hu = h + 66, Hl = h + 96
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M${-W} 0C${-W * 0.72} ${-Hu * 0.72} ${-W * 0.32} ${-Hu * 1.12} 0 ${-Hu * 0.86}C${W * 0.32} ${-Hu * 1.12} ${W * 0.72} ${-Hu * 0.72} ${W} 0C${W * 0.78} ${Hl * 0.86} ${W * 0.4} ${Hl} 0 ${Hl}C${-W * 0.4} ${Hl} ${-W * 0.78} ${Hl * 0.86} ${-W} 0Z" fill="${fill}"/>
    <clipPath id="m${Math.round(x)}"><ellipse rx="${w}" ry="${Math.max(3, h)}"/></clipPath><ellipse rx="${w}" ry="${Math.max(3, h)}" fill="${C.ink}"/><g clip-path="url(#m${Math.round(x)})"><rect x="-120" y="${-h - 8}" width="240" height="${60 * o + 8}" rx="16" fill="#FFFDF8"/><ellipse cy="${h * 0.98}" rx="${w * 0.74}" ry="${h * 0.5}" fill="${C.peach}"/></g></g>`
}

export default async function scene(tl) {
  const { at, end, words, brand } = tl
  const svg = el('div', 'position:absolute;inset:0')
  const cap = captions(words, { until: at('Nura') - 0.15 })
  const T = {
    zange: at('Zange,'), tusche: at('Tusche,'), mund: at('Mund'), warum: at('Warum'), niemand: at('weiß'),
    jahr: at('Aufs'), sind: at('sind'), std: at('24'), ein: at('Ein'), mit: at('Mit'), mund2: at('Mund.'),
    beim: at('Beim'), biegen: at('biegen'), oben: end('oben.'), frei: at('Die'), teil: at('Einen'), was: at('Was'), geht: at('geht'), nura: at('Nura') - 0.15,
  }
  const card = endcard({ brand, t0: T.nura })
  const blink = (t, c, d = 0.13) => 1 - Math.exp(-(((t - c) / (d * 0.55)) ** 2))

  // The 365 strokes: position, angle and length for every state they pass through.
  const cols = 19, gx = 46.5, gy = 47.5
  const grid = (i) => ({ x: 540 + ((i % cols) - (cols - 1) / 2) * gx, y: 300 + Math.floor(i / cols) * gy, a: 0, l: 32, w: 13 })
  const dial = (i, r0 = 210, r1 = 400) => { const a = ((i + 0.5) / N) * TAU, r = (r0 + r1) / 2; return { x: 540 + Math.sin(a) * r, y: 745 - Math.cos(a) * r, a: (a * 180) / Math.PI, l: r1 - r0, w: 6.4 } }
  const lip = (i) => {
    const a = ((i + 0.5) / N) * TAU, c = Math.cos(a)
    const bow = c > 0 ? 1 + 0.16 * Math.exp(-(((Math.abs(a > Math.PI ? a - TAU : a) - 0.42) / 0.26) ** 2)) - 0.1 * Math.exp(-(((a > Math.PI ? a - TAU : a) / 0.16) ** 2)) : 1 - 0.1 * c
    const r0 = 268, r1 = 268 + 122 * bow * (0.56 + 0.44 * Math.abs(c) ** 0.7), r = (r0 + r1) / 2
    return { x: 540 + Math.sin(a) * r * 1.04, y: 800 - Math.cos(a) * r, a: (a * 180) / Math.PI, l: r1 - r0, w: 6.6 }
  }
  const strokes = (f) => { let h = ''; for (let i = 0; i < N; i++) { const s = f(i); if (!s || s.k === 0) continue; const l = (s.l * (s.k ?? 1)) / 2; h += `<path d="M0 ${-l}V${l}" transform="translate(${P(s.x, s.y)}) rotate(${s.a.toFixed(2)})" stroke="${s.c ?? C.orange}" stroke-width="${s.w}"${s.cap ? ' stroke-linecap="round"' : ''}/>` } return h }
  const mix = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), a: lerp(a.a, b.a, k), l: lerp(a.l, b.l, k), w: lerp(a.w, b.w, k) })
  const num = (x, y, size, str, fill = C.ink, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" font-stretch="112%" letter-spacing="${-size * 0.045}" fill="${fill}" ${extra}>${str}</text>`

  return (t) => {
    let bg = C.peach, fg = C.ink, h = ''
    if (t < T.zange) {
      // Hook: the eye is already open and already ticking on frame 0.
      const sweep = inOut(seg(t, 0.15, at('4') + 0.45))
      const s = lerp(1.12, 1, out(seg(t, 0, 0.9)))
      h = eye({ cx: 540, cy: 850, s, o: 1.36 * Math.min(blink(t, 1.1), blink(t, 3.55)), look: [0, 2], hands: [sweep * 2, sweep * 24], wedge: (sweep * 4) / 60, lift: () => 0.04 })
    } else if (t < T.tusche) {
      const k = t - T.zange, shut = clamp(spring(k - 0.1, 2.4, 9))
      bg = C.lilac
      h = eye({ cx: 540, cy: 860, o: 0.82, look: [0, 34 * shut], lift: () => 0.05 + 0.2 * shut })
      h += curler(540, lerp(420, 640, out(seg(k, 0, 0.16))), 1.62, 180, shut)
    } else if (t < T.mund) {
      const k = inOut(seg(t, T.tusche, T.mund + 0.05))
      bg = C.ochre
      h = eye({ cx: 540, cy: 820, o: 0.9, look: [lerp(-60, 60, k), -30], lift: (u) => (u < k ? 0.42 : 0.05) })
      h += wand(lerp(140, 900, k), 790 - Math.sin(k * Math.PI) * 170, lerp(16, -22, k), 0.86)
    } else if (t < T.jahr) {
      // Everyone knows this face from the bathroom mirror.
      const k = out(seg(t, T.mund, T.mund + 0.32)), shrug = seg(t, T.niemand - 0.05, T.niemand + 0.16)
      const side = Math.sin(seg(t, T.niemand - 0.05, end('niemand.') + 0.35) * Math.PI) ** 0.5 || 0
      bg = C.peach
      const o = blink(t, T.warum + 0.45), look = [side * 118, lerp(-54, 0, side)]
      h = `<path d="M0 0H1080V210Q800 300 540 236Q260 300 0 210Z" fill="${C.ink}"/>`
      h += eye({ cx: 292, cy: 560, s: 0.5, o, look, lift: () => 0.35 }) + eye({ cx: 788, cy: 560, s: 0.5, o, look, lift: () => 0.35, flip: -1 })
      h += `<path d="M556 610Q610 740 540 752" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/>`
      h += mouth(540, 990, 0.8, k * (1 + 0.03 * Math.sin(t * 9)))
      h += wand(lerp(1120, 1012, k) + shrug * 46, 590 + Math.sin(t * 5) * 9 * (1 - shrug), -52, 0.62, 700)
    } else if (t < T.ein) {
      // 365 mornings, then the same strokes as one full day.
      bg = C.cream
      const fly = (i) => expo(seg(t, T.sind - 0.1 + (i / N) * 0.35, T.sind + 0.75 + (i / N) * 0.35))
      h = strokes((i) => { const k = seg(t, T.jahr - 0.05 + (i / N) * 0.62, T.jahr + 0.08 + (i / N) * 0.62); return { ...mix(grid(i), dial(i), fly(i)), k: out(k) } })
      const kk = out(seg(t, T.std - 0.05, T.std + 0.3))
      h += `<g opacity="${kk}">${num(540, 742 + 30, 128, '24 h', C.ink, 'text-anchor="middle"')}<text x="540" y="836" font-size="34" font-weight="600" text-anchor="middle" fill="${C.ink}">4 min × 365</text></g>`
      for (let i = 0; i < 24; i++) { const kt = out(seg(t, T.std - 0.2 + i * 0.012, T.std + 0.1 + i * 0.012)); h += `<path d="M0 -${418}V-${418 + 26 * kt}" transform="translate(540 745) rotate(${i * 15})" stroke="${C.ink}" stroke-width="8" opacity="${kt}"/>` }
    } else if (t < T.beim - 0.12) {
      // The day turns out to be a mouth.
      const m = expo(seg(t, T.mit - 0.28, T.mit + 0.34)), pop = clamp(spring(t - T.mit - 0.12, 1.7, 7), 0, 1.2)
      const bob = 1 + 0.018 * Math.sin((t - T.mit) * 8) * m
      const mixc = m > 0.45 ? C.red : C.orange
      bg = m > 0.45 ? C.peach : C.cream
      h = `<g transform="translate(540 800) scale(${bob}) translate(-540 -800)">`
      if (m > 0.3) { const q = seg(m, 0.3, 1); h += `<clipPath id="mm"><ellipse cx="540" cy="${800}" rx="${290 * q}" ry="${280 * q}"/></clipPath><ellipse cx="540" cy="800" rx="${290 * q}" ry="${280 * q}" fill="${C.ink}"/><g clip-path="url(#mm)"><rect x="380" y="510" width="320" height="92" rx="24" fill="#FFFDF8"/><ellipse cx="540" cy="1080" rx="200" ry="130" fill="${C.peach}"/></g>` }
      h += strokes((i) => ({ ...mix(dial(i), lip(i), m), c: mixc, w: lerp(6.4, 7.6, m) })) + '</g>'
      h += `<g opacity="${1 - seg(m, 0, 0.3)}">${num(540, 772, 128, '24 h', C.ink, 'text-anchor="middle"')}<text x="540" y="836" font-size="34" font-weight="600" text-anchor="middle" fill="${C.ink}">4 min × 365</text></g>`
      if (m < 0.5) for (let i = 0; i < 24; i++) h += `<path d="M0 -418V-444" transform="translate(540 745) rotate(${i * 15})" stroke="${C.ink}" stroke-width="8" opacity="${1 - m * 2}"/>`
      const o = blink(t, T.mund2 + 0.62)
      if (pop > 0) for (const f of [1, -1]) h += eye({ cx: 540 - f * 250, cy: lerp(120, 330, pop), s: 0.36, o, look: [0, 40], flip: f, brow: false, lift: () => 0.3 })
    } else if (t < T.frei) {
      // Slow and calm on purpose: this is the only sentence that sells.
      bg = C.blue
      const wave = (u) => spring(t - (T.biegen - 0.15) - Math.abs(u - 0.5) * 1.1, 0.9, 4.2)
      h = `<g transform="translate(540 800) scale(${lerp(1, 1.06, inOut(seg(t, T.beim, T.frei)))}) translate(-540 -800)">${eye({ cx: 540, cy: 830, o: Math.min(blink(t, T.beim + 0.3), 0.94), look: [0, lerp(20, -46, inOut(seg(t, T.biegen, T.oben)))], lift: wave, iris: C.copper })}</g>`
    } else if (t < T.teil - 0.1) {
      // The curler is on leave.
      bg = C.ochre
      const k = t - T.frei, sw = Math.sin(k * 2.6) * 5, rise = out(seg(k, 0, 0.7))
      h = `<circle cx="770" cy="${lerp(760, 520, rise)}" r="190" fill="${C.orange}"/><path d="M0 1130Q270 1080 540 1130T1080 1130V1920H0Z" fill="${C.deep}"/><path d="M0 1215Q270 1165 540 1215T1080 1215V1920H0Z" fill="${C.blue}"/>
        <path d="M120 1240L190 330M960 1240L890 330" stroke="${C.ink}" stroke-width="34" stroke-linecap="round"/>
        <g transform="rotate(${sw} 540 330)"><path d="M190 430Q540 1130 890 430" fill="${C.cream}" stroke="${C.ink}" stroke-width="14" stroke-linejoin="round"/>${[300, 420, 540, 660, 780].map((x) => `<path d="M${x} ${430 + 350 * (1 - ((x - 540) / 350) ** 2) - 6}L${lerp(x, 540, 0.12)} 452" stroke="${C.red}" stroke-width="26"/>`).join('')}
        ${curler(360, 560, 0.86, -74, 0.15)}<path d="M190 430Q540 1130 890 430Q540 960 190 430Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="14" stroke-linejoin="round"/></g>`
      fg = C.ink
    } else if (t < T.was - 0.08) {
      // How big the slice is depends on the person, so it carries no number.
      bg = C.cream
      const k = out(seg(t, T.teil, T.teil + 0.6)), wob = Math.sin((t - T.teil) * 3) * 6 * (1 - 0.5 * k)
      const from = 16, to = 142, mid = ((from + to) / 2 / N) * TAU
      h = strokes((i) => { const s = dial(i, 90, 400), inS = i >= from && i < to; const d = inS ? k * 108 + wob : 0; return { ...s, x: s.x + Math.sin(mid) * d - k * 30, y: s.y - Math.cos(mid) * d, c: inS ? C.deep : C.orange, w: 7.2, k: out(seg(t, T.teil - 0.1, T.teil + 0.15)) } })
    } else if (t < T.nura) {
      bg = C.lilac
      const away = inOut(seg(t, T.geht - 0.12, T.geht + 0.22)), o = Math.min(blink(t, T.was + 0.28), blink(t, T.nura - 0.35, 0.16))
      h = `<path d="M0 0H1080V210Q800 300 540 236Q260 300 0 210Z" fill="${C.ink}"/>`
      for (const f of [1, -1]) h += eye({ cx: 540 - f * 248, cy: 600, s: 0.5, o, look: [away * 150, away * -62], flip: f, lift: () => 1 })
      h += `<path d="M556 650Q610 780 540 792" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/>`
      h += `<path d="M${430 + away * 26} 1000Q540 ${1046 + away * 6} ${650 + away * 40} ${1000 - away * 26}" stroke="${C.red}" stroke-width="42" fill="none" stroke-linecap="round"/>`
    }
    svg.innerHTML = t < T.nura ? `<svg viewBox="0 0 1080 1920" width="1080" height="1920"><rect width="1080" height="1920" fill="${bg}"/>${h}</svg>` : ''
    cap(t, fg)
    card(t)
  }
}
