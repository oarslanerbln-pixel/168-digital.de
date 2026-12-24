/**
 * "Dauerausstellung" – a museum tour through the bathroom cabinet.
 * Sunk cost is easier to laugh at when it stands on a plinth. The wall is the
 * salon's own striped wallpaper and the last exhibit is its orange chair, so
 * the joke ends in the real room.
 */
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { C, captions, clamp, el, inOut, lerp, out, seg } from 'core'
import { endcard } from 'endcard'

const V = (x, y, z) => new THREE.Vector3(x, y, z)
const PL = 1.2 // plinth height

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}
function type(g, s, x, y, size, { w = 800, st = 100, f = C.ink, ls = -0.03 } = {}) {
  g.fillStyle = f; g.letterSpacing = `${ls * size}px`; g.fontStretch = st > 105 ? 'expanded' : st < 95 ? 'condensed' : 'normal'
  g.font = `${w} ${size}px Archivo`; g.fillText(s, x, y)
}
const lathe = (pts, seg = 64, from = 0, len = Math.PI * 2) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg, from, len)
/** Cylinder profile with rounded edges. */
function pill(r, h, e, n = 6) {
  const p = [[0.0001, 0]]
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * (Math.PI / 2); p.push([r - e + Math.cos(a) * e, e + Math.sin(a) * e]) }
  for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); p.push([r - e + Math.cos(a) * e, h - e + Math.sin(a) * e]) }
  return [...p, [0.0001, h]]
}

