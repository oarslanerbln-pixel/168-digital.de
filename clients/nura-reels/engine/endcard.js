/**
 * The same last two seconds on every reel: who, where, how. Facts come from
 * brand.json via the timeline. `extra` (offer terms) stays at reading size on
 * purpose: the terms belong to the price, so they may not be the small print.
 */
import { C, el, out, seg } from 'core'

export function endcard({ brand, t0, bg = C.cream, fg = C.ink, accent = C.orange, extra = '' }) {
  const box = el('div', `position:absolute;inset:0;background:${bg};color:${fg};display:none`)
  const rows = [
    `<div style="font:800 158px/.88 Archivo;font-stretch:112%;letter-spacing:-.045em">Nura<br>Luxe<br>Beauty</div>`,
    `<div style="height:14px;background:${accent};width:100%"></div>`,
    `<div style="font:600 50px/1.24 Archivo;letter-spacing:-.012em">${brand.street}<br>${brand.city}<br>${brand.hours}</div>`,
    extra && `<div style="font:500 41px/1.3 Archivo;letter-spacing:-.008em">${extra}</div>`,
    `<div style="font:700 50px/1 Archivo;letter-spacing:-.012em;background:${fg};color:${bg};padding:32px 36px 34px;display:inline-block">Termin: ${brand.web}</div>`,
  ].filter(Boolean)
  const wrap = el('div', `position:absolute;left:90px;right:150px;top:${extra ? 290 : 330}px;display:grid;gap:${extra ? 44 : 52}px`, '', box)
  const n = rows.map((h) => el('div', '', h, wrap))
  return (t) => {
    box.style.display = t >= t0 ? 'block' : 'none'
    if (t < t0) return
    n.forEach((e, i) => {
      const k = out(seg(t, t0 + i * 0.07, t0 + i * 0.07 + 0.45))
      if (i === 1) { e.style.transformOrigin = '0 0'; e.style.transform = `scaleX(${k})` }
      else { e.style.opacity = k; e.style.transform = `translateY(${(1 - k) * 44}px)` }
    })
  }
}
