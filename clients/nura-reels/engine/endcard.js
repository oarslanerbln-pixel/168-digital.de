/**
 * The signature at the end of every reel: the wallpaper of the salon closes
 * over the scene, the camera backs out of the N of the logo, and the stripes
 * settle into the word NURA. The lockup is the studio's own logo (NURA wide and
 * bold, LUXE BEAUTY tracked in copper), the facts come from brand.json.
 *
 * `extra` (offer terms) stays at reading size on purpose: the terms belong to
 * the price, so they may not be the small print. `note` is one bold line under
 * them, for the days that are left.
 */
import { C, clamp, el, inOut, lerp, out, seg } from 'core'

const X = 90, W = 900, SW = 1080, SH = 1920
/** One repeat of the real wallpaper; five of them are exactly one screen. */
const REPEAT = [[0, 100, C.mauve], [100, 22, C.ochre], [122, 94, '#E2C98F']]
let uid = 0

export function endcard({ brand, t0, bg = C.cream, fg = C.ink, accent = bg === C.ink ? C.copper : '#B8763F', extra = '', note = '' }) {
  const id = `ec${uid++}`, top = extra ? 330 : 560, cover = 0.34
  const box = el('div', 'position:absolute;inset:0;display:none')
  const text = (x, y, size, s, o = '') => `<text x="${x}" y="${y}" font-size="${size}" ${o}>${s}</text>`
  const logo = 'font-weight="800" style="font-stretch:125%" letter-spacing="-6"'
  box.innerHTML = `<svg width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}" style="position:absolute;inset:0">
    <defs><mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="${SW}" height="${SH}"><g data-z>${text(X, 0, 300, 'NURA', `${logo} fill="#fff"`)}</g></mask>
    <clipPath id="${id}c">${[0, 1, 2, 3].map(() => '<rect data-c width="0" height="0"/>').join('')}</clipPath></defs>
    <rect data-bg width="${SW}" height="${SH}" fill="${bg}"/>
    <g data-stripes></g>
    <g clip-path="url(#${id}c)">${text(X, 0, 300, 'NURA', `${logo} data-ink fill="${fg}"`)}</g>
    <g data-sub fill="${accent}"></g><g data-info fill="${fg}"></g></svg>`
  const $ = (s) => box.querySelector(s), $$ = (s) => [...box.querySelectorAll(s)]
  box.style.display = 'block'

  // Fit the logo to the text column with the real font metrics.
  const ink = $('[data-ink]'), size = 300 * (W / (ink.getBBox().width - 26)), cap = size * 0.686, base = top + cap
  for (const n of $$('text')) { n.setAttribute('font-size', size); n.setAttribute('y', base); n.setAttribute('x', X - size * 0.066) }
  const cells = [0, 1, 2, 3].map((i) => ink.getExtentOfChar(i))
  const P = [X + size * 0.105, base - cap / 2] // inside the left stem of the N

  // LUXE BEAUTY runs exactly as wide as NURA, by tracking alone.
  const sub = $('[data-sub]'), subSize = 66, subY = base + 122
  sub.innerHTML = [...'LUXE BEAUTY'].map((c) => text(0, subY, subSize, c === ' ' ? '' : c, 'font-weight="600" style="font-stretch:118%"')).join('')
  const glyphs = [...sub.children], wid = glyphs.map((g) => (g.textContent ? g.getComputedTextLength() : 26)), gap = (W - wid.reduce((a, b) => a + b, 0)) / (glyphs.length - 1)
  const pos = wid.map((_, i) => X + wid.slice(0, i).reduce((a, b) => a + b, 0) + gap * i)

  // Facts on a two-column grid, one line to act on.
  const info = $('[data-info]'), y1 = extra ? 1184 : 1040
  const small = 'font-weight="500" letter-spacing="-.3"', R = X + W
  const probe = el('span', 'position:absolute;visibility:hidden;white-space:pre;font:500 41px Archivo;letter-spacing:-.3px')
  const wrap = (max) => extra.split(' ').reduce((l, w) => { probe.textContent = `${l.at(-1)} ${w}`; return probe.offsetWidth > max ? [...l, w] : [...l.slice(0, -1), `${l.at(-1)} ${w}`.trim()] }, [''])
  let max = W; const count = wrap(W).length // narrowest column with the same number of lines: no orphan at the end
  while (max > 400 && wrap(max - 10).length === count) max -= 10
  const rows = wrap(max), [days, ...hours] = brand.hours.split(' ')
  probe.remove()
  info.innerHTML = `<g data-r>${extra ? rows.map((s, i) => text(X, base + 246 + i * 54, 41, s, small)).join('') : ''}${note ? text(X, base + 246 + rows.length * 54 + 34, 53, note, 'font-weight="800" letter-spacing="-1.4"') : ''}</g>
    <rect data-l x="${X}" y="${y1}" height="3" width="0"/>
    <g data-r>${text(X, y1 + 76, 42, brand.street, small)}${text(X, y1 + 130, 42, brand.city, small)}</g>
    <g data-r>${text(R, y1 + 76, 42, days, `${small} text-anchor="end"`)}${text(R, y1 + 130, 42, hours.join(' '), `${small} text-anchor="end"`)}</g>
    <rect data-l x="${X}" y="${y1 + 180}" height="3" width="0"/>
    <g data-r>${text(X, y1 + 278, 42, 'Termin', `font-weight="500" fill="${accent}"`)}${text(R, y1 + 281, 64, brand.web, 'font-weight="700" letter-spacing="-1.6" text-anchor="end"')}</g>
    <rect data-u y="${y1 + 304}" height="6" width="0" fill="${accent}"/>`
  const lines = $$('[data-l]'), blocks = $$('[data-r]'), under = $('[data-u]'), web = blocks[3].lastElementChild.getBBox()
  const stripes = $('[data-stripes]'), zoom = $('[data-z]'), clips = $$('[data-c]'), back = $('[data-bg]')

  return (t) => {
    const p = t - (t0 - cover)
    box.style.display = p > 0 ? 'block' : 'none'
    if (p <= 0) return
    const q = p - cover, open = q > 0
    // 1. The wallpaper closes, strip by strip, from both sides.
    let h = ''
    for (let r = 0; r < 5; r++) REPEAT.forEach(([x, w, c], j) => {
      const i = r * 3 + j, k = open ? 1 : inOut(seg(p, Math.abs(i - 7) * 0.012, Math.abs(i - 7) * 0.012 + 0.24)), len = SH * k
      h += `<rect x="${r * 216 + x - 0.5}" y="${i % 2 ? SH - len : 0}" width="${w + 1}" height="${len}" fill="${c}"/>`
    })
    const z = inOut(seg(q, -0.2, 0.92)), wide = lerp(1.7, 1, z) // the stripes breathe in with the zoom, so nothing ever stands still
    stripes.innerHTML = `<g transform="translate(540 0) scale(${wide} 1) translate(-540 0)">${h}</g>`
    back.setAttribute('opacity', open ? 1 : 0)
    if (open) stripes.setAttribute('mask', `url(#${id}m)`); else stripes.removeAttribute('mask')
    // 2. Back out of the stem of the N until the word stands.
    const s = Math.exp(lerp(Math.log(46), 0, z)), k = 1 - (s - 1) / 45
    zoom.setAttribute('transform', `translate(${lerp(540, P[0], k)} ${lerp(960, P[1], k)}) scale(${s}) translate(${-P[0]} ${-P[1]})`)
    // 3. Ink rises in the letters.
    clips.forEach((c, i) => { const f = out(seg(q, 0.98 + i * 0.07, 1.5 + i * 0.07)), b = cells[i]; c.setAttribute('x', b.x - 4); c.setAttribute('width', b.width + 4); c.setAttribute('y', base + 6 - (cap + 14) * f); c.setAttribute('height', (cap + 14) * f) })
    // 4. LUXE BEAUTY takes its full measure.
    const tr = out(seg(q, 0.84, 1.75))
    glyphs.forEach((g, i) => { const mid = X + W / 2; g.setAttribute('x', lerp(lerp(pos[i], mid, 0.16), pos[i], tr)); g.setAttribute('opacity', clamp(seg(q, 0.86 + Math.abs(i - 5) * 0.03, 1.16 + Math.abs(i - 5) * 0.03))) })
    lines.forEach((l, i) => l.setAttribute('width', W * inOut(seg(q, 1.14 + i * 0.14, 1.8 + i * 0.14))))
    blocks.forEach((b, i) => { const f = out(seg(q, 1.2 + i * 0.09, 1.7 + i * 0.09)); b.setAttribute('opacity', f); b.setAttribute('transform', `translate(0 ${(1 - f) * 22})`) })
    under.setAttribute('x', web.x); under.setAttribute('width', web.width * inOut(seg(q, 1.75, 2.25)))
  }
}
