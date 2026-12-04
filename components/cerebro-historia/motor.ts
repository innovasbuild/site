/**
 * Motor de la historia del cerebro: un cerebro de partículas en un canvas que cambia de forma según la sección
 * que se está leyendo. Es el port parametrizado de la presentación GAIA: N lóbulos, N fases, escenas opcionales.
 *
 * Escenas (atributo data-scene de cada sección):
 * - brain: el cerebro entero, girando.
 * - chaos: el cerebro roto en islas, una por nodo con nombre.
 * - idea: el cerebro rearmado con sus lóbulos; la cámara entra a cada lóbulo y muestra los nombres de sus nodos.
 * - dim / dim2: el cerebro de fondo, corrido a un costado y atenuado, mientras se lee.
 * - phases: el cerebro de costado, que se enciende fase por fase.
 * - end: el cerebro entero, de costado, para el cierre.
 *
 * Ganchos en el DOM, todos dentro de la raíz (data-ch):
 * lienzo (canvas), barra (avance), hoy + dolor (dolores que se encienden de a uno), idea + blk (un bloque de texto
 * por momento de la idea: vista general, uno por lóbulo, cierre), etapas + etapas-txt + fase + paso.
 * Los elementos con data-rv aparecen al entrar en pantalla y los data-count cuentan desde cero.
 * Sin JS todo queda visible y quieto; con "reducir movimiento" no hay animación.
 */

export interface LobuloMotor {
  nombre: string
  color: string
  nodos: { nombre: string; fase?: number }[]
}

export interface ConfigMotor {
  sistema: string
  lobulos: LobuloMotor[]
  /** Color del centro y de las neuronas sueltas. */
  centro: string
  /** Color de las conexiones entre neuronas. */
  red: string
  /** Fondo de la historia, para el contorno de los nombres. */
  fondo: string
}

type V3 = [number, number, number]
interface Nodo {
  k: "g" | "s" | "c" | "a"
  seg: number
  r: number
  d: number
  ph: number
  lit: number
  name?: string
  fase?: number
}
interface Arista { a: number; b: number; vis: number; seg?: number }
interface Cam { fx: number; fy: number; fz: number; ox: number; oy: number; sc: number; al: number; pitch: number; spin: number; yaw: number; lock: number }
interface Escena { L: number; g: number; seg?: number; ph?: number; cam: (m: boolean) => Partial<Cam>; c: Cam }

