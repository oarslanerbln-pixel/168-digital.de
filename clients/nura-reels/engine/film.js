/**
 * A film camera for three.js scenes.
 *
 * One WebGL pass looks like a game: hard shadow edges, everything in focus,
 * frozen motion. Here every frame is the average of many cheap passes, each
 * with the lens, the lights and the shutter moved a little. That gives soft
 * shadows, contact shading, depth of field, motion blur and clean edges from
 * one mechanism, and needs no GPU. `?samples=` lowers the count for previews.
 */
import * as THREE from 'three'

const W = 1080, H = 1920
/** Passes are rendered a little smaller and averaged at full size; the sub-pixel shifts bring the detail back. */
const RW = 864, RH = 1536
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b) } return r }
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
const pass = (fs, uniforms, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: `varying vec2 v;${fs}`, uniforms, depthTest: false, depthWrite: false, ...o })

/** Reflections of a photo studio instead of a room: tall strip boxes are what makes glass and gold look expensive. */
export function studio(renderer) {
  const s = new THREE.Scene()
  const add = (w, h, x, y, z, color, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) }
  s.add(new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16), new THREE.MeshBasicMaterial({ color: '#3a3134', side: THREE.BackSide })))
  add(1.5, 7, -5, 1, 3.4, '#fff1dc', 13); add(0.7, 7, 5.4, 0.6, 2.4, '#ffe2c0', 11); add(6, 3, 0, 7, 1.5, '#fff6ea', 4.5); add(7, 2.6, 0, -3.5, 6, '#ffd9b0', 2); add(0.35, 6, 2.2, 1, 7, '#ffffff', 5)
  return new THREE.PMREMGenerator(renderer).fromScene(s, 0.012).texture
}

/** Thin clear glass: only its reflections are visible, so they are simply added on top. Real transmission would render the scene twice. */
export function glass(k = 1.6, rim = 0.5) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.03, ior: 1.5, envMapIntensity: k, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  // Seen edge-on the wall is thicker and catches light: without that line a bell jar has no outline.
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight += vec3(1., .94, .88) * ${rim.toFixed(2)} * pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.5);\n#include <opaque_fragment>`) }
  return m
}

export function film(canvas, { samples = 12 } = {}) {
  const n = Number(new URLSearchParams(location.search).get('samples')) || samples
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true })
  r.setPixelRatio(1); r.setSize(W, H, false)
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.BasicShadowMap // softness comes from averaging, filtering would only cost time
  r.transmissionResolutionScale = 0.5; r.localClippingEnabled = true
  const target = (w, h, depth) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: depth, generateMipmaps: false })
  const rt = target(RW, RH, true), sum = target(W, H, false), b1 = target(270, 480, false), b2 = target(270, 480, false)
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad)
  const blit = (mat, to, clear) => { quad.material = mat; r.setRenderTarget(to); const a = r.autoClear; r.autoClear = false; if (clear) r.clear(); r.render(qs, qc); r.autoClear = a }

  const add = pass('uniform sampler2D a;uniform float k;void main(){gl_FragColor=vec4(min(texture2D(a,v).rgb,vec3(24.))*k,1.);}', { a: { value: rt.texture }, k: { value: 1 / n } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation })
  const bright = pass('uniform sampler2D a;void main(){vec3 c=vec3(0.);for(int x=0;x<4;x++)for(int y=0;y<4;y++)c+=texture2D(a,v+(vec2(x,y)-1.5)/vec2(1080.,1920.)).rgb;c/=16.;gl_FragColor=vec4(c*smoothstep(.85,2.2,max(c.r,max(c.g,c.b))),1.);}', { a: { value: sum.texture } })
  const blur = pass('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-9;i<=9;i++){float g=exp(-float(i*i)/32.);c+=texture2D(a,v+d*float(i)).rgb*g;w+=g;}gl_FragColor=vec4(c/w,1.);}', { a: { value: null }, d: { value: new THREE.Vector2() } })
  const grade = pass(`uniform sampler2D a,b;uniform float e,f,vig;
    vec3 neutral(vec3 c){float s=.76,d=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float q=1.-s;float np=1.-q*q/(p+q-s);c*=np/p;float g=1.-1./(d*(p-np)+1.);return mix(c,vec3(np),g);}
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){vec3 c=texture2D(a,v).rgb*e+texture2D(b,v).rgb*.55;vec2 q=(v-vec2(.5,.56))*vec2(.9,1.);c*=1.-vig*smoothstep(.25,.85,length(q));c=neutral(c);
    c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+f*17.)-.5)*.016;gl_FragColor=vec4(c,1.);}`,
  { a: { value: sum.texture }, b: { value: b1.texture }, e: { value: 1 }, f: { value: 0 }, vig: { value: 0.35 } })

  const right = new THREE.Vector3(), up = new THREE.Vector3()
  /**
   * draw(tt, u, v) poses the scene for the moment tt and the light sample u/v,
   * and returns { camera, focus, aperture, before?, scene }. `before(rt)` may
   * render extra targets (a mirror) with the already jittered camera.
   */
  const shot = (t, draw, { shutter = 0.5 / 30, exposure = 1, vignette = 0.35 } = {}) => {
    r.setRenderTarget(sum); r.setClearColor(0x000000, 0); r.clear()
    for (let i = 0; i < n; i++) {
      const s = draw(t + ((i + 0.5) / n) * shutter, halton(i + 1, 2), halton(i + 1, 3), i, n)
      const c = s.camera, a = halton(i + 1, 5) * Math.PI * 2, q = Math.sqrt(halton(i + 1, 7)) * (s.aperture ?? 0.02)
      c.lookAt(s.focus); c.updateMatrixWorld(); right.setFromMatrixColumn(c.matrixWorld, 0); up.setFromMatrixColumn(c.matrixWorld, 1)
      c.position.addScaledVector(right, Math.cos(a) * q).addScaledVector(up, Math.sin(a) * q); c.lookAt(s.focus)
      c.setViewOffset(RW, RH, halton(i + 1, 11) - 0.5, halton(i + 1, 13) - 0.5, RW, RH); c.updateMatrixWorld()
      s.before?.(r)
      r.setRenderTarget(rt); r.render(s.scene, c)
      blit(add, sum)
    }
    blit(bright, b1, true)
    for (const w of [1, 2.6]) { blur.uniforms.a.value = b1.texture; blur.uniforms.d.value.set(w / 270, 0); blit(blur, b2, true); blur.uniforms.a.value = b2.texture; blur.uniforms.d.value.set(0, w / 480); blit(blur, b1, true) }
    grade.uniforms.e.value = exposure; grade.uniforms.f.value = Math.round(t * 30) % 97; grade.uniforms.vig.value = vignette
    blit(grade, null, true)
  }
  return { renderer: r, shot, target: () => target(RW, RH, true), size: [RW, RH] }
}
