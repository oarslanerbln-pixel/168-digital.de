/**
 * "Kleingedrucktes" – the small print gets the big stage.
 * People distrust a discount until they have found the catch, so the camera
 * does the searching for them: it dives through the asterisk, reads every
 * clause at poster size, and only then returns to the offer.
 */
import { C, clamp, el, expo, inOut, lerp, out, seg, spring } from 'core'
import { endcard } from 'endcard'

const TAU = Math.PI * 2
const W = 1080, H = 1920

/** Six-armed asterisk, centre at 0/0, arm length r. */
const star = (r, w, fill) => [0, 60, 120].map((a) => `<rect x="${-w / 2}" y="${-r}" width="${w}" height="${2 * r}" transform="rotate(${a})" fill="${fill}"/>`).join('')
const txt = (x, y, size, s, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.w ?? 800}" style="font-stretch:${o.st ?? 100}%" letter-spacing="${(o.ls ?? -0.04) * size}" word-spacing="${0.05 * size}" fill="${o.f ?? C.ink}" text-anchor="${o.a ?? 'start'}" ${o.x ?? ''}>${s}</text>`

export default async function scene(tl) {
  const { at, end, brand } = tl
  const svg = el('div', 'position:absolute;inset:0')
  const T = {
    statt: at('statt'), alt: at('129.'), und: at('Und'), stern: at('Sternchen.'), hier: at('Hier'), wir: at('Wir'),
    a: at('Gültig') - 0.12, b: at('Solange') - 0.12, c: at('Nicht') - 0.12, d: at('Mehrwertsteuer') - 0.12, leer: end('drin.') + 0.28, das: at('Das'),
    dafuer: at('Dafür') - 0.12, micro: at('mit', 2) + 0.1, oder: at('Oder'), mikro: at('Mikrodermabrasion.'),
    noch: at('Noch') - 0.12, gern: at('Beantworten'), norm: at('In'), gross: at('normaler'), nura: at('Nura') - 0.15,
  }
  const card = endcard({ brand, t0: T.nura, accent: C.orange, extra: brand.prices[0].terms })
  // Words rise out of a mask line, one after another.
  let clip = 0
  const line = (t, t0, x, y, size, s, o = {}) => {
    const k = out(seg(t, t0, t0 + 0.34)), id = `l${clip++}`
    return `<clipPath id="${id}"><rect x="-200" y="${y - size * 0.98}" width="1500" height="${size * 1.24}"/></clipPath><g clip-path="url(#${id})"><g transform="translate(0 ${(1 - k) * size * 1.15})">${txt(x, y, size, s, o)}</g></g>`
  }
  const clause = (n, fg) => txt(90, 330, 44, `${n} von 4`, { w: 600, ls: -0.01, f: fg })

  return (t) => {
    clip = 0
    let bg = C.cream, h = ''
    if (t < T.a) {
      // The offer, then one continuous dive into its asterisk.
      const SX = 936, SY = 640
      const hunt = inOut(seg(t, T.und - 0.42, T.und + 0.34)) // done before the line appears, or the digits run through it
      const z = Math.exp(lerp(0, Math.log(3.1), hunt)) * Math.exp(lerp(0, Math.log(58), expo(seg(t, T.hier - 0.3, T.hier + 0.75))))
      const pull = clamp((z - 1) / 2.1)
      const fx = lerp(W / 2, SX, pull), fy = lerp(H / 2, SY, pull)
      const drift = (1 - pull) * 0.02 * t
      const tx = lerp(W / 2, W / 2, pull), ty = lerp(H / 2, 830, pull)
      const jig = seg(t, T.stern - 0.1, T.hier - 0.2) * (1 - seg(t, T.hier - 0.3, T.hier))
      h = `<g transform="translate(${tx} ${ty}) scale(${z + drift}) translate(${-fx} ${-fy})">`
      h += txt(60, 1130, 700, '99', { w: 800, st: 88, ls: -0.07 })
      h += txt(810, 1130, 250, '€', { w: 800 })
      h += `<g transform="translate(${SX} ${SY}) rotate(${Math.sin(t * 16) * 9 * jig})">${star(z > 8 ? 62 : 62 + 6 * Math.sin(t * 6) * hunt, 27, C.orange)}</g>`
      const s = out(seg(t, T.statt - 0.05, T.statt + 0.3)), cut = inOut(seg(t, T.alt + 0.45, T.alt + 0.85))
      h += `<g opacity="${lerp(0.34, 1, s)}">${txt(72, 1370, 200, 'statt 129 €', { w: 500, st: 84, ls: -0.045 })}</g>`
      h += `<path d="M392 1318L${lerp(392, 830, cut)} ${lerp(1318, 1290, cut)}" stroke="${C.red}" stroke-width="20" stroke-linecap="round" opacity="${cut > 0 ? 1 : 0}"/>`
      h += '</g>'
      // Spoken lines that belong to the hunt.
      const cap = (s1, a, b, col = C.ink) => (t >= a && t < b ? line(t, a, 90, 1300, 84, s1, { w: 700, f: col, ls: -0.025 }) : '')
      if (hunt > 0.97) h += cap('Und jetzt suchst du', T.und + 0.3, T.hier - 0.32) + (t >= T.stern - 0.05 && t < T.hier - 0.32 ? line(t, T.stern - 0.05, 90, 1396, 84, 'das Sternchen.', { w: 700, ls: -0.025 }) : '')
      if (t > T.hier + 0.35) { h += `<rect width="${W}" height="${H}" fill="${C.orange}" opacity="${seg(t, T.hier + 0.5, T.hier + 0.62)}"/>`; h += line(t, T.hier + 0.4, 90, 900, 150, 'Hier ist es.', { st: 96 }) }
      if (t > T.wir - 0.05) h += line(t, T.wir - 0.05, 90, 1040, 92, 'Wir lesen es zusammen.', { w: 500, st: 84, ls: -0.03 })
    } else if (t < T.b) {
      // 1 – tear-off calendar
      bg = C.orange
      const drop = spring(t - T.a, 1.5, 7), rip = seg(t, at('Dezember.') + 0.1, T.b + 0.1)
      h = clause(1, C.ink)
      h += `<g transform="translate(540 ${lerp(-500, 0, drop)}) rotate(${(1 - drop) * 8 - 2})"><g transform="translate(-370 440)">
        <rect x="18" y="18" width="740" height="800" fill="${C.ink}"/><rect width="740" height="800" fill="${C.cream}"/>
        <rect width="740" height="190" fill="${C.ink}"/>${txt(370, 126, 92, 'DEZEMBER', { a: 'middle', f: C.cream, st: 112, ls: -0.02 })}
        ${txt(355, 660, 520, '31', { a: 'middle', st: 84, ls: -0.07 })}
        <path d="M40 736H700" stroke="${C.ink}" stroke-width="8" stroke-dasharray="4 26" stroke-linecap="round"/>
        <circle cx="180" cy="-4" r="22" fill="${C.ink}"/><circle cx="560" cy="-4" r="22" fill="${C.ink}"/></g></g>`
      h += line(t, at('Gültig') - 0.05, 90, 1430, 108, 'Gültig bis', { w: 700, st: 96 }) + line(t, at('31.') - 0.05, 90, 1546, 108, '31. Dezember.', { w: 700, st: 96 })
    } else if (t < T.c) {
      // 2 – frei or voll. Most slots stay free and one comes back: a wall that
      // fills up would be fake scarcity, in the one reel that promises not to do that.
      bg = C.lilac
      h = clause(2, C.ink)
      for (let i = 0; i < 16; i++) {
        const c = i % 4, r = Math.floor(i / 4), x = 90 + c * 230, y = 430 + r * 200
        const f = Math.cos(clamp((t - T.b - 0.3 - ((i * 7) % 16) * 0.07) * 9, 0, i === 10 ? TAU : [1, 4, 7, 13, 14].includes(i) ? Math.PI : 0))
        const inn = out(seg(t, T.b + i * 0.012, T.b + 0.2 + i * 0.012)), free = f > 0
        h += `<g opacity="${inn}" transform="translate(${x + 105} ${y + 90}) scale(1 ${Math.max(0.03, Math.abs(f))})"><rect x="-100" y="-85" width="200" height="170" fill="${free ? C.cream : C.ink}"/>${txt(0, 22, 66, free ? 'frei' : 'voll', { a: 'middle', w: 700, f: free ? C.ink : C.lilac, ls: -0.03 })}</g>`
      }
      h += line(t, at('Solange') - 0.05, 90, 1430, 108, 'Solange Termine', { w: 700, st: 96 }) + line(t, at('frei') - 0.05, 90, 1546, 108, 'frei sind.', { w: 700, st: 96 })
    } else if (t < T.d) {
      // 3 – two offers that will not go together
      bg = C.blue
      const kk = at('kombinierbar.'), p = t - T.c
      const push = (c) => Math.exp(-(((t - c) / 0.14) ** 2))
      const try1 = push(at('anderen')), try2 = push(at('Aktionen') + 0.1), try3 = push(kk + 0.12)
      const near = Math.max(try1, try2, try3), inn = out(seg(p, 0, 0.4))
      const gap = lerp(620, 268, inn) - near * 66, rot = near * 9
      h = clause(3, C.ink)
      h += `<g transform="translate(${540 - gap} 820) rotate(${-rot})"><circle r="228" fill="${C.orange}"/>${txt(0, 50, 150, '99 €', { a: 'middle', st: 84 })}</g>`
      h += `<g transform="translate(${540 + gap} 820) rotate(${rot})"><rect x="-206" y="-206" width="412" height="412" fill="${C.ink}"/>${txt(0, -6, 88, 'andere', { a: 'middle', f: C.blue, st: 88 })}${txt(0, 84, 88, 'Aktion', { a: 'middle', f: C.blue, st: 88 })}</g>`
      if (near > 0.72) for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.22; h += `<path d="M${540 + Math.cos(a) * 270} ${860 + Math.sin(a) * 270}L${540 + Math.cos(a) * 350} ${860 + Math.sin(a) * 350}" stroke="${C.red}" stroke-width="16" stroke-linecap="round"/>` }
      h += line(t, at('Nicht') - 0.05, 90, 1314, 108, 'Nicht mit', { w: 700, st: 96 }) + line(t, at('anderen') - 0.05, 90, 1430, 108, 'anderen Aktionen', { w: 700, st: 96 }) + line(t, kk - 0.05, 90, 1546, 108, 'kombinierbar.', { w: 700, st: 96 })
    } else if (t < T.leer) {
      // 4 – the tax drops into the counter of the 9
      bg = C.ochre
      const fall = clamp(spring(t - (at('drin.') - 0.28), 2.1, 9), 0, 1.06)
      h = clause(4, C.ink)
      h += `<g>${txt(56, 1130, 860, '9', { st: 100, ls: 0 })}${txt(540, 1130, 860, '9', { st: 100, ls: 0 })}</g>`
      h += `<g transform="translate(${302} ${lerp(150, 745, fall)}) rotate(${(1 - fall) * -14})"><rect x="-86" y="-46" width="172" height="92" rx="46" fill="${C.red}"/>${txt(0, 18, 52, 'MwSt.', { a: 'middle', f: C.cream, w: 700, ls: -0.02 })}</g>`
      h += line(t, at('Mehrwertsteuer') - 0.05, 90, 1430, 108, 'Mehrwertsteuer', { w: 700, st: 96 }) + line(t, end('Mehrwertsteuer') + 0.06, 90, 1546, 108, 'ist drin.', { w: 700, st: 96 })
    } else if (t < T.dafuer) {
      // Silence. A whole screen of nothing left to hide.
      bg = C.cream
      h = t >= T.das - 0.04 ? txt(540, 830, 40, 'Das war alles.', { a: 'middle', w: 600, ls: -0.01 }) : ''
    } else if (t < T.noch) {
      // What you actually get. The lower half is the choice.
      const f = inOut(seg(t, T.oder - 0.02, T.oder + 0.4)), k = out(seg(t, T.dafuer, T.dafuer + 0.4))
      bg = C.deep
      h = `<rect width="${W}" height="${lerp(0, 900, k)}" fill="${C.blue}"/>`
      for (let i = 0; i < 9; i++) { const u = (t * 0.22 + i / 9) % 1; const x = 640 + ((i * 137) % 380), r = 22 + ((i * 53) % 60); h += `<circle cx="${x}" cy="${860 - u * 640}" r="${r * Math.sin(u * Math.PI) * k}" fill="${C.deep}" opacity=".9"/>` }
      h += line(t, at('Aquafacial') - 0.05, 80, 840, 172, 'Aquafacial', { st: 92 })
      h += txt(80, 330, 44, 'Für 99 € gibt es', { w: 600, ls: -0.01 })
      h += `<clipPath id="low"><rect y="900" width="${W}" height="1020"/></clipPath><g clip-path="url(#low)">`
      const panel = (y, col, body) => `<g transform="translate(0 ${y})"><rect y="900" width="${W}" height="1020" fill="${col}"/>${body}</g>`
      let needles = ''
      for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const d = 26 * Math.max(0, Math.sin(t * 9 - i * 0.5)); needles += `<path d="M${110 + i * 78} ${1200 + j * 92 + d}v46" stroke="${C.cream}" stroke-width="9" stroke-linecap="round"/>` }
      let grain = ''
      for (let i = 0; i < 150; i++) { const a = i * 2.39996, r = 13 * Math.sqrt(i), w = Math.sin(t * 6 + i) * 5; grain += `<circle cx="${540 + Math.cos(a) * r * 2.9 + w}" cy="${1310 + Math.sin(a) * r * 0.82}" r="${4 + (i % 4) * 2.4}" fill="${C.ink}"/>` }
      h += panel(0, C.deep, `${t < T.micro - 0.05 && f === 0 ? '' : line(t, T.micro - 0.05, 80, 1090, 140, '+ Microneedling', { st: 74, f: C.cream })}<g opacity="${out(seg(t, T.micro - 0.05, T.micro + 0.3))}">${needles}</g>`)
      if (f > 0) h += panel(1020 * (1 - f), C.orange, `${txt(80, 1000, 60, 'oder', { w: 600, ls: -0.02 })}${line(t, T.mikro - 0.12, 80, 1120, 122, '+ Mikrodermabrasion', { st: 66 })}${grain}`)
      h += '</g>'
    } else if (t < T.nura) {
      // The slider is the joke: "normal" is a decision.
      bg = C.cream
      const g = inOut(seg(t, T.gross - 0.15, T.gross + 0.55)), size = lerp(34, 168, g)
      const X0 = 110, X1 = 970, kx = lerp(X0 + 60, X1 - 130, g)
      h = `<path d="M${X0} 470H${X1}" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M${X0} 470H${kx}" stroke="${C.orange}" stroke-width="22" stroke-linecap="round"/><circle cx="${kx}" cy="470" r="48" fill="${C.orange}"/>`
      h += txt(X0 - 8, 400, 36, 'A', { w: 700 }) + txt(X1 - 66, 400, 104, 'A', { w: 700 })
      if (t < T.norm - 0.12) h += (t >= at('Noch') - 0.05 ? txt(90, 800, 34, 'Noch Fragen?', { w: 600, ls: 0 }) : '') + (t >= T.gern - 0.05 ? txt(90, 850, 34, 'Beantworten wir gern.', { w: 600, ls: 0 }) : '')
      else { const r = ['In normaler', 'Schrift-', 'größe.']; h += r.map((s, i) => txt(90, 800 + i * size * 1.02 + g * 60, size, s, { w: lerp(600, 800, g), st: lerp(100, 92, g), ls: lerp(0, -0.045, g) })).join('') }
    }
    svg.innerHTML = t < T.nura ? `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${h}</svg>` : ''
    card(t)
  }
}