const TAU = Math.PI * 2
const HP = Math.PI / 2
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export function iniciarMotor(root: HTMLElement, cfg: ConfigMotor): () => void {
  const q = <T extends Element>(s: string) => root.querySelector<T>(`[data-ch="${s}"]`)
  const qa = <T extends Element>(s: string) => [...root.querySelectorAll<T>(`[data-ch="${s}"]`)]
  const cv = q<HTMLCanvasElement>("lienzo")
  const ctx = cv?.getContext("2d")
  if (!cv || !ctx) return () => {}

  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches
  root.classList.add("ch-js")
  const FONT = getComputedStyle(root).fontFamily || "system-ui, sans-serif"
  const SEG = cfg.lobulos
  const NS = SEG.length
  const CY = cfg.centro

  let seed = 20261130
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  /* ---------- el cerebro: cada lóbulo es un segmento ---------- */
  const sph = (): V3 => {
    const u = rnd() * 2 - 1, th = rnd() * TAU, s = Math.sqrt(1 - u * u)
    return [s * Math.cos(th), u, s * Math.sin(th)]
  }
  // de una dirección en la esfera a la superficie de un hemisferio
  const cortex = (a: number, b: number, c: number, s: number): V3 => {
    const w = 1 + 0.075 * Math.sin(9 * b + 3 * c) * Math.cos(7 * c)
    const x = s * (0.04 + Math.abs(a) * 0.46 * w)
    let y = b * 0.5 * w + 0.06
    const z = c * 0.74 * w
    if (y < -0.16) y = -0.16 + (y + 0.16) * 0.42
    y += 0.1 * Math.exp(-Math.pow((z + 0.08) / 0.5, 2)) - 0.04
    return [x, y, z]
  }
  const onSurf = (b: number, c: number): V3 => {
    const m = b * b + c * c
    if (m > 0.9) { const f = Math.sqrt(0.9 / m); b *= f; c *= f }
    const p = cortex(Math.sqrt(1 - b * b - c * c), b, c, 1)
    return [p[0] * 1.07, p[1], p[2]]
  }
  // Centros de los lóbulos: repartidos sobre el arco del cerebro, de la base frontal a la nuca.
  const HUB: [number, number][] = SEG.map((_, k) => {
    const phi = NS === 1 ? 0.6 : -1.05 + (k * 4.07) / (NS - 1)
    return [0.72 * Math.sin(phi), 0.72 * Math.cos(phi)]
  })

  const small = Math.min(innerWidth, innerHeight) < 760
  const N = RM ? 220 : small ? 300 : 560
  const nodes: Nodo[] = []
  const P0: V3[] = []
  const put = (k: Nodo["k"], p: V3, o: Partial<Nodo> = {}) => {
    nodes.push(Object.assign({ k, seg: -1, r: 1.5 + rnd() * 1.8, d: rnd(), ph: rnd() * TAU, lit: 1 }, o))
    P0.push(p)
  }
  put("g", [0, 0.1, 0], { r: 15 })
  SEG.forEach((_, i) => put("s", onSurf(HUB[i][0], HUB[i][1]), { seg: i, r: 8 }))
  const hubP = SEG.map((_, i) => P0[1 + i])
  // lóbulo de un punto: el centro más cercano mirando el cerebro de costado
  const lobe = (p: V3) => {
    let best = 0, bd = Infinity
    hubP.forEach((h, k) => { const d = (p[1] - h[1]) ** 2 + (p[2] - h[2]) ** 2; if (d < bd) { bd = d; best = k } })
    return { seg: best }
  }

  // fases: en qué fase se enciende cada nodo con nombre
  const F = Math.max(1, qa("fase").length)
  const sinFase: { i: number; j: number }[] = []
  SEG.forEach((s, i) => s.nodos.forEach((_, j) => sinFase.push({ i, j })))
  sinFase.sort((a, b) => a.j - b.j || a.i - b.i) // de a uno por lóbulo, como en GAIA
  const total = sinFase.length
  const faseAuto = new Map<string, number>()
  sinFase.forEach((o, n) => faseAuto.set(`${o.i}:${o.j}`, F === 1 ? 0 : 1 + Math.floor((n * (F - 1)) / Math.max(1, total))))

  SEG.forEach((s, i) => s.nodos.forEach((nodo, j) => {
    const a = (j / s.nodos.length) * TAU + 0.6 + i
    const fase = nodo.fase ?? faseAuto.get(`${i}:${j}`) ?? 0
    put("c", onSurf(HUB[i][0] + Math.sin(a) * 0.24, HUB[i][1] + Math.cos(a) * 0.24), { seg: i, r: 5, name: nodo.nombre, fase: clamp(fase, 0, F - 1) })
  }))

  ;(() => {
    const nA = N - nodes.length, nIn = (nA * 0.1) | 0, nCer = (nA * 0.12) | 0, nStem = (nA * 0.05) | 0, nSurf = (nA * 0.42) | 0
    let left = nA - nIn - nCer - nStem - nSurf
    while (left > 0) { // pliegues: hileras de neuronas que serpentean por la superficie
      let u = rnd() * 1.3 - 0.45, th = rnd() * Math.PI, h = rnd() * TAU
      const s = rnd() < 0.5 ? -1 : 1
      for (let k = (6 + rnd() * 9) | 0; k > 0 && left > 0; k--, left--) {
        const qq = Math.sqrt(Math.max(0, 1 - u * u)), p = cortex(qq * Math.sin(th), u, qq * Math.cos(th), s)
        put("a", p, lobe(p))
        h += (rnd() - 0.5) * 1.6; u = clamp(u + Math.sin(h) * 0.085, -0.55, 0.96); th += (Math.cos(h) * 0.085) / Math.max(0.35, qq)
      }
    }
    for (let i = 0; i < nSurf; i++) { const [a, b, c] = sph(), p = cortex(a, b, c, rnd() < 0.5 ? -1 : 1); put("a", p, lobe(p)) }
    for (let i = 0; i < nIn; i++) {
      const [a, b, c] = sph(), qq = cortex(a, b, c, rnd() < 0.5 ? -1 : 1), f = 0.35 + rnd() * 0.5
      const p: V3 = [qq[0] * f, qq[1] * f + (1 - f) * 0.1, qq[2] * f]
      put("a", p, lobe(p))
    }
    for (let i = 0; i < nCer; i++) { const [a, b, c] = sph(); put("a", [a * 0.3, -0.36 + b * 0.14, -0.5 + c * 0.2]) }
    for (let i = 0; i < nStem; i++) { const t = rnd(); put("a", [(rnd() - 0.5) * 0.07, -0.38 - t * 0.42, -0.26 + t * 0.1 + (rnd() - 0.5) * 0.06]) }
  })()
  const N2 = nodes.length
  const amb: number[] = [], cos: number[] = []
  nodes.forEach((n, i) => { if (n.k === "a") amb.push(i); if (n.k === "c") cos.push(i) })
  const cosBy = SEG.map((_, k) => cos.filter((i) => nodes[i].seg === k))

  // disperso: una isla por nodo con nombre
  const L: V3[][] = [P0, []]
  const isl = new Int16Array(N2)
  const nIsl = Math.max(1, cos.length)
  amb.forEach((i, j) => (isl[i] = j % nIsl))
  cos.forEach((i, j) => (isl[i] = j))
  const islands: V3[] = Array.from({ length: nIsl }, () => [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1])
  const offs: V3[] = nodes.map(() => { const p = sph(), r = 0.05 + rnd() * 0.15; return [p[0] * r, p[1] * r, p[2] * r] })
  const segR: V3[] = SEG.map(() => [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1])
  function buildChaos(port: boolean) {
    const bx = port ? 0.72 : 1.5, by = port ? 1.35 : 0.78, bz = 0.5
    nodes.forEach((n, i) => {
      if (n.k === "g") L[1][i] = [0, 0, 0]
      else if (n.k === "s") { const p = segR[n.seg]; L[1][i] = [p[0] * bx, p[1] * by, p[2] * bz] }
      else { const p = islands[isl[i]], o = n.k === "c" ? [0, 0, 0] : offs[i]; L[1][i] = [p[0] * bx + o[0], p[1] * by + o[1], p[2] * bz + o[2]] }
    })
  }
  buildChaos(innerHeight > innerWidth)

  /* ---------- conexiones ---------- */
  const edges: Arista[] = [], struct: Arista[] = []
  ;(() => {
    const seen = new Set<string>()
    const add = (a: number, b: number) => { const k = a < b ? a + "_" + b : b + "_" + a; if (a === b || seen.has(k)) return; seen.add(k); edges.push({ a, b, vis: 0 }) }
    const first = 1 + NS
    for (let i = first; i < N2; i++) { // vecinos más cercanos en el cerebro
      const best: [number, number][] = []
      for (let j = first; j < N2; j++) {
        if (i === j) continue
        const dx = P0[i][0] - P0[j][0], dy = P0[i][1] - P0[j][1], dz = P0[i][2] - P0[j][2], d = dx * dx + dy * dy + dz * dz
        if (best.length < 3) { best.push([d, j]); best.sort((x, y) => x[0] - y[0]) }
        else if (d < best[2][0]) { best[2] = [d, j]; best.sort((x, y) => x[0] - y[0]) }
      }
      best.forEach((b) => add(i, b[1]))
    }
    if (cos.length) amb.forEach((i) => add(i, cos[isl[i]])) // islas
    nodes.forEach((n, i) => {
      if (n.k === "s") struct.push({ a: 0, b: i, seg: n.seg, vis: 0 })
      if (n.k === "c") struct.push({ a: 1 + n.seg, b: i, seg: n.seg, vis: 0 })
    })
  })()

  /* ---------- escenas y cámara ---------- */
  const CAM: Cam = { fx: 0, fy: 0, fz: 0, ox: 0, oy: 0, sc: 0.44, al: 1, pitch: 0.12, spin: 1, yaw: 0, lock: 0 }
  const CK = Object.keys(CAM) as (keyof Cam)[]
  let W = 0, H = 0, DPR = 1, REM = 17, mob = false
  const sm = () => W < 480 && H < 740 // celular chico
  let phS = 120
  const esc = (capa: number, g: number, cam: Escena["cam"], extra: Partial<Escena> = {}): Escena => ({ L: capa, g, cam, c: { ...CAM }, ...extra })
  const SC: Record<string, Escena> = {
    brain: esc(0, 1, (m) => ({ oy: m ? (sm() ? -0.26 : -0.2) : -0.2, sc: m ? (sm() ? 0.4 : 0.5) : 0.42 })),
    chaos: esc(1, 0.1, (m) => ({ sc: 0.42, al: m ? 0.32 : 0.5, pitch: 0.1, spin: 0.5 })),
    idea: esc(0, 1, (m) => ideaKeys(m)[0], { seg: 1 }),
    dim: esc(0, 0.6, (m) => ({ ox: m ? 0 : 0.3, sc: m ? 0.62 : 0.52, al: m ? 0.1 : 0.17, spin: 0.7 })),
    phases: esc(0, 1, (m) => ({ fy: 0.08, ox: m ? 0 : 0.24, oy: m ? (84 + 0.58 * phS) / H - 0.5 : 0.01, sc: m ? phS / Math.min(W, H) : 0.46, yaw: HP + 0.12, lock: 1, pitch: 0.14, spin: 0 }), { seg: 1, ph: 1 }),
    dim2: esc(0, 0.6, (m) => ({ ox: m ? 0 : -0.32, sc: m ? 0.62 : 0.52, al: m ? 0.1 : 0.15, spin: 0.7 })),
    end: esc(0, 1, (m) => ({ fy: 0.1, oy: m ? -0.15 : -0.2, sc: m ? 0.46 : 0.38, yaw: HP + 0.1, lock: 1, pitch: 0.14, spin: 0 }), { seg: 1 }),
  }
  // la idea: vista general, un acercamiento por lóbulo y vuelta atrás
  function ideaKeys(m: boolean): Cam[] {
    const ov: Partial<Cam> = { fy: 0.1, sc: m ? 0.52 : 0.5, ox: m ? 0 : 0.2, oy: m ? -0.13 : 0.02, yaw: HP + 0.1, pitch: 0.14, lock: 1, spin: 0 }
    const ks: Partial<Cam>[] = [ov]
    hubP.forEach((h) => ks.push({
      fx: h[0] * 0.8, fy: h[1] * 0.85 + 0.02, fz: h[2] * 0.85, sc: m ? 0.78 : 0.9, ox: m ? 0 : 0.2, oy: m ? -0.17 : 0.02,
      yaw: HP + clamp(h[2] * 1.1, -0.7, 0.7), pitch: clamp(0.14 + (h[1] - 0.1) * 1.1, -0.1, 0.5), lock: 1, spin: 0,
    }))
    ks.push({ ...ov, sc: m ? 0.48 : 0.46, yaw: HP - 0.15 })
    return ks.map((k) => ({ ...CAM, ...k }))
  }
  const mix = (a: Cam, b: Cam, t: number, o: Cam) => { for (const k of CK) o[k] = lerp(a[k], b[k], t); return o }
  const secs = [...root.querySelectorAll<HTMLElement>("[data-scene]")].map((el) => ({ el, sc: SC[el.dataset.scene ?? ""] ?? SC.brain, top: 0, bot: 0 }))
  if (!secs.length) return () => root.classList.remove("ch-js")

  /* ---------- lienzo ---------- */
  const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255] }
  const hexA = (h: string, a: number | string) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})` }
  const sprites: Record<string, HTMLCanvasElement> = {}
  function sprite(col: string) {
    if (sprites[col]) return sprites[col]
    const c = document.createElement("canvas"); c.width = c.height = 64
    const g = c.getContext("2d")!, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    gr.addColorStop(0, "#fff"); gr.addColorStop(0.16, col); gr.addColorStop(0.42, hexA(col, 0.3)); gr.addColorStop(1, hexA(col, 0))
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
    return (sprites[col] = c)
  }
  ;["#FFFFFF", CY, ...SEG.map((s) => s.color)].forEach(sprite)
  const [rr, rg, rb] = rgb(cfg.red)

  /* ---------- medidas y scroll ---------- */
  const bar = q<HTMLElement>("barra")
  const pxEls = [...root.querySelectorAll<HTMLElement>("[data-px]")].map((el) => ({ el, s: +(el.dataset.px ?? 0), mid: 0 }))
  const hoy = q<HTMLElement>("hoy"), idea = q<HTMLElement>("idea"), etapas = q<HTMLElement>("etapas")
  const pains = qa<HTMLElement>("dolor"), blks = qa<HTMLElement>("blk"), phEls = qa<HTMLElement>("fase"), stepEls = qa<HTMLElement>("paso")
  const box = new Map<HTMLElement, { t: number; h: number }>()
  const FW = SEG.map(() => 0) // cuánto está enfocado cada lóbulo
  let keys: Cam[] = ideaKeys(false)
  let rootTop = 0, rootH = 1, dirty = true, A = SC.brain, B = SC.brain, T = 0, phase = 0
  function measure() {
    const dpr = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.5 : 2)
    if (innerWidth !== W || innerHeight !== H || dpr !== DPR) {
      const re = innerWidth !== W || innerHeight > innerWidth !== H > W
      W = innerWidth; H = innerHeight; DPR = dpr; mob = W < 760
      cv!.width = W * DPR; cv!.height = H * DPR
      if (re) buildChaos(H > W)
    }
    const mn = Math.min(W, H), txt = q<HTMLElement>("etapas-txt")
    phS = clamp((H - (txt ? txt.getBoundingClientRect().height : 0) - 110) / 1.4, 0.18 * mn, 0.36 * mn)
    keys = ideaKeys(mob)
    Object.values(SC).forEach((s) => (s.c = { ...CAM, ...s.cam(mob) }))
    REM = parseFloat(getComputedStyle(root).fontSize) || 17
    const y = scrollY
    secs.forEach((s) => { const r = s.el.getBoundingClientRect(); s.top = r.top + y; s.bot = r.bottom + y })
    pxEls.forEach((o) => { o.el.style.translate = ""; const r = o.el.getBoundingClientRect(); o.mid = r.top + y + r.height / 2 })
    for (const el of [hoy, idea, etapas]) if (el) { const r = el.getBoundingClientRect(); box.set(el, { t: r.top + y, h: r.height }) }
    const rbox = root.getBoundingClientRect(); rootTop = rbox.top + y; rootH = rbox.height
    dirty = true
  }
  const prog = (el: HTMLElement, y: number) => { const b = box.get(el); return b ? clamp((y - b.t) / Math.max(1, b.h - H)) : 0 }
  function onScroll(y: number) {
    if (bar) bar.style.transform = `scaleX(${clamp((y - rootTop) / Math.max(1, rootH - H))})`
    // escena del cerebro
    const c = y + H * 0.5, z = H * 0.38
    let i = secs.findIndex((s) => c < s.bot); if (i < 0) i = secs.length - 1
    const s = secs[i]
    if (i < secs.length - 1 && c > s.bot - z) { A = s.sc; B = secs[i + 1].sc; T = smooth(clamp((c - (s.bot - z)) / (2 * z))) }
    else if (i > 0 && c < s.top + z) { A = secs[i - 1].sc; B = s.sc; T = smooth(clamp((c - (s.top - z)) / (2 * z))) }
    else { A = B = s.sc; T = 0 }
    if (!RM) pxEls.forEach((o) => { o.el.style.translate = `0 ${((o.mid - c) * -o.s).toFixed(1)}px` })
    // hoy: los dolores se iluminan de a uno
    if (hoy && pains.length) {
      const p = prog(hoy, y), done = p > 0.86, ix = Math.min(pains.length - 1, Math.floor((p / 0.86) * pains.length))
      pains.forEach((e, k) => { e.classList.toggle("on", !done && k === ix); e.classList.toggle("past", !done && k < ix) })
      hoy.classList.toggle("resolved", done)
    }
    // la idea: vista general, un acercamiento a cada lóbulo y cierre
    if (idea) {
      const M = keys.length, sM = Math.min(M - 0.001, prog(idea, y) * M), a = sM | 0, b = Math.min(M - 1, a + 1), t = smooth(clamp((sM - a - 0.6) / 0.4))
      mix(keys[a], keys[b], t, SC.idea.c)
      for (let k = 0; k < NS; k++) FW[k] = (a === k + 1 ? 1 - t : 0) + (b === k + 1 ? t : 0)
      const step = t > 0.5 ? b : a
      blks.forEach((e, k) => e.classList.toggle("on", k === step))
    }
    // etapas
    if (etapas && phEls.length) {
      phase = Math.min(F - 1, Math.floor(prog(etapas, y) * F))
      phEls.forEach((e, k) => e.classList.toggle("on", k === phase))
      stepEls.forEach((e, k) => e.classList.toggle("on", k <= phase))
    }
  }

  /* ---------- dibujo ---------- */
  const X = new Float32Array(N2), Y = new Float32Array(N2), Fz = new Float32Array(N2), PX = new Float32Array(N2), PY = new Float32Array(N2), PZ = new Float32Array(N2), BR = new Float32Array(N2)
  const pulses = Array.from({ length: RM ? 0 : small ? 28 : 54 }, () => ({ e: null as Arista | null, t: 1, v: 0, st: false }))
  const cam = { ...CAM }, tgt = { ...CAM }, fw = SEG.map(() => 0), frac = SEG.map(() => 1)
  let camOk = false, ang = 0.6, last = 0, lastY = -1, mx = 0, my = 0, tx = 0, ty = 0, visible = true, raf = 0, alive = true
  const onPointer = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5 }
  addEventListener("pointermove", onPointer, { passive: true })
  const lbl = (t: string, x: number, y: number) => { ctx.strokeText(t, x, y); ctx.fillText(t, x, y) }
  function names(k: number, al: number, fs: number) { // nodos del lóbulo enfocado, sin pisarse
    const hub = 1 + k
    ctx!.fillStyle = "#F6F4EF"; ctx!.globalAlpha = al; ctx!.textAlign = "left"
    for (const sd of [1, -1]) {
      const g = cosBy[k].filter((i) => (X[i] >= X[hub] ? 1 : -1) === sd).sort((p, qq) => Y[p] - Y[qq])
      let prev = -1e9
      for (const i of g) {
        const y = Math.max(Y[i], prev + fs * 1.4); prev = y
        const name = nodes[i].name ?? "", tw = ctx!.measureText(name).width
        const x = clamp(sd > 0 ? X[i] + fs * 0.9 : X[i] - fs * 0.9 - tw, 12, Math.max(12, W - 12 - tw))
        lbl(name, x, y + fs * 0.35)
      }
    }
  }
  const litN = (i: number) => (nodes[i].fase ?? 0) <= phase
  function frame(now: number) {
    if (!alive) return
    raf = requestAnimationFrame(frame)
    if (!visible) return
    const dt = clamp(now - last || 16, 0, 50); last = now
    const y = scrollY, moved = y !== lastY
    if (moved || dirty) { const dy = lastY >= 0 ? y - lastY : 0; onScroll(y); lastY = y; if (!RM) ang += dy * 0.0007 * (1 - lerp(A.c.lock, B.c.lock, T)) }
    if (RM && !moved && !dirty) return
    dirty = false
    mix(A.c, B.c, T, tgt); tgt.al = lerp(A.c.al, B.c.al, A.c.al < B.c.al ? T * T * T : 1 - Math.pow(1 - T, 3))
    const kc = RM || !camOk ? 1 : 1 - Math.exp(-dt * 0.012); camOk = true
    for (const k of CK) cam[k] = k === "lock" || k === "yaw" ? tgt[k] : cam[k] + (tgt[k] - cam[k]) * kc
    const gA = lerp(A.g, B.g, T), wSeg = (A.seg ? 1 - T : 0) + (B.seg ? T : 0), wPh = (A.ph ? 1 - T : 0) + (B.ph ? T : 0), wId = (A === SC.idea ? 1 - T : 0) + (B === SC.idea ? T : 0)
    let fAny = 0
    for (let k = 0; k < NS; k++) { fw[k] = FW[k] * wId; fAny += fw[k] }
    const inPh = wPh > 0.5
    const fracAll = inPh ? cos.filter(litN).length / Math.max(1, cos.length) : 1
    for (let k = 0; k < NS; k++) frac[k] = inPh ? cosBy[k].filter(litN).length / Math.max(1, cosBy[k].length) : 1
    // giro: libre, o de costado cuando la escena lo pide
    if (cam.lock > 0.001) {
      const yt = A.c.lock && B.c.lock ? cam.yaw : A.c.lock ? A.c.yaw : B.c.yaw
      let d = (yt - ang) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU
      ang += d * (RM ? 1 : Math.min(1, dt * 0.006 * cam.lock))
    }
    if (!RM) ang += dt * 0.00017 * cam.spin
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05
    const free = 1 - 0.7 * cam.lock, th = ang + mx * 0.5 * free + (RM ? 0 : Math.sin(now * 0.0004) * 0.07 * cam.lock), ph = cam.pitch + my * 0.25 * free
    const cT = Math.cos(th), sT = Math.sin(th), cP = Math.cos(ph), sP = Math.sin(ph)
    const S = cam.sc * Math.min(W, H), cx = W * (0.5 + cam.ox), cy = H * (0.5 + cam.oy), LA = L[A.L], LB = L[B.L], wob = RM ? 0 : 0.007, ease = RM ? 1 : 1 - Math.exp(-dt * 0.0045)
    for (let i = 0; i < N2; i++) {
      const n = nodes[i], t = A.L === B.L ? 0 : smooth(clamp(T * 1.6 - n.d * 0.6)), a = LA[i], b = LB[i]
      const w = n.k === "a" ? Math.sin(now * 0.0011 + n.ph) * wob : 0
      const x = lerp(a[0], b[0], t) + w, yy = lerp(a[1], b[1], t) + w * 0.7, zz = lerp(a[2], b[2], t)
      PX[i] = x; PY[i] = yy; PZ[i] = zz
      const xr = x - cam.fx, yr = yy - cam.fy, zr = zz - cam.fz
      const x1 = xr * cT + zr * sT, z1 = -xr * sT + zr * cT, y1 = yr * cP - z1 * sP, z2 = yr * sP + z1 * cP, f = 4 / (4 + z2)
      X[i] = cx + x1 * f * S; Y[i] = cy - y1 * f * S; Fz[i] = f
      // brillo: las etapas encienden el cerebro de a poco; el acercamiento atenúa lo que no se mira
      let br = 1
      if (n.k !== "g") {
        const tg = n.k === "c" ? (inPh && !litN(i) ? 0 : 1) : n.k === "s" ? (frac[n.seg] > 0 ? 1 : 0) : n.d < (n.seg < 0 ? fracAll : frac[n.seg]) ? 1 : 0
        n.lit += (tg - n.lit) * ease
        br = lerp(1, 0.1 + 0.9 * n.lit, wPh)
        if (fAny > 0.01) br *= lerp(1, n.seg < 0 ? 0.3 : 0.2 + (0.8 * fw[n.seg]) / fAny, fAny)
      }
      BR[i] = br
    }
    ctx!.setTransform(DPR, 0, 0, DPR, 0, 0); ctx!.clearRect(0, 0, W, H); ctx!.globalCompositeOperation = "lighter"
    // conexiones entre neuronas: se ven solo si están cerca
    const bk: number[][] = [[], [], [], []], dm = 0.3
    for (const e of edges) {
      const dx = PX[e.a] - PX[e.b], dy = PY[e.a] - PY[e.b], dz = PZ[e.a] - PZ[e.b], d = Math.sqrt(dx * dx + dy * dy + dz * dz)
      let v = 1 - d / dm; if (v <= 0) { e.vis = 0; continue }
      v *= clamp((Fz[e.a] + Fz[e.b]) * 0.5 - 0.45, 0.25, 1) * (BR[e.a] + BR[e.b]) * 0.5; e.vis = v
      bk[Math.min(3, (v * 4) | 0)].push(X[e.a], Y[e.a], X[e.b], Y[e.b])
    }
    ctx!.lineWidth = 1
    bk.forEach((p, k) => {
      if (!p.length) return
      ctx!.strokeStyle = `rgba(${rr},${rg},${rb},${((k + 1) * 0.085 * cam.al).toFixed(3)})`; ctx!.beginPath()
      for (let j = 0; j < p.length; j += 4) { ctx!.moveTo(p[j], p[j + 1]); ctx!.lineTo(p[j + 2], p[j + 3]) }
      ctx!.stroke()
    })
    // del centro a cada lóbulo y a cada nodo
    for (const e of struct) {
      e.vis = wSeg * BR[e.b]; if (e.vis < 0.01) continue
      ctx!.strokeStyle = hexA(SEG[e.seg!].color, (e.vis * 0.6 * cam.al).toFixed(3)); ctx!.lineWidth = e.a ? 1.1 : 1.8
      ctx!.beginPath(); ctx!.moveTo(X[e.a], Y[e.a]); ctx!.lineTo(X[e.b], Y[e.b]); ctx!.stroke()
    }
    // pulsos que viajan por las conexiones
    for (const p of pulses) {
      p.t += p.v * dt
      if (p.t >= 1 || !p.e || p.e.vis < 0.12) {
        p.e = null
        for (let k = 0; k < 6 && !p.e; k++) {
          const st = wSeg > 0.5 && Math.random() < 0.5, pool = st ? struct : edges, e = pool[(Math.random() * pool.length) | 0]
          if (e && e.vis > 0.25) { p.e = e; p.st = st; p.t = 0; p.v = 0.0006 + Math.random() * 0.0011 }
        }
        if (!p.e) continue
      }
      const e = p.e, t = p.st ? 1 - p.t : p.t, x = lerp(X[e.a], X[e.b], t), yy = lerp(Y[e.a], Y[e.b], t), r = p.st ? 9 : 6
      ctx!.globalAlpha = Math.sin(p.t * Math.PI) * cam.al
      ctx!.drawImage(sprite(p.st ? SEG[e.seg!].color : "#FFFFFF"), x - r, yy - r, r * 2, r * 2)
    }
    // nodos
    const zs = clamp(Math.sqrt(cam.sc / 0.44), 0.85, 1.5)
    for (let i = N2 - 1; i >= 0; i--) {
      const n = nodes[i], f = Fz[i]
      let al = clamp(0.3 + (f - 0.78) * 1.6, 0.2, 1) * cam.al * BR[i], r = n.r * f * zs
      const w = n.seg < 0 ? 0 : wSeg
      if (n.k === "g") {
        al = gA * cam.al * (1 - 0.45 * fAny); r *= 1 + (RM ? 0 : 0.06 * Math.sin(now * 0.002))
        const h = r * 11; ctx!.globalAlpha = al * 0.3; ctx!.drawImage(sprite(CY), X[i] - h / 2, Y[i] - h / 2, h, h)
      } else if (n.k !== "a") {
        r *= lerp(n.k === "s" ? 0.3 : 0.45, 1, wSeg); al = cam.al * lerp(0.55, 1, wSeg) * BR[i]
        if (inPh && n.lit < 0.6) {
          ctx!.globalAlpha = 0.5 * cam.al * wPh; ctx!.strokeStyle = SEG[n.seg].color; ctx!.lineWidth = 1
          ctx!.beginPath(); ctx!.arc(X[i], Y[i], (n.k === "s" ? 9 : 6.5) * f * zs, 0, TAU); ctx!.stroke()
        }
      }
      const d = r * 5.2, x = X[i] - d / 2, yy = Y[i] - d / 2
      if (w < 0.98) { ctx!.globalAlpha = al * (1 - w); ctx!.drawImage(sprite(n.k === "g" ? "#FFFFFF" : CY), x, yy, d, d) }
      if (w > 0.02) { ctx!.globalAlpha = al * w; ctx!.drawImage(sprite(SEG[n.seg].color), x, yy, d, d) }
    }
    // nombres
    ctx!.globalCompositeOperation = "source-over"
    const wLab = clamp((wSeg - 0.8) / 0.2) * clamp((cam.al - 0.6) / 0.3)
    if (wLab > 0.03) {
      const fs = REM * 0.9
      ctx!.lineJoin = "round"; ctx!.lineWidth = fs * 0.3; ctx!.strokeStyle = hexA(cfg.fondo, 0.9)
      ctx!.textAlign = "center"; ctx!.font = `600 ${fs * 1.1}px ${FONT}`; ctx!.fillStyle = "#fff"
      ctx!.globalAlpha = wLab * gA * (1 - 0.7 * fAny) * (mob ? 1 - wPh : 1); lbl(cfg.sistema, X[0], Y[0] - 22 * Fz[0] * zs - 6)
      ctx!.font = `600 ${fs}px ${FONT}`; ctx!.textBaseline = "middle"
      for (let k = 0; k < NS; k++) {
        const i = 1 + k, al = wLab * clamp(0.3 + BR[i]) * (1 - fw[k])
        if (al < 0.03 || X[i] < -30 || X[i] > W + 30) continue
        const abajo = Y[i] > Y[0] + 8
        let dx = X[i] - X[0], dy = Y[i] - Y[0]
        const dl = Math.hypot(dx, dy)
        if (dl < 24) { dx = 0; dy = -1 } else { dx /= dl; dy /= dl }
        const off = 14 * Fz[i] * zs + fs * 1.2, tw = ctx!.measureText(SEG[k].nombre).width / 2 + 10
        ctx!.globalAlpha = al * (mob ? 1 - wPh : 1); ctx!.fillStyle = SEG[k].color
        if (mob) lbl(SEG[k].nombre, clamp(X[i] + dx * (off + tw * 0.5), tw, Math.max(tw, W - tw)), Y[i] + dy * off)
        else lbl(SEG[k].nombre, X[i], abajo ? Y[i] + 12 * Fz[i] * zs + fs * 0.9 : Y[i] - 12 * Fz[i] * zs - fs * 0.6)
      }
      ctx!.textBaseline = "alphabetic"; ctx!.font = `400 ${fs}px ${FONT}`
      for (let k = 0; k < NS; k++) if (fw[k] > 0.03) names(k, fw[k] * wLab, fs)
    }
    ctx!.globalAlpha = 1
  }

  /* ---------- aparición y contadores ---------- */
  const fmt = (n: number, el: HTMLElement) => Math.round(n).toLocaleString(el.closest("[lang]")?.getAttribute("lang") === "en" ? "en-US" : "es-AR")
  function count(el: HTMLElement) {
    const to = +(el.dataset.count ?? 0), pre = el.dataset.pre ?? "", suf = el.dataset.suf ?? "", t0 = performance.now(), dur = 1400
    if (RM) return
    const tick = (t: number) => { const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = pre + fmt(to * e, el) + suf; if (k < 1) requestAnimationFrame(tick) }
    requestAnimationFrame(tick)
  }
  const observers: (IntersectionObserver | ResizeObserver)[] = []
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add("in")
      e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(count)
      io.unobserve(e.target)
    }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" })
    root.querySelectorAll("[data-rv]").forEach((el) => io.observe(el))
    // fuera de pantalla no se dibuja
    const vis = new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); dirty = true })
    vis.observe(root)
    observers.push(io, vis)
  } else root.querySelectorAll("[data-rv]").forEach((el) => el.classList.add("in"))

  /* ---------- arranque ---------- */
  let rt: ReturnType<typeof setTimeout> | undefined, rq: ReturnType<typeof setTimeout> | undefined
  const onResize = () => { clearTimeout(rt); rt = setTimeout(measure, 120) }
  addEventListener("resize", onResize)
  addEventListener("load", measure)
  if ("ResizeObserver" in window) { const ro = new ResizeObserver(() => { clearTimeout(rq); rq = setTimeout(measure, 60) }); ro.observe(root); observers.push(ro) }
  document.fonts?.ready.then(() => alive && measure())
  measure()
  raf = requestAnimationFrame(frame)

  return () => {
    alive = false
    cancelAnimationFrame(raf)
    clearTimeout(rt); clearTimeout(rq)
    removeEventListener("pointermove", onPointer)
    removeEventListener("resize", onResize)
    removeEventListener("load", measure)
    observers.forEach((o) => o.disconnect())
    root.classList.remove("ch-js")
  }
}
