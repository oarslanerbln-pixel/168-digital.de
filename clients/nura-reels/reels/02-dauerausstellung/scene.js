/**
 * "Dauerausstellung" – the bathroom cabinet is the museum.
 * Behind the mirror doors every shelf is a lit niche, as for a statue. The
 * tour follows the voice clockwise: left, next to it, below, and the free one.
 * Then the doors close and the mirror shows the only thing worth adding: the
 * orange chair of the salon, where somebody looks at the skin first.
 */
import * as THREE from 'three'
import { C, captions, clamp, el, inOut, lerp, out, seg, spring } from 'core'
import { endcard } from 'endcard'
import { film, glass, studio } from 'film'

const V = (x, y, z) => new THREE.Vector3(x, y, z)
const TAU = Math.PI * 2
const R = 0.46, HS = 0.72                         // niche: radius, height of the straight part
const COL = [-0.53, 0.53], ROW = [0.62, 2.42]     // niche centres, niche floors
const DW = 1.15, DZ = 0.27, DTOP = 3.76           // door width, door plane, cabinet top

const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t }
const STRETCH = { 62: 'extra-condensed', 75: 'condensed', 100: 'normal', 112: 'semi-expanded', 125: 'expanded' }
function type(g, s, x, y, size, { w = 800, st = 100, f = C.ink, ls = -0.03, a = 'left', max } = {}) {
  g.fillStyle = f; g.textAlign = a; g.letterSpacing = `${ls * size}px`; g.fontStretch = STRETCH[st]; g.font = `${w} ${size}px Archivo`
  const k = max ? Math.min(1, max / g.measureText(s).width) : 1
  g.save(); g.translate(x, y); g.scale(k, 1); g.fillText(s, 0, 0); g.restore()
}
const lathe = (pts, n = 72) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(x, 0.0001), y)), n)
/** Cylinder profile with rounded edges. */
const pill = (r, h, e, y = 0, n = 6) => { const p = [[0, y]]; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * (Math.PI / 2); p.push([r - e + Math.cos(a) * e, y + e + Math.sin(a) * e]) } for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); p.push([r - e + Math.cos(a) * e, y + h - e + Math.sin(a) * e]) } return [...p, [0, y + h]] }
const curve = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(lerp(a, b, i / n)))

/** Half cylinder with a quarter sphere on top, open to the front. */
function apse(nu = 56) {
  const rows = [...curve(0, HS, 6, (y) => [R, y]), ...curve(0, Math.PI / 2, 20, (a) => [R * Math.cos(a), HS + R * Math.sin(a)]).slice(1)]
  const pos = [], nor = [], idx = []
  rows.forEach(([rad, y]) => { for (let i = 0; i <= nu; i++) { const a = (i / nu) * Math.PI, x = -Math.cos(a), z = -Math.sin(a), up = Math.max(0, (y - HS) / R), flat = Math.sqrt(1 - up * up); pos.push(x * rad, y, z * rad); nor.push(-x * flat, -up, -z * flat) } })
  for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, a + 1, b, a + 1, b + 1, b) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g
}