export default async function scene(tl) {
  const { at, end, words, brand } = tl
  const canvas = el('canvas', 'position:absolute;inset:0;width:1080px;height:1920px')
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
  r.setPixelRatio(1); r.setSize(1080, 1920, false)
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.12
  const s = new THREE.Scene(); s.background = new THREE.Color('#14141f'); s.fog = new THREE.Fog('#14141f', 11, 24)
  s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.03).texture
  s.environmentIntensity = 0.2
  const cam = new THREE.PerspectiveCamera(34, 1080 / 1920, 0.1, 60)

  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...o })
  const add = (geo, mat, parent, pos = [0, 0, 0], shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m }

  // Room: the salon wallpaper, one repeat is 100 mauve / 22 ochre / 94 sand.
  const paper = canvasTex(432, 64, (g, w, h) => { for (let i = 0; i < 2; i++) { const x = i * 216; g.fillStyle = C.mauve; g.fillRect(x, 0, 100, h); g.fillStyle = C.ochre; g.fillRect(x + 100, 0, 22, h); g.fillStyle = '#E2C98F'; g.fillRect(x + 122, 0, 94, h) } })
  paper.wrapS = paper.wrapT = THREE.RepeatWrapping; paper.repeat.set(17, 1)
  add(new THREE.PlaneGeometry(34, 9), std('#d9d0d2', { map: paper, roughness: 1, envMapIntensity: 0.4 }), s, [6, 4.5, -1.9], false)
  add(new THREE.BoxGeometry(34, 0.28, 0.08), std(C.cream), s, [6, 0.14, -1.86], false)
  const floor = add(new THREE.PlaneGeometry(40, 24), std('#3a2a2c', { roughness: 0.42, metalness: 0.1 }), s, [6, 0, 8], false); floor.rotation.x = -Math.PI / 2

  const sign = canvasTex(1360, 1120, (g, w, h) => {
    g.fillStyle = C.ink; g.fillRect(0, 0, w, h)
    type(g, 'Dauer-', 84, 300, 262, { st: 110, f: C.cream, ls: -0.045 }); type(g, 'ausstellung', 84, 520, 226, { st: 100, f: C.cream, ls: -0.05 })
    g.fillStyle = C.orange; g.fillRect(90, 610, w - 180, 16)
    type(g, 'Dein Badschrank', 90, 770, 112, { w: 600, f: C.cream }); type(g, 'Eintritt: längst bezahlt', 90, 960, 84, { w: 500, f: C.ochre, ls: -0.015 })
  })
  const board = add(new THREE.BoxGeometry(3.5, 2.88, 0.08), [std(C.ink), std(C.ink), std(C.ink), std(C.ink), new THREE.MeshBasicMaterial({ map: sign, toneMapped: false }), std(C.ink)], s, [1.2, 3.86, -1.8])

  const plaster = std('#F6EDE2', { roughness: 0.9 })
  function plinth(x, lines, w = 1.06) {
    const g = new THREE.Group(); g.position.x = x; s.add(g)
    const front = std('#fff', { roughness: 0.9, map: canvasTex(1060, 1200, (c, W, H) => {
      c.fillStyle = '#F6EDE2'; c.fillRect(0, 0, W, H)
      lines.forEach(([str, size, y, o]) => type(c, str, 74, y, size, o))
    }) })
    add(new THREE.BoxGeometry(w, PL, w), [plaster, plaster, plaster, plaster, front, plaster], g, [0, PL / 2, 0])
    return g
  }
  const small = { w: 500, ls: -0.012 }
  const p1 = plinth(0, [['Serum', 172, 200, { st: 110, ls: -0.045 }], ['30 ml, um 2024', 68, 312, small], ['Glas, Pipette, Hoffnung', 68, 400, small]])
  const p2 = plinth(2.7, [['Creme', 172, 200, { st: 110, ls: -0.045 }], ['50 ml, um 2025', 68, 312, small], ['Leihgabe einer Empfehlung', 68, 400, small]])
  const p3 = plinth(5.6, [['Tiegel', 172, 200, { st: 110, ls: -0.045 }], ['15 ml, 2023', 68, 312, small], ['Bitte nicht benutzen', 68, 400, small]])
  const p4 = plinth(8.4, [['Nr. 12', 172, 200, { st: 110, ls: -0.045 }], ['Reserviert', 68, 312, small]])

  // 1 Serum
  const glass = new THREE.MeshPhysicalMaterial({ color: '#8E3F12', roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true, opacity: 0.86, envMapIntensity: 3.4 })
  const black = std('#15151d', { roughness: 0.35, envMapIntensity: 2 })
  const b1 = new THREE.Group(); b1.position.y = PL; b1.scale.setScalar(1.18); p1.add(b1)
  add(lathe([...pill(0.21, 0.46, 0.05).slice(0, -8), [0.21, 0.42], [0.19, 0.47], [0.12, 0.51], [0.085, 0.53], [0.085, 0.58], [0.0001, 0.58]]), glass, b1)
  add(new THREE.CylinderGeometry(0.213, 0.213, 0.24, 64, 1, true), std('#fff', { side: THREE.DoubleSide, roughness: 0.6, map: canvasTex(1340, 240, (g, w, h) => { g.fillStyle = C.cream; g.fillRect(0, 0, w, h); g.textAlign = 'center'; for (const x of [335, 1005]) { type(g, 'Serum', x, 128, 96, { st: 110 }); type(g, 'zweimal benutzt', x, 184, 36, small) } }) }), b1, [0, 0.21, 0]).rotation.y = -Math.PI / 2
  add(new THREE.CylinderGeometry(0.115, 0.115, 0.13, 40), black, b1, [0, 0.62, 0])
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; add(new THREE.BoxGeometry(0.01, 0.12, 0.012), black, b1, [Math.sin(a) * 0.116, 0.62, Math.cos(a) * 0.116], false).rotation.y = a }
  add(lathe([[0.075, 0], [0.082, 0.03], [0.07, 0.08], [0.074, 0.15], [0.05, 0.21], [0.0001, 0.225]]), std('#23232e', { roughness: 0.55 }), b1, [0, 0.685, 0])

  // 2 Creme
  const b2 = new THREE.Group(); b2.position.y = PL; b2.scale.setScalar(1.16); p2.add(b2)
  const white = new THREE.MeshPhysicalMaterial({ color: '#FBF6EE', roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.12, envMapIntensity: 1.8 })
  add(lathe(pill(0.35, 0.27, 0.06, 10)), white, b2)
  add(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 64), std(C.copper, { metalness: 0.9, roughness: 0.28, envMapIntensity: 3 }), b2, [0, 0.285, 0])
  add(lathe(pill(0.36, 0.17, 0.045, 10)), new THREE.MeshPhysicalMaterial({ color: C.lilac, roughness: 0.25, clearcoat: 0.8, envMapIntensity: 1.6 }), b2, [0, 0.31, 0])

  // 3 Tiegel, under glass and behind a rope
  const b3 = new THREE.Group(); b3.position.y = PL; p3.add(b3)
  const gold = std('#D9A441', { metalness: 1, roughness: 0.22, flatShading: true, envMapIntensity: 11, emissive: '#8A5A12', emissiveIntensity: 0.55 })
  add(new THREE.CylinderGeometry(0.27, 0.2, 0.2, 10), gold, b3, [0, 0.1, 0]); add(new THREE.CylinderGeometry(0.21, 0.27, 0.09, 10), gold, b3, [0, 0.245, 0])
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.09, 40), black, b3, [0, 0.33, 0]); add(new THREE.OctahedronGeometry(0.07), gold, b3, [0, 0.44, 0])
  const dome = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 n;varying vec3 v;void main(){vec3 N=normalize(n);float f=pow(1.-abs(dot(N,normalize(v))),2.6);float s=pow(max(dot(N,normalize(vec3(-.55,.6,.6))),0.),60.)+.5*smoothstep(.93,.96,dot(N,normalize(vec3(-.8,.1,.55))));gl_FragColor=vec4(vec3(1.,.97,.92),clamp(f*.75+s*.55+.03,0.,.92));}' })
  const bell = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * (Math.PI / 2); bell.push([Math.max(0.0001, Math.cos(a) * 0.42), 0.42 + Math.sin(a) * 0.42]) }
  add(lathe([[0.42, 0], ...bell]), dome, b3, [0, 0, 0], false); add(new THREE.SphereGeometry(0.045, 24, 16), black, b3, [0, 0.87, 0]); add(lathe([[0.4, 0], [0.46, 0], [0.46, 0.035], [0.4, 0.035]]), black, b3)
  const brass = std('#D9AB55', { metalness: 1, roughness: 0.3, envMapIntensity: 8 })
  const rope = new THREE.Group(); rope.position.set(5.6, 0, 1.02); s.add(rope)
  for (const x of [-0.92, 0.92]) { add(new THREE.CylinderGeometry(0.03, 0.03, 0.82, 20), brass, rope, [x, 0.41, 0]); add(new THREE.SphereGeometry(0.062, 24, 16), brass, rope, [x, 0.86, 0]); add(lathe(pill(0.17, 0.05, 0.02)), brass, rope, [x, 0, 0]) }
  add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(-0.92, 0.76, 0), V(0, 0.12, 0.12), V(0.92, 0.76, 0)), 48, 0.036, 14), std(C.red, { roughness: 0.95 }), rope)

  // The orange tub chair from the salon
  const ch = new THREE.Group(); ch.position.set(11.3, 0, 0.1); ch.rotation.y = -0.38; s.add(ch)
  const velvet = new THREE.MeshPhysicalMaterial({ color: '#EE6317', roughness: 0.82, sheen: 0.55, sheenRoughness: 0.5, sheenColor: new THREE.Color('#FF9A4D'), side: THREE.DoubleSide })
  const prof = []; for (let i = 0; i <= 14; i++) { const a = Math.PI + (i / 14) * -Math.PI; prof.push([0.735 + Math.cos(a) * 0.105, 1.0 + Math.sin(a) * 0.105]) }
  const wrap = [[0.62, 0.2], ...prof, [0.8, 0.2]]
  const arc = 4.3, a0 = Math.PI - arc / 2
  const low = (geo) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), th = Math.abs(Math.atan2(x, -z)) / (arc / 2); if (y > 0.3) p.setY(i, 0.3 + (y - 0.3) * lerp(1.08, 0.66, inOut(clamp(th)))) } geo.computeVertexNormals(); return geo }
  add(low(lathe(wrap, 72, a0, arc)), velvet, ch)
  for (const q of [a0, a0 + arc]) { const g = new THREE.ShapeGeometry(new THREE.Shape(wrap.map(([x, y]) => new THREE.Vector2(x, y)))); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setXYZ(i, Math.sin(q) * x, p.getY(i), Math.cos(q) * x) } add(low(g), velvet, ch) }
  add(lathe(pill(0.79, 0.2, 0.07, 8)), velvet, ch, [0, 0.13, 0]); add(lathe(pill(0.66, 0.24, 0.11, 10)), velvet, ch, [0, 0.31, 0.06])
  for (const [x, z] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) add(new THREE.CylinderGeometry(0.035, 0.025, 0.15, 16), brass, ch, [x, 0.075, z])

  // Light: one lamp per exhibit, each with a visible cone.
  s.add(new THREE.HemisphereLight('#FFF3E6', '#2b2030', 0.3))
  const amb = new THREE.DirectionalLight('#FFF0E0', 0.42); amb.position.set(-3, 7, 9); s.add(amb)
  const coneMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } },
    vertexShader: 'varying float h;varying vec3 n;varying vec3 v;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying float h;varying vec3 n;varying vec3 v;uniform float k;void main(){float e=pow(abs(dot(n,v)),2.2);gl_FragColor=vec4(vec3(1.,.86,.68)*e*pow(h,1.6)*.3*k,1.);}' })
  function lamp(x, power, r0 = 0.98, aim = 1.2) {
    const L = new THREE.SpotLight('#FFEFD9', 1, 14, 0.25, 0.7, 1.5); L.position.set(x + 0.5, 7.2, 3.6); L.target.position.set(x, aim, 0)
    L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0004; L.shadow.normalBias = 0.02; L.shadow.camera.near = 2; L.shadow.camera.far = 12; s.add(L, L.target)
    const from = L.position.clone(), to = V(x, 0, -0.2), len = from.distanceTo(to), m = coneMat()
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, r0 * 1.55, len, 56, 1, true), m); c.position.copy(from).lerp(to, 0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), from.clone().sub(to).normalize()); s.add(c)
    return (k) => { L.intensity = power * k; m.uniforms.k.value = k; c.visible = k > 0.01 }
  }
  const lamps = [lamp(0, 190), lamp(2.7, 190), lamp(5.6, 200), lamp(8.4, 170), lamp(11.3, 135, 1.15, 0.5)]
  const wash = new THREE.SpotLight('#FFF0DE', 70, 16, 0.42, 0.9, 1.5); wash.position.set(1.2, 6.6, 6.4); wash.target.position.set(1.2, 4, -1.8); s.add(wash, wash.target)

  const T = {
    zu: at('Zu'), serum: at('Serum.'), dan: at('Daneben'), creme: at('Creme.'), und: at('Und'), teuer: at('teuerste'),
    oeko: at('Ökonomen'), sunk: at('versunkene'), geld: at('Das'), bleibt: end('bleibt.'), bevor: at('Bevor'), setz: at('setz'), wir: at('Wir'), sparen: at('sparen'), haut: at('Hautanalyse') - 0.12,
  }
  // [time, camera, target]; between two keys the camera eases, a slow drift keeps it alive.
  const keys = [
    [0, V(1.2, 2.5, 11.9), V(1.2, 2.2, 0)],
    [T.zu - 0.15, V(1.15, 2.42, 11.0), V(1.2, 2.2, 0)],
    [T.serum - 0.1, V(0.62, 1.7, 5.0), V(0, 1.16, 0)],
    [T.dan - 0.12, V(-0.5, 1.62, 4.5), V(0.02, 1.18, 0)],
    [T.creme - 0.1, V(2.3, 1.95, 4.9), V(2.7, 1.12, 0)],
    [T.und - 0.12, V(3.15, 1.8, 4.5), V(2.7, 1.13, 0)],
    [T.teuer, V(5.2, 1.75, 5.5), V(5.6, 1.16, 0)],
    [T.oeko - 0.1, V(5.85, 1.62, 4.8), V(5.6, 1.2, 0)],
    [T.geld - 0.2, V(5.75, 2.35, 4.9), V(5.6, 0.36, 0)],
    [T.bleibt + 0.2, V(5.4, 2.5, 4.3), V(5.6, 0.22, 0)],
    [T.bevor + 0.75, V(8.2, 1.75, 5.4), V(8.4, 1.05, 0)],
    [T.setz - 0.18, V(8.65, 1.75, 5.2), V(8.45, 1.05, 0)],
    [T.setz + 0.55, V(11.1, 1.55, 6.6), V(11.3, 0.62, 0)],
    [T.haut + 0.2, V(11.75, 1.4, 5.2), V(11.3, 0.62, 0)],
  ]
  const scrim = el('div', `position:absolute;left:0;right:0;bottom:0;height:760px;background:linear-gradient(to top,rgba(20,20,31,.96) 45%,rgba(20,20,31,.74) 74%,rgba(20,20,31,0))`)
  const cap = captions(words, { top: 1352, breakAfter: ['1.'], color: C.cream, until: T.haut, css: 'font-weight:600;' })
  const card = endcard({ brand, t0: T.haut, bg: C.ink, fg: C.cream, accent: C.orange })

  return (t) => {
    if (t < T.haut + 0.05) {
      let i = keys.findIndex((k) => k[0] > t); if (i < 1) i = i === 0 ? 1 : keys.length - 1
      const [a, b] = [keys[i - 1], keys[i]], dt = b[0] - a[0], k = dt < 1.6 ? inOut(seg(t, a[0], b[0])) : lerp(seg(t, a[0], b[0]), inOut(seg(t, a[0], b[0])), 0.35)
      cam.position.lerpVectors(a[1], b[1], k); cam.lookAt(V().lerpVectors(a[2], b[2], k))
      const sink = inOut(seg(t, T.sunk - 0.05, T.geld + 0.25))
      board.position.y = 3.86 + 2.2 * inOut(seg(t, T.zu - 0.1, T.serum + 0.1)) // flown out like a stage flat, so it never crowds the close-up
      p3.position.y = -PL * sink * 0.985
      b1.rotation.y = 0.25 * Math.sin(t * 0.5); b3.children[3].rotation.y = t * 1.4
      const on = (from, to, idle = 0.16) => Math.max(idle, Math.min(seg(t, from, from + 0.12), 1 - seg(t, to, to + 0.5) * (1 - idle)))
      const start = 1 - seg(t, T.zu + 0.2, T.serum) * 0.8
      const dark = 1 - seg(t, T.setz - 0.18, T.setz - 0.02)
      lamps[0](Math.max(on(0, T.dan), 0.16) * dark); lamps[1](Math.max(on(T.dan + 0.15, T.und), start * 0.9) * dark)
      lamps[2](on(T.und + 0.1, T.bevor, 0.12) * dark); lamps[3](on(T.bevor, T.setz, 0) * dark); lamps[4](t >= T.setz - 0.12 ? 1 : 0)
      wash.intensity = 70 * (1 - seg(t, T.zu + 0.2, T.serum) * 0.85) * dark
      amb.intensity = lerp(0.42, 0.26, 1 - dark); s.environmentIntensity = lerp(0.2, 0.13, 1 - dark)
      r.render(s, cam)
    }
    scrim.style.display = t < T.haut ? 'block' : 'none'
    cap(t); card(t)
  }
}
