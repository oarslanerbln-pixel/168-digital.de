/** Shared motion helpers. Everything is a pure function of t, so any frame can be rendered alone. */
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const lerp = (a, b, k) => a + (b - a) * k
export const seg = (t, a, b) => clamp((t - a) / (b - a))
export const inOut = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2)
export const out = (k) => 1 - (1 - k) ** 4
export const expo = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k < 0.5 ? 2 ** (20 * k - 10) / 2 : (2 - 2 ** (-20 * k + 10)) / 2)
/** Damped spring; x is seconds since the start. */
export const spring = (x, f = 1.6, d = 6) => (x <= 0 ? 0 : 1 - Math.exp(-d * x) * Math.cos(f * 2 * Math.PI * x))
/** Seeded noise: the same frame always looks the same. */
export const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x) }

export const C = {
  ink: '#1E2030', cream: '#FAF2E8', copper: '#DC9F6B', orange: '#F2691C', mauve: '#A8788A', lilac: '#D9B4CC',
  ochre: '#EDBF55', blue: '#BCDCEB', deep: '#3E86A8', red: '#D3223F', peach: '#F3BBA2',
}

export function el(tag, css = '', html = '', parent = document.getElementById('root')) {
  const e = document.createElement(tag)
  e.style.cssText = css
  e.innerHTML = html
  parent.appendChild(e)
  return e
}

export function clock(words) {
  const pick = (text, n = 1) => {
    const hits = words.filter((w) => w[0] === text)
    if (hits.length < n) throw new Error(`Word "${text}" (#${n}) not spoken`)
    return hits[n - 1]
  }
  return { at: (w, n) => pick(w, n)[1], end: (w, n) => pick(w, n)[2] }
}

/**
 * Burned-in captions, word by word with the voice: most reels are watched muted.
 * A caption never splits a sentence; it stays until the next one starts.
 * The first one is there from frame 0, unspoken words ghosted: the hook has to
 * be readable before anybody has turned the sound on.
 */
export function captions(words, { top = 1290, css = '', color = C.ink, until = Infinity, maxLen = 44, breakAfter = [], start = 0 } = {}) {
  const chunks = []
  let cur = []
  for (const w of words) {
    cur.push(w)
    const len = cur.reduce((s, x) => s + x[0].length + 1, 0)
    if (breakAfter.includes(w[0]) || (/[.?!]$/.test(w[0]) && !/^\d+\.$/.test(w[0])) || (/,$/.test(w[0]) && len > maxLen * 0.6)) { chunks.push(cur); cur = [] }
  }
  if (cur.length) chunks.push(cur)
  const box = el('div', `position:absolute;left:90px;right:150px;top:${top}px;font:700 74px/1.08 Archivo;letter-spacing:-.022em;color:${color};text-wrap:balance;${css}`)
  const nodes = chunks.map((c) => {
    const d = el('div', 'position:absolute;inset:0 0 auto 0;text-wrap:balance', '', box)
    return c.map((w) => {
      const s = el('span', 'display:inline-block;white-space:pre', w[0], d)
      d.append(' ')
      return s
    })
  })
  return (t, col) => {
    if (col) box.style.color = col
    chunks.forEach((c, i) => {
      const from = i ? c[0][1] - 0.05 : start
      const to = Math.min(until, chunks[i + 1] ? chunks[i + 1][0][1] - 0.05 : Infinity)
      nodes[i][0].parentNode.style.display = t >= from && t < to ? 'block' : 'none'
      c.forEach((w, j) => {
        const k = out(seg(t, w[1] - 0.05, w[1] + 0.22))
        nodes[i][j].style.opacity = i ? k : lerp(0.34, 1, k)
        nodes[i][j].style.transform = i ? `translateY(${(1 - k) * 26}px)` : ''
      })
    })
  }
}