export default async function scene(tl) {
  const { at, end, words, brand } = tl
  const canvas = el('canvas', 'position:absolute;inset:0;width:1080px;height:1920px')
  const cine = film(canvas, { samples: 12 }), r = cine.renderer, env = studio(r)
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...o })
  const phys = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, ...o })
  const add = (geo, mat, parent, pos = [0, 0, 0], cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m }
  const box = (w, h, d, mat, parent, pos, cast) => add(new THREE.BoxGeometry(w, h, d), mat, parent, pos, cast)
  const noise = (() => { const t = tex(256, 256, (g, w, h) => { const d = g.createImageData(w, h); let s = 7; for (let i = 0; i < w * h; i++) { s = (s * 16807) % 2147483647; const v = 90 + (s % 130); d.data.set([v, v, v, 255], i * 4) } g.putImageData(d, 0, 0) }); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t })()
  const wallpaper = (n) => { const t = tex(864, 16, (g, w, h) => { g.fillStyle = C.mauve; g.fillRect(0, 0, 400, h); g.fillStyle = C.ochre; g.fillRect(400, 0, 88, h); g.fillStyle = '#E2C98F'; g.fillRect(488, 0, 376, h) }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(n, 1); return t }
  const copper = std('#D9935C', { metalness: 1, roughness: 0.24 }), gold = std('#E8B04A', { metalness: 1, roughness: 0.2 })
  const lacquer = phys('#1B1D2F', { roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.55 })
  const stone = phys('#F1E6D8', { roughness: 0.4, clearcoat: 0.25, envMapIntensity: 0.7 })
  const black = phys('#15151D', { roughness: 0.3, clearcoat: 0.5 })

  /** Two shadow lights only: a key, and a fill that wanders over the whole front hemisphere sample by sample. */
  function rig(s, w, h, cy, size, key = 2.6, fill = 1.5) {
    const mk = (color, k) => { const L = new THREE.DirectionalLight(color, k); L.castShadow = true; L.shadow.mapSize.set(size, size); Object.assign(L.shadow.camera, { left: -w, right: w, top: h, bottom: -h, near: 0.5, far: 24 }); L.shadow.bias = -0.0006; L.shadow.normalBias = 0.012; L.shadow.radius = 2; L.target.position.set(0, cy, 0); s.add(L, L.target); return L }
    const K = mk('#FFEBD0', key), F = mk('#EAF0FF', fill)
    return (u, v, dir = [-0.5, 0.95, 1.25], kk = 1, fk = 1, kc) => {
      K.position.set(dir[0] * 9 + (u - 0.5) * 2.1, cy + dir[1] * 9 + (v - 0.5) * 2.1, dir[2] * 9); K.intensity = key * kk; if (kc) K.color.set(kc)
      const a = u * TAU, e = Math.sqrt(v) * 0.94; F.position.set(Math.cos(a) * e * 11, cy + (Math.sin(a) * e * 0.8 + 0.22) * 11, Math.sqrt(1 - e * e) * 11 + 1.5); F.intensity = fill * fk
    }
  }

  // ---------------------------------------------------------------- cabinet
  const s = new THREE.Scene(); s.background = new THREE.Color('#2a2024'); s.environment = env; s.environmentIntensity = 0.42
  const light = rig(s, 2.6, 3.4, 1.9, 2048)
  add(new THREE.PlaneGeometry(9, 9), std('#fff', { map: wallpaper(10), roughness: 0.95, envMapIntensity: 0.5 }), s, [0.14, 2, -0.62], false)
  box(9, 0.16, 1.5, stone, s, [0, -0.46, -0.1]); box(9, 2, 0.1, std('#E9DCCB'), s, [0, -1.5, 0.3], false)

  const front = new THREE.Shape([[-1.12, -0.02], [1.12, -0.02], [1.12, DTOP], [-1.12, DTOP]].map(([x, y]) => new THREE.Vector2(x, y)))
  for (const y of ROW) for (const x of COL) { const h = new THREE.Path(); h.moveTo(x - R, y); h.lineTo(x + R, y); h.lineTo(x + R, y + HS); h.absarc(x, y + HS, R, 0, Math.PI, false); h.lineTo(x - R, y); front.holes.push(h) }
  add(new THREE.ExtrudeGeometry(front, { depth: 0.04, bevelEnabled: false, curveSegments: 40 }), lacquer, s, [0, 0, -0.04])
  for (const x of [-1.14, 1.14]) box(0.045, DTOP + 0.04, 0.86, lacquer, s, [x, DTOP / 2 - 0.01, -0.18]); for (const y of [-0.03, DTOP]) box(2.32, 0.045, 0.86, lacquer, s, [0, y, -0.18])
  const shell = apse(), lampGlow = []
  const niches = [[0, 1, '#2C7391'], [1, 1, '#CDA0BE'], [1, 0, '#A3203A'], [0, 0, '#E5AC36']].map(([c, w, color], i) => {
    const g = new THREE.Group(); g.position.set(COL[c], ROW[w], 0); s.add(g)
    add(shell, std(color, { roughness: 0.88, side: THREE.DoubleSide, envMapIntensity: 0.6 }), g, [0, 0, 0], false)
    const rim = [...curve(0, HS, 4, (y) => V(-R, y, 0.006)), ...curve(Math.PI, 0, 28, (a) => V(Math.cos(a) * R, HS + Math.sin(a) * R, 0.006)).slice(1), ...curve(HS, 0, 4, (y) => V(R, y, 0.006)).slice(1)]
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim, false, 'centripetal'), 160, 0.0115, 10), copper, g)
    const f = new THREE.Shape(); f.absellipse(0, 0, R + 0.045, 0.2, Math.PI, TAU, false); f.absarc(0, 0, R + 0.002, 0, Math.PI, false)
    const ledge = add(new THREE.ExtrudeGeometry(f, { depth: 0.036, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 4, curveSegments: 48 }), stone, g); ledge.rotation.x = -Math.PI / 2; ledge.position.y = -0.041
    const [a, b] = [['Serum', 'Glas, Pipette, Hoffnung'], ['Creme', 'Leihgabe einer Empfehlung'], ['Tiegel', 'Bitte nicht benutzen'], ['Nr. 4', 'Reserviert']][i]
    box(0.6, 0.176, 0.012, copper, g, [0, -0.17, 0.006])
    add(new THREE.PlaneGeometry(0.582, 0.158), phys('#fff', { roughness: 0.45, envMapIntensity: 0.5, map: tex(1164, 316, (q, W, H) => { q.fillStyle = '#FBF4EA'; q.fillRect(0, 0, W, H); type(q, a, W / 2, 142, 128, { st: 112, a: 'center' }); type(q, b, W / 2, 262, 92, { w: 500, ls: -0.015, a: 'center', f: '#3a3748', max: 1070 }) }) }), g, [0, -0.17, 0.0135], false)
    const L = new THREE.PointLight('#FFE0B0', 1, 2.4, 1.6); L.position.set(0, HS + R * 0.5, 0.2); g.add(L)
    const bulb = add(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff' }), g, [0, HS + R - 0.02, -0.06], false); lampGlow.push(bulb.material)
    return { g, L }
  })
  const [n1, n2, n3, n4] = niches.map((n) => n.g)

  // Standing copper letters on top: thin slices of the same word make solid type.
  const signTex = tex(2300, 300, (g) => { g.clearRect(0, 0, 2300, 300); g.fillStyle = '#fff'; type(g, 'Dauerausstellung', 1150, 214, 262, { a: 'center', f: '#fff', ls: -0.035 }) })
  const slice = std('#8a5230', { metalness: 1, roughness: 0.4, alphaMap: signTex, alphaTest: 0.5 }), face = std('#1B1D2F', { roughness: 0.55, envMapIntensity: 0.4, alphaMap: signTex, alphaTest: 0.5 })
  for (let i = 0; i < 12; i++) add(new THREE.PlaneGeometry(2.3, 0.3), i === 11 ? face : slice, s, [0, DTOP + 0.135, 0.17 + i * 0.006])
  // On the wash stand: two brushes and the price of admission.
    const cg = new THREE.Group(); cg.position.set(0.86, -0.38, 0.42); s.add(cg)
  add(lathe([[0, 0], [0.105, 0], [0.12, 0.27], [0.112, 0.27], [0.098, 0.02], [0, 0.02]]), glass(1.4), cg, [0, 0, 0], false)
  for (const [x, a, c] of [[-0.03, 0.2, C.orange], [0.03, -0.24, C.deep]]) { const b = new THREE.Group(); b.position.set(x, 0.02, 0); b.rotation.z = a; cg.add(b); add(new THREE.CapsuleGeometry(0.013, 0.46, 6, 12), std(c, { roughness: 0.35 }), b, [0, 0.24, 0]); box(0.034, 0.09, 0.03, std('#fff'), b, [-0.018, 0.44, 0]) }
  const tent = box(0.98, 0.37, 0.012, [stone, stone, stone, stone, std('#fff', { map: tex(1078, 407, (g, W, H) => { g.fillStyle = '#FBF4EA'; g.fillRect(0, 0, W, H); g.fillStyle = C.orange; g.fillRect(0, 0, 26, H); type(g, 'Eintritt:', 84, 176, 138, { w: 700 }); type(g, 'längst bezahlt', 84, 318, 138, { w: 700 }) }) }), stone], s, [-0.62, -0.2, 0.42]); tent.rotation.x = -0.16

  // 1 Serum: real refraction, a level inside, and a dropper that has left the bottle exactly twice.
  const serum = new THREE.Group(); serum.position.set(0, 0, -0.1); n1.add(serum)
  add(lathe(pill(0.235, 0.1, 0.012)), stone, serum)
  const bottle = new THREE.Group(); bottle.position.y = 0.1; bottle.scale.setScalar(1.12); serum.add(bottle)
  const wallOut = [[0, 0.002], [0.13, 0.002], [0.148, 0.012], [0.15, 0.03], [0.15, 0.36], ...curve(0, Math.PI / 2, 9, (a) => [0.062 + 0.088 * Math.cos(a), 0.36 + 0.075 * Math.sin(a)]), [0.062, 0.475]]
  add(lathe([...wallOut, [0.05, 0.475], [0.05, 0.43], [0.13, 0.35], [0.134, 0.03], [0, 0.026]], 96), phys('#ffffff', { transmission: 1, thickness: 0.14, ior: 1.42, roughness: 0.02, attenuationColor: new THREE.Color('#F0A050'), attenuationDistance: 0.5, specularIntensity: 1, envMapIntensity: 1.5 }), bottle, [0, 0, 0], true)
  add(lathe([[0, 0.03], [0.133, 0.034], [0.133, 0.352], [0.1, 0.395], [0, 0.396]]), phys('#B4560C', { roughness: 0.12, emissive: '#A84400', emissiveIntensity: 0.16 }), bottle, [0, 0, 0], false)
  const lbl = add(new THREE.CylinderGeometry(0.1512, 0.1512, 0.2, 64, 1, true, -1.3, 2.6), std('#fff', { roughness: 0.65, envMapIntensity: 0.5, map: tex(1170, 600, (g, W, H) => { g.fillStyle = '#FBF4EA'; g.fillRect(0, 0, W, H); g.fillStyle = C.orange; g.fillRect(0, 0, W, 26); type(g, 'Serum', W / 2, 270, 190, { st: 112, a: 'center' }); type(g, 'wirkt, wenn man', W / 2, 400, 92, { w: 500, a: 'center', ls: -0.01 }); type(g, 'es benutzt', W / 2, 500, 92, { w: 500, a: 'center', ls: -0.01 }) }) }), bottle, [0, 0.185, 0], false)
  const drop = new THREE.Group(); drop.position.y = 0.475; bottle.add(drop)
  add(lathe(pill(0.078, 0.1, 0.01)), copper, drop); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; const b = box(0.0045, 0.078, 0.006, copper, drop, [Math.sin(a) * 0.0785, 0.05, Math.cos(a) * 0.0785], false); b.rotation.y = a }
  add(lathe([[0.05, 0.1], [0.056, 0.115], [0.05, 0.15], [0.053, 0.2], [0.044, 0.25], [0.022, 0.275], [0, 0.279]]), std('#23232E', { roughness: 0.6 }), drop)
  add(lathe([[0.017, 0], [0.017, -0.3], [0.006, -0.36], [0, -0.36]]), phys('#ffffff', { roughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 2 }), drop, [0, 0, 0], false)
  add(new THREE.CylinderGeometry(0.011, 0.011, 0.16, 12), std('#E07414', { roughness: 0.2, emissive: '#B84a04', emissiveIntensity: 0.3 }), drop, [0, -0.24, 0], false)

  // 2 Creme: the lid comes off and the swirl is untouched.
  const jar = new THREE.Group(); jar.position.set(0, 0, -0.08); n2.add(jar)
  add(lathe(pill(0.29, 0.1, 0.012)), stone, jar)
  const porcelain = phys('#FCF7F0', { roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 })
  add(lathe([...pill(0.235, 0.21, 0.045, 0.1, 10).slice(0, -1), [0.2, 0.31], [0.2, 0.25], [0, 0.25]], 96), porcelain, jar)
  const cream = std('#FFF6EA', { roughness: 0.5, envMapIntensity: 0.7 })
  add(lathe([[0.199, 0.262], [0.16, 0.272], [0.1, 0.285], [0, 0.29]]), cream, jar)
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve(0, 1, 90, (k) => { const a = k * TAU * 2.6, q = 0.135 * (1 - k) ** 0.8; return V(Math.cos(a) * q, 0.283 + k * 0.105, Math.sin(a) * q) })), 260, 0.036, 14), cream, jar)
  add(new THREE.ConeGeometry(0.03, 0.06, 24), cream, jar, [0, 0.418, 0])
  const lid = new THREE.Group(); lid.position.y = 0.312; jar.add(lid)
  add(lathe(pill(0.242, 0.115, 0.03, 0, 10), 96), copper, lid); add(new THREE.CylinderGeometry(0.15, 0.15, 0.002, 64), std('#C98550', { metalness: 1, roughness: 0.45 }), lid, [0, 0.1155, 0], false)

  // 3 Tiegel under glass, with the money next to it.
  const relic = new THREE.Group(); relic.position.set(0, 0, -0.11); n3.add(relic)
  add(lathe(pill(0.275, 0.06, 0.015)), black, relic)
  const gem = new THREE.Group(); gem.position.y = 0.06; relic.add(gem)
  const facet = std('#FFC65A', { metalness: 1, roughness: 0.26, flatShading: true, envMapIntensity: 3.4, emissive: '#7a4306', emissiveIntensity: 0.35 })
  add(new THREE.CylinderGeometry(0.175, 0.12, 0.13, 12), facet, gem, [0, 0.065, 0]); add(new THREE.CylinderGeometry(0.13, 0.175, 0.075, 12), facet, gem, [0, 0.167, 0])
  add(lathe(pill(0.128, 0.075, 0.012)), black, gem, [0, 0.206, 0]); const stoneTop = add(new THREE.OctahedronGeometry(0.052), facet, gem, [0, 0.345, 0])
  add(lathe([...curve(0, 1, 2, (k) => [0.25, k * 0.42]), ...curve(0, Math.PI / 2, 20, (a) => [0.25 * Math.cos(a), 0.42 + 0.25 * Math.sin(a)])], 96), glass(2.2), relic, [0, 0.06, 0], false)
  add(new THREE.SphereGeometry(0.03, 24, 16), gold, relic, [0, 0.76, 0])
  // The stacks sink through the shelf, so everything below its surface is cut away.
  const sunk = gold.clone(); sunk.clippingPlanes = [new THREE.Plane(V(0, 1, 0), -ROW[0] - 0.001)]; sunk.clipShadows = true
  const coin = lathe(pill(0.058, 0.017, 0.004, 0, 3), 40)
  const piles = [[-0.365, -0.06, 11], [0.365, -0.06, 8], [-0.285, -0.27, 15], [0.285, -0.27, 13]].map(([x, z, k], j) => { const g = new THREE.Group(); g.position.set(x, 0, z); n3.add(g); for (let i = 0; i < k; i++) add(coin, sunk, g, [Math.sin(i * 2.7 + j) * 0.005, i * 0.0172, Math.cos(i * 1.9 + j) * 0.005]); return { g, h: k * 0.0172 + 0.03 } })

  // 4 The next purchase is already on its way.
  const parcel = new THREE.Group(); parcel.position.set(0, 3, 0.1); n4.add(parcel)
  box(0.36, 0.25, 0.22, std('#C9975F', { roughness: 0.9, bumpMap: noise, bumpScale: 0.6 }), parcel); box(0.07, 0.252, 0.222, std(C.orange, { roughness: 0.35 }), parcel)
  box(0.12, 0.08, 0.002, std('#FBF4EA', { map: tex(240, 160, (g, W, H) => { g.fillStyle = '#FBF4EA'; g.fillRect(0, 0, W, H); type(g, 'Neu', W / 2, 108, 88, { a: 'center' }) }) }), parcel, [0.105, -0.04, 0.112])
  for (const x of [-0.13, 0.13]) add(new THREE.CylinderGeometry(0.004, 0.004, 5, 8), black, parcel, [x, 2.62, 0])

  // Mirror doors. The reflection is a second scene, sampled in screen space.
  const mirror = cine.target()
  const glassMat = new THREE.ShaderMaterial({ uniforms: { a: { value: mirror.texture }, k: { value: 1 }, sz: { value: new THREE.Vector2(DW, DTOP) } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D a;uniform float k;uniform vec2 sz;varying vec2 u;void main(){vec2 p=u*sz,q=sz-p;float e=min(min(p.x,q.x),min(p.y,q.y));float b=1.-smoothstep(.028,.032,e);vec2 uv=gl_FragCoord.xy/vec2(${cine.size.map((x) => x.toFixed(1))});
      vec2 n=vec2(p.x<q.x?1.:-1.,0.)*step(min(p.x,q.x),min(p.y,q.y))+vec2(0.,p.y<q.y?1.:-1.)*step(min(p.y,q.y),min(p.x,q.x));vec3 c=texture2D(a,clamp(uv+n*b*.035,0.,1.)).rgb*vec3(1.03,.975,.93);gl_FragColor=vec4(c*k*(1.+b*.35)+b*.012,1.);}` })
  const doors = [-1, 1].map((side) => {
    const g = new THREE.Group(); g.position.set(side * DW, 0, DZ); s.add(g); const cx = -side * DW / 2
    const inner = std('#2A2C44', { roughness: 0.6 })
    box(DW - 0.006, DTOP, 0.024, [copper, copper, copper, copper, inner, inner], g, [cx, DTOP / 2, 0], false)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(DW - 0.03, DTOP - 0.026), glassMat); m.position.set(cx, DTOP / 2, 0.0135); g.add(m)
    const word = tex(1200, 900, (q) => { if (side < 0) { type(q, 'Dein', 434, 240, 170, { w: 600, f: '#fff' }); type(q, 'Bad', 1150, 640, 400, { f: '#fff', st: 112, a: 'right', ls: -0.05 }) } else type(q, 'schrank', 40, 640, 400, { f: '#fff', st: 75, ls: -0.04, max: 1090 }) })
    const w = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.825), new THREE.MeshBasicMaterial({ color: '#FFF3E2', alphaMap: word, transparent: true, depthWrite: false })); w.position.set(cx, 2.62, 0.0155); g.add(w)
    add(new THREE.SphereGeometry(0.034, 24, 16), copper, g, [-side * (DW - 0.09), 1.62, 0.05], false)
    return { g, side }
  })

  // ------------------------------------------------------------------ salon
  const m = new THREE.Scene(); m.background = new THREE.Color('#1a1418'); m.environment = env; m.environmentIntensity = 0.3
  const salonLight = rig(m, 3.4, 3, 1.4, 1024, 2.3, 1.15)
  const FY = 0.35, CX = 0.62, CZ = -3.6
  add(new THREE.PlaneGeometry(16, 9), std('#fff', { map: wallpaper(9), roughness: 0.95, envMapIntensity: 0.4 }), m, [0.3, 4, -5.6], false)
  box(16, 0.3, 0.06, std('#F1E6D8'), m, [0, FY + 0.15, -5.56], false)
  const planks = tex(1024, 1024, (g) => { for (let i = 0; i < 8; i++) for (let j = -1; j < 3; j++) { const v = 34 + ((i * 37 + j * 53) % 14); g.fillStyle = `rgb(${v * 3 + 20},${v * 2},${v * 2 - 6})`; g.fillRect(i * 128, j * 512 + (i % 3) * 170, 126, 510) } }); planks.wrapS = planks.wrapT = THREE.RepeatWrapping; planks.repeat.set(3, 3)
  const floor = add(new THREE.PlaneGeometry(16, 14), std('#fff', { map: planks, roughness: 0.4, envMapIntensity: 0.7 }), m, [0, FY, 0], false); floor.rotation.x = -Math.PI / 2
  const ch = new THREE.Group(); ch.position.set(CX, FY, CZ); ch.rotation.y = -0.34; ch.scale.setScalar(0.92); m.add(ch)
  const leather = phys('#E8590C', { roughness: 0.46, clearcoat: 0.22, clearcoatRoughness: 0.4, side: THREE.DoubleSide, bumpMap: noise, bumpScale: 0.25, envMapIntensity: 0.8 })
  const plush = phys('#F47A22', { roughness: 1, sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color('#FFB070'), bumpMap: noise, bumpScale: 5, envMapIntensity: 0.4 })
  const wrap = [[0.6, 0.16], [0.6, 0.95], ...curve(Math.PI, 0, 14, (a) => [0.72 + Math.cos(a) * 0.12, 0.98 + Math.sin(a) * 0.12]), [0.84, 0.95], [0.8, 0.16]], arc = 4.25, a0 = Math.PI - arc / 2
  const low = (geo) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), th = Math.abs(Math.atan2(p.getX(i), -p.getZ(i))) / (arc / 2); if (y > 0.3) p.setY(i, 0.3 + (y - 0.3) * lerp(1.12, 0.62, inOut(clamp(th * 1.02)))) } geo.computeVertexNormals(); return geo }
  add(low(new THREE.LatheGeometry(wrap.map(([x, y]) => new THREE.Vector2(x, y)), 96, a0, arc)), leather, ch)
  for (const q of [a0, a0 + arc]) { const g = new THREE.ShapeGeometry(new THREE.Shape(wrap.map(([x, y]) => new THREE.Vector2(x, y)))), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setXYZ(i, Math.sin(q) * x, p.getY(i), Math.cos(q) * x) } add(low(g), leather, ch) }
  for (const k of [-0.62, 0, 0.62]) { const pts = curve(0.3, 1.02, 8, (y) => { const q = Math.PI + k * 1.25, yy = 0.3 + (y - 0.3) * lerp(1.12, 0.62, inOut(clamp((Math.abs(k * 1.25) / (arc / 2)) * 1.02))); return V(Math.sin(q) * 0.592, yy, Math.cos(q) * 0.592) }); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.007, 8), std('#B8430A'), ch) }
  add(lathe(pill(0.8, 0.2, 0.06, 0.1, 8), 96), leather, ch); add(lathe([[0, 0.28], [0.6, 0.28], [0.655, 0.33], [0.66, 0.42], [0.62, 0.49], [0.5, 0.53], [0, 0.56]], 96), plush, ch, [0, 0, 0.05])
  for (const [x, z] of [[-0.5, -0.45], [0.5, -0.45], [-0.5, 0.45], [0.5, 0.45]]) add(new THREE.CylinderGeometry(0.03, 0.02, 0.12, 16), copper, ch, [x, 0.06, z])
  // The magnifier lamp every skin analysis starts with.
  const arm = new THREE.Group(); arm.position.set(CX + 2.05, FY + 2.12, CZ - 0.1); m.add(arm)
  add(new THREE.CylinderGeometry(0.022, 0.022, 1.62, 16), copper, arm, [-0.81, 0, 0]).rotation.z = Math.PI / 2; add(new THREE.SphereGeometry(0.05, 24, 16), copper, arm, [-1.62, 0, 0])
  const head = new THREE.Group(); head.position.set(-1.98, -0.1, 0.12); head.rotation.set(0.62, 0, 0.12); arm.add(head)
  add(new THREE.TorusGeometry(0.33, 0.06, 20, 72), phys('#FBF4EA', { roughness: 0.25, clearcoat: 0.6 }), head); const ringMat = new THREE.MeshBasicMaterial({ color: '#fff' }); add(new THREE.TorusGeometry(0.285, 0.026, 14, 72), ringMat, head, [0, 0, 0.045], false)
  add(new THREE.CircleGeometry(0.27, 48), phys('#ffffff', { roughness: 0, transparent: true, opacity: 0.16, envMapIntensity: 2 }), head, [0, 0, 0], false)
  const ring = new THREE.PointLight('#FFF4E2', 0, 6, 1.4); ring.position.set(CX + 0.1, FY + 1.75, CZ + 0.6); m.add(ring)

  // The same parcel tries it once more and is sent back up: that is the money you keep.
  const again = parcel.clone(); again.scale.setScalar(1.25); m.add(again)

  // ----------------------------------------------------------------- timing
  const T = {
    open: at('deinem') - 0.15, opened: end('Badschrank.') + 0.25, zu: at('Zu') - 0.1, serum: at('Serum.'), nacht: at('Gekauft') - 0.05, tag: at('Benutzt:') - 0.1, zwei: at('zweimal.'),
    dan: at('Daneben') - 0.12, creme: at('Creme.'), bei: at('Bei'), frau: at('Freundin'), und: at('Und') - 0.15, teuer: at('teuerste'), seit: at('seit') - 0.05, jahre: end('Jahren.') + 0.15,
    sunk: at('versunkene'), geld: end('Geld'), bleibt: at('bleibt.'), bevor: at('Bevor') - 0.2, naechst: at('nächste') - 0.2, dazu: end('dazukommt,'), setz: at('setz'), hin: end('hin.'), wir: at('Wir'), haut: at('Haut'), ende: at('Hautanalyse') - 0.12, was: at('und') + 0.1, spar: at('sparen'),
  }
  const near = (c, w, dx, dy = 0.12, d = 4.5) => [V(COL[c] + dx, ROW[w] + 0.22 + dy, d), V(COL[c], ROW[w] + 0.2, 0)]
  const wide = [V(0, 1.98, 10.9), V(0, 1.96, 0)], seat = V(CX, FY + 0.72, CZ)
  const keys = [
    [0, ...wide], [T.zu, V(0, 1.98, 10.1), V(0, 1.98, 0)],
    [T.serum + 0.05, ...near(0, 1, 0.42)], [T.dan, ...near(0, 1, -0.2, 0.2, 4.15)],
    [T.creme, ...near(1, 1, -0.3, 0.5, 4.5)], [T.und, ...near(1, 1, 0.12, 1.0, 4.1)],
    [T.und + 0.78, ...near(1, 0, 0.36)], [T.sunk, ...near(1, 0, -0.06, 0.2, 4.2)], [T.bevor, ...near(1, 0, -0.2, 0.42, 3.9)],
    [T.bevor + 0.72, ...near(0, 0, -0.3, 0.1, 4.6)], [T.dazu - 0.12, ...near(0, 0, -0.12, 0.1, 4.4)],
    [T.setz + 0.3, V(0.1, 1.7, 9.0), V(0.12, 1.75, 0)], [T.hin + 0.2, V(0.63, 1.34, 3.4), seat], [T.ende + 0.3, V(0.42, 1.5, 2.7), V(CX + 0.02, FY + 0.84, CZ)],
  ]
  const cam = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.1, 40), focus = V()
  const shade = el('div', 'position:absolute;left:0;right:0;bottom:0;height:600px;background:linear-gradient(to top,rgba(20,18,28,.88) 40%,rgba(20,18,28,.5) 76%,rgba(20,18,28,0))')
  const cap = captions(words.slice(4), { top: 1388, start: T.zu + 0.1, breakAfter: ['1.'], color: C.cream, until: T.ende, css: 'left:100px;right:140px;text-align:center;font-weight:600;font-size:70px;' })
  const card = endcard({ brand, t0: T.ende + 0.12 })

  const pose = (t, u, v) => {
    let i = keys.findIndex((k) => k[0] > t); if (i < 1) i = i === 0 ? 1 : keys.length - 1
    const [a, b] = [keys[i - 1], keys[i]], q = seg(t, a[0], b[0]), k = b[0] - a[0] < 1.45 ? inOut(q) : lerp(q, inOut(q), 0.3)
    cam.position.lerpVectors(a[1], b[1], k); focus.lerpVectors(a[2], b[2], k)
    // Doors: open with a little overshoot, close with a clack.
    const shut = inOut(seg(t, T.dazu - 0.1, T.setz + 0.42)), op = clamp(spring(t - T.open, 0.42, 3.1), 0, 1.06) * (1 - shut)
    doors.forEach((d) => { d.g.rotation.y = d.side * op * 1.98 })
    // Lamps come on one after the other, and only the exhibit being discussed stays bright.
    const click = (n) => { const x = t - (T.open + 0.35 + n * 0.13); return x < 0 ? 0 : x < 0.05 ? 1 : x < 0.1 ? 0.25 : 1 }
    const tour = seg(t, T.zu, T.serum), focusOn = [[T.zu, T.dan + 0.2], [T.dan, T.und + 0.2], [T.und, T.bevor + 0.3], [T.bevor, T.setz]]
    const night = seg(t, T.nacht, T.nacht + 0.1) * (1 - seg(t, T.tag, T.tag + 0.14))
    niches.forEach((n, j) => { const [f, g] = focusOn[j], on = Math.min(seg(t, f, f + 0.3), 1 - seg(t, g, g + 0.3)); const k2 = click(j) * lerp(1, lerp(0.4, 1, on), tour) * (j ? 1 : 1 - night * 0.97); n.L.intensity = 0.95 * k2; lampGlow[j].color.setScalar(4 * k2 + 0.05) })
    // Three years pass over the jar in three sweeps of the sun.
    const years = seg(t, T.seit, T.jahre), sweep = years > 0 && years < 1 ? (years * 3) % 1 : -1
    const dir = sweep < 0 ? [-0.5, 0.95, 1.25] : [lerp(-1.5, 1.5, sweep), 0.25 + 1.0 * Math.sin(sweep * Math.PI), 1.0]
    const day = sweep < 0 ? 1 : 0.25 + 1.15 * Math.sin(sweep * Math.PI)
    light(u, v, dir, lerp(day, 0.1, night), lerp(sweep < 0 ? 1 : 0.55, 0.32, night), night > 0.5 ? '#6E8CFF' : sweep >= 0 ? '#FFD49A' : '#FFEBD0')
    s.environmentIntensity = lerp(0.42, 0.12, night)
    // Exhibits
    const sway = (x) => (x > 0 ? 0.07 * Math.sin(x * 5) * Math.exp(-x * 0.8) : 0)
    const hop = (x) => (x > 0 && x < 0.36 ? Math.sin((x / 0.36) * Math.PI) : 0)
    drop.position.y = 0.475 + 0.2 * (hop(t - T.zwei) + hop(t - T.zwei - 0.4)); bottle.rotation.y = lerp(-0.5, 0.16, seg(t, T.zu, T.dan))
    const lift = out(seg(t, T.bei + 0.05, T.bei + 0.75)); lid.position.set(0.1 * lift, 0.312 + 0.4 * lift, -0.03 * lift); lid.rotation.set(-0.35 * lift, 0, -0.42 * lift)
    stoneTop.rotation.y = t * 1.1; gem.rotation.y = 0.2 + t * 0.12
    piles.forEach((p, j) => { p.g.position.y = -p.h * inOut(seg(t, T.sunk - 0.1 + j * 0.13, T.geld + 0.15 + j * 0.06)) })
    const settle = t > T.bleibt ? Math.exp(-(t - T.bleibt) * 7) * Math.abs(Math.sin((t - T.bleibt) * 14)) : 0; gem.position.y = 0.06 + 0.035 * settle
    const down = out(seg(t, T.naechst, T.dazu - 0.15)), up = inOut(seg(t, T.dazu - 0.05, T.setz + 0.2)); parcel.position.y = lerp(1.75, 0.5, down) + 2.4 * up; parcel.rotation.z = sway(t - T.naechst); parcel.visible = t > T.naechst && t < T.setz + 0.25
    // Only what the lens can see is drawn: a close-up shows one niche and the edge of its neighbours.
    niches.forEach((n) => { const d = Math.hypot(n.g.position.x - focus.x, n.g.position.y - focus.y); n.g.children.forEach((c) => { if (c.isGroup && c !== parcel) c.visible = cam.position.z > 6 || d < 0.9 }) })
    // Salon
    const sw = out(seg(t, T.wir - 0.25, T.haut + 0.1)); arm.rotation.y = lerp(-1.5, 0, sw); arm.visible = sw > 0
    const lit = t > T.haut ? (t < T.haut + 0.05 ? 0.5 : t < T.haut + 0.09 ? 0.1 : 1) : 0; ringMat.color.setScalar(lerp(0.5, 3.2, lit)); ring.intensity = 3.2 * lit
    const come = out(seg(t, T.was, T.spar - 0.15)), go = inOut(seg(t, T.spar, T.spar + 0.55)); again.visible = t > T.was && go < 1; again.position.set(CX - 0.6, FY + lerp(3.6, 1.72, come) + 2.2 * go, CZ + 0.75); again.rotation.set(0, 0.25, sway(t - T.was))
    const wake = lerp(0.68, 1, seg(t, T.setz, T.hin)); salonLight(v, u, [-0.45, 0.9, 1.1], wake * lerp(1, 0.8, lit), wake)
    const inside = t > T.hin + 0.22, mirrored = !inside && (op < 0.86)
    glassMat.uniforms.k.value = lerp(0.84, 1, seg(t, T.setz, T.hin))
    return { camera: cam, focus, scene: inside ? m : s, aperture: inside ? 0.035 : lerp(0.03, 0.05, tour), before: mirrored ? (rr) => { rr.setRenderTarget(mirror); rr.render(m, cam) } : null }
  }

  return (t) => {
    if (t < T.ende + 0.14) cine.shot(t, pose, { exposure: 1.02, vignette: 0.3 })
    shade.style.opacity = t < T.ende + 0.14 ? seg(t, T.zu - 0.3, T.zu + 0.3) : 0
    cap(t); card(t)
  }
}
