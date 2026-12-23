"use client"

// Festive snowfall (December to 5 January). Flakes settle on anything marked
// data-snow-ledge; brushing a pile with the cursor rolls it into a realistic snowball.

import { useEffect, useRef } from "react"
import { isFestiveSeason } from "@/lib/festive-season"

type Flake = {
  x: number
  y: number
  z: number // depth: 0 = far, 1 = near
  r: number
  speed: number
  sway: number
  phase: number
  opacity: number
  rot: number
  spin: number
  kind: 0 | 1 | 2 // 0 = soft dot, 1 = simple crystal, 2 = detailed crystal
  vx: number // real velocity, px/s
  vy: number
  agility: number // how quickly air moves it (light flakes follow the air more)
  flutterHz: number // how fast it rocks side to side as it falls
  flutterAmp: number
}

// A compacted clump of snow that was swept off a pile
type Ball = {
  x: number
  mass: number // snow area in px²
  vx: number
  angle: number
  seed: number
}

// A ball or chunk that has fallen off an edge or burst apart
type Drop = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  angle: number
  spin: number
  seed: number
  fallen: number
  maxFall: number
}

// A broken-off arm of a shattered snowflake
type Shard = { x: number; y: number; vx: number; vy: number; rot: number; spin: number; len: number; life: number; max: number }

// Tiny powder particles thrown up when snow is brushed or a ball breaks apart
type Puff = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number }

type Ledge = {
  el: Element
  side: "top" | "bottom"
  bins: Float32Array
  balls: Ball[]
  seed: number
  cap: number // tallest this pile can grow
  rate: number // how fast new snow settles on it
  left: number
  y: number
  w: number
}

const BIN = 4 // px per snow-pile column
const MAX_PILE = 11 // px, how high a pile can eventually grow
const GROUND_CAP = 26 // px, the drift along the end of the page can grow taller
const ACCUMULATE = 0.07 // px per second per column of ongoing snowfall settling
const SWEEP_RADIUS = 16 // px around the cursor that gets swept
const SWEEP_MIN_SPEED = 28 // px/s the cursor must move to sweep
const GRAVITY = 1100 // px/s²

// Two looks: bright glacier-shaded snow for the dark Studio edition, and
// cool ice-shaded snow for the cream Classic edition without cartoon outlines
type SnowLook = {
  flake: string // "r,g,b" of falling flakes
  flakeBoost: number // extra opacity for flakes
  ballLight: [string, string, string] // sunlit crown, matte body, cool subsurface
  ballShadow: string // core shadow slate-blue
  ballBounce: string // reflected bottom bounce light
  speck: string
  pileTop: string
  pileBase: string
  rim: string
  pileShadow: string | null
  shadow: string
  ao: string
  puff: string
  isLight: boolean
}
const STUDIO_LOOK: SnowLook = {
  flake: "235,245,255",
  flakeBoost: 0,
  ballLight: ["255,255,255", "241,247,255", "205,222,244"],
  ballShadow: "86,114,152",
  ballBounce: "212,230,248",
  speck: "118,148,186",
  pileTop: "rgba(255,255,255,0.94)",
  pileBase: "rgba(188,210,234,0.78)",
  rim: "rgba(255,255,255,0.6)",
  pileShadow: null,
  shadow: "rgba(0,0,0,0.34)",
  ao: "rgba(10,16,26,0.5)",
  puff: "245,250,255",
  isLight: false,
}
const CLASSIC_LOOK: SnowLook = {
  flake: "128,152,188",
  flakeBoost: 0.18,
  ballLight: ["255,255,255", "244,248,254", "202,218,240"],
  ballShadow: "102,130,170",
  ballBounce: "222,235,250",
  speck: "106,135,174",
  pileTop: "rgba(255,255,255,1)",
  pileBase: "rgba(222,232,245,1)",
  rim: "rgba(255,255,255,0.92)",
  pileShadow: "rgba(96,118,150,0.42)",
  shadow: "rgba(44,58,82,0.18)",
  ao: "rgba(38,52,78,0.3)",
  puff: "150,172,204",
  isLight: true,
}
let LOOK: SnowLook = STUDIO_LOOK

const ballRadius = (mass: number) => Math.min(17.5, 2.0 + Math.sqrt(mass) * 0.56)

function hash2D(ix: number, iy: number, seed: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123
  return n - Math.floor(n)
}

function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash2D(ix, iy, seed)
  const b = hash2D(ix + 1, iy, seed)
  const c = hash2D(ix, iy + 1, seed)
  const d = hash2D(ix + 1, iy + 1, seed)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

function fbmSnow(x: number, y: number, seed: number): number {
  return (
    valueNoise2D(x * 2.2, y * 2.2, seed) * 0.52 +
    valueNoise2D(x * 5.0 + 3.1, y * 5.0 + 1.7, seed + 13) * 0.31 +
    valueNoise2D(x * 11.4 + 7.4, y * 11.4 + 5.2, seed + 37) * 0.17
  )
}

// Pre-bake seamless circular packed-snow grain & clump atlases once per mount
const ATLAS_SIZE = 112
function buildSnowAtlases(count = 4): HTMLCanvasElement[] {
  const atlases: HTMLCanvasElement[] = []
  const half = ATLAS_SIZE / 2

  for (let s = 0; s < count; s++) {
    const c = document.createElement("canvas")
    c.width = ATLAS_SIZE
    c.height = ATLAS_SIZE
    const g = c.getContext("2d")
    if (!g) continue

    const img = g.createImageData(ATLAS_SIZE, ATLAS_SIZE)
    const d = img.data
    const seed = 11 + s * 29

    for (let py = 0; py < ATLAS_SIZE; py++) {
      for (let px = 0; px < ATLAS_SIZE; px++) {
        const nx = (px - half) / (half - 4)
        const ny = (py - half) / (half - 4)
        const r2 = nx * nx + ny * ny
        const idx = (py * ATLAS_SIZE + px) * 4
        if (r2 > 1.08) {
          d[idx + 3] = 0
          continue
        }

        // Spherical foreshortening so surface clumps wrap toward limbs naturally
        const nz = Math.sqrt(Math.max(0.08, 1 - Math.min(1, r2)))
        const sx = (nx / (0.45 + 0.55 * nz)) * 1.45
        const sy = (ny / (0.45 + 0.55 * nz)) * 1.45

        const lump = fbmSnow(sx + 4.2, sy + 2.8, seed)
        const grain = valueNoise2D(px * 0.42 + s * 5, py * 0.42, seed + 53)
        const sparkle = hash2D(px, py, seed + 97)
        const edgeFade = r2 > 0.78 ? Math.max(0, 1 - (r2 - 0.78) / 0.3) : 1

        // Deep compacted hollows vs crisp white frost ridges vs salt crystals
        if (sparkle > 0.968 && lump > 0.42) {
          d[idx] = 255
          d[idx + 1] = 255
          d[idx + 2] = 255
          d[idx + 3] = Math.round(edgeFade * 215)
        } else if (lump < 0.45) {
          const depth = (0.45 - lump) / 0.45
          const pit = Math.min(1, depth * (0.7 + grain * 0.6))
          d[idx] = 112
          d[idx + 1] = 144
          d[idx + 2] = 188
          d[idx + 3] = Math.round(edgeFade * pit * 135)
        } else if (lump > 0.58) {
          const crest = (lump - 0.58) / 0.42
          const ridge = Math.min(1, crest * (0.65 + grain * 0.55))
          d[idx] = 255
          d[idx + 1] = 255
          d[idx + 2] = 255
          d[idx + 3] = Math.round(edgeFade * ridge * 175)
        } else {
          // Subtle salt-and-pepper powder variation across midtones
          const dev = (grain - 0.5) * 2
          if (dev >= 0) {
            d[idx] = 248
            d[idx + 1] = 252
            d[idx + 2] = 255
            d[idx + 3] = Math.round(edgeFade * dev * 68)
          } else {
            d[idx] = 135
            d[idx + 1] = 162
            d[idx + 2] = 200
            d[idx + 3] = Math.round(edgeFade * -dev * 54)
          }
        }
      }
    }

    g.putImageData(img, 0, 0)
    atlases.push(c)
  }
  return atlases
}

function lumpyRadius(r: number, localTheta: number, seed: number, chunky = false): number {
  const amp = chunky ? 1.15 : r < 4.5 ? 0.65 + (r / 4.5) * 0.35 : 1
  const wave =
    0.062 * Math.sin(3 * localTheta + seed * 1.7) +
    0.044 * Math.sin(5 * localTheta + seed * 3.1) +
    0.028 * Math.cos(8 * localTheta + seed * 4.9) +
    0.018 * Math.sin(13 * localTheta + seed * 6.3)
  return r * (1 + amp * wave)
}

function traceOrganicSnowContour(
  ctx: CanvasRenderingContext2D,
  r: number,
  angle: number,
  seed: number,
  squashY = 1,
  chunky = false
) {
  const steps = r >= 7 ? 24 : 14
  const xs = new Array<number>(steps)
  const ys = new Array<number>(steps)
  for (let i = 0; i < steps; i++) {
    const worldTheta = (i / steps) * Math.PI * 2
    const rad = lumpyRadius(r, worldTheta - angle, seed, chunky)
    xs[i] = Math.cos(worldTheta) * rad
    ys[i] = Math.sin(worldTheta) * rad * squashY
  }
  ctx.beginPath()
  const sx = (xs[steps - 1] + xs[0]) * 0.5
  const sy = (ys[steps - 1] + ys[0]) * 0.5
  ctx.moveTo(sx, sy)
  for (let i = 0; i < steps; i++) {
    const next = (i + 1) % steps
    ctx.quadraticCurveTo(xs[i], ys[i], (xs[i] + xs[next]) * 0.5, (ys[i] + ys[next]) * 0.5)
  }
  ctx.closePath()
}

function drawCrystal(ctx: CanvasRenderingContext2D, f: Flake, alpha: number) {
  ctx.save()
  ctx.translate(f.x, f.y)
  ctx.rotate(f.rot)
  ctx.strokeStyle = `rgba(${LOOK.flake},${alpha})`
  ctx.lineWidth = Math.max(0.8, f.r / 6)
  ctx.lineCap = "round"
  ctx.beginPath()
  for (let i = 0; i < 6; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI) / 3)
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -f.r)
    const b = f.r * 0.5
    ctx.moveTo(0, -b)
    ctx.lineTo(-f.r * 0.28, -b - f.r * 0.25)
    ctx.moveTo(0, -b)
    ctx.lineTo(f.r * 0.28, -b - f.r * 0.25)
    if (f.kind === 2) {
      const c = f.r * 0.8
      ctx.moveTo(0, -c)
      ctx.lineTo(-f.r * 0.15, -c - f.r * 0.15)
      ctx.moveTo(0, -c)
      ctx.lineTo(f.r * 0.15, -c - f.r * 0.15)
    }
    ctx.restore()
  }
  ctx.stroke()
  ctx.restore()
}

function drawDot(ctx: CanvasRenderingContext2D, f: Flake, alpha: number) {
  const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r)
  g.addColorStop(0, `rgba(${LOOK.flake},${alpha})`)
  g.addColorStop(1, `rgba(${LOOK.flake},0)`)
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
  ctx.fill()
}

// A realistic packed snowball: irregular lumpy silhouette that rotates physically,
// broad matte subsurface snow scattering under fixed upper-left lighting, baked
// granular clump relief rolling underneath the light terminator, frosted edge
// crumbs breaking up vector smoothness, and sparkling micro-crystals.
function drawBall(
  ctx: CanvasRenderingContext2D,
  atlases: HTMLCanvasElement[],
  x: number,
  y: number,
  r: number,
  angle: number,
  seed: number,
  alpha = 1,
  settled = false
) {
  if (r < 1.2) return

  const squashY = settled ? 0.965 : 1
  const chunky = !settled && r < 6
  const sizeMix = Math.max(0, Math.min(1, (r - 2.2) / 7.5))
  const atlas = atlases[Math.abs(Math.floor(seed)) % Math.max(1, atlases.length)]

  ctx.save()
  ctx.translate(x, y)

  // Gentle edge separation on light backgrounds (matte, never glossy halo)
  if (LOOK.isLight && r > 2.4) {
    ctx.save()
    ctx.shadowColor = `rgba(92, 120, 158, ${0.22 + 0.1 * sizeMix})`
    ctx.shadowBlur = Math.max(1, r * 0.16)
    ctx.shadowOffsetX = r * 0.09
    ctx.shadowOffsetY = r * 0.11
    traceOrganicSnowContour(ctx, r * 0.99, angle, seed, squashY, chunky)
    ctx.fillStyle = `rgba(${LOOK.ballLight[1]},${alpha})`
    ctx.fill()
    ctx.restore()
  }

  // Clipped body pass
  ctx.save()
  traceOrganicSnowContour(ctx, r, angle, seed, squashY, chunky)
  ctx.clip()

  // 1. Matte subsurface snow illumination (flatter & chalkier on small clumps so they never look glassy)
  const baseGrad = ctx.createRadialGradient(
    -r * 0.34,
    -r * 0.38 * squashY,
    r * (0.28 - 0.16 * sizeMix),
    r * 0.06,
    r * 0.06 * squashY,
    r * (1.42 - 0.18 * sizeMix)
  )
  baseGrad.addColorStop(0, `rgba(${LOOK.ballLight[0]},${alpha})`)
  baseGrad.addColorStop(0.54, `rgba(${LOOK.ballLight[1]},${alpha})`)
  baseGrad.addColorStop(0.82, `rgba(${LOOK.ballLight[2]},${(0.75 + 0.25 * sizeMix) * alpha})`)
  baseGrad.addColorStop(0.96, `rgba(${LOOK.ballShadow},${(0.42 + 0.38 * sizeMix) * alpha})`)
  baseGrad.addColorStop(1, `rgba(${LOOK.ballBounce},${0.92 * alpha})`)
  ctx.fillStyle = baseGrad
  ctx.fillRect(-r * 1.25, -r * 1.25, r * 2.5, r * 2.5)

  // 2. Rotating procedural granular snow clump & pore relief
  if (atlas && r >= 2.2) {
    ctx.save()
    ctx.scale(1, squashY)
    ctx.rotate(angle + seed * 0.37)
    ctx.globalAlpha = alpha * (r < 5 ? 0.78 : 0.9)
    ctx.drawImage(atlas, -r * 1.08, -r * 1.08, r * 2.16, r * 2.16)
    ctx.restore()
  }

  // 3. Fixed-orientation terminator shadow wash OVER the rolling grain texture
  const shadowPeak = (LOOK.isLight ? 0.24 : 0.28) + (LOOK.isLight ? 0.14 : 0.22) * sizeMix
  const termGrad = ctx.createRadialGradient(
    -r * 0.38,
    -r * 0.42 * squashY,
    r * 0.34,
    r * 0.04,
    r * 0.04 * squashY,
    r * 1.32
  )
  termGrad.addColorStop(0, `rgba(${LOOK.ballShadow},0)`)
  termGrad.addColorStop(0.5, `rgba(${LOOK.ballShadow},0)`)
  termGrad.addColorStop(0.78, `rgba(${LOOK.ballShadow},${shadowPeak * 0.55 * alpha})`)
  termGrad.addColorStop(0.96, `rgba(${LOOK.ballShadow},${shadowPeak * alpha})`)
  termGrad.addColorStop(1, `rgba(${LOOK.ballBounce},${0.18 * alpha})`)
  ctx.fillStyle = termGrad
  ctx.fillRect(-r * 1.25, -r * 1.25, r * 2.5, r * 2.5)

  // 4. Broad soft matte sunlight crown on larger packed balls (omitted on tiny crumbs so they stay chalky)
  if (r >= 6) {
    const crownGrad = ctx.createRadialGradient(
      -r * 0.34,
      -r * 0.38 * squashY,
      0,
      -r * 0.34,
      -r * 0.38 * squashY,
      r * 0.72
    )
    crownGrad.addColorStop(0, `rgba(255,255,255,${0.28 * sizeMix * alpha})`)
    crownGrad.addColorStop(0.65, `rgba(255,255,255,${0.08 * sizeMix * alpha})`)
    crownGrad.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = crownGrad
    ctx.fillRect(-r * 1.25, -r * 1.25, r * 2.5, r * 2.5)
  }

  // 5. Crisp micro-crystal facets that glint as they roll across the lit hemisphere
  if (r >= 4.5) {
    const glintCount = r >= 10 ? 5 : 3
    for (let i = 0; i < glintCount; i++) {
      const worldA = angle + seed * 1.3 + i * 1.95
      const fracR = 0.24 + hash2D(seed, i, 71) * 0.56
      const gx = Math.cos(worldA) * r * fracR
      const gy = Math.sin(worldA) * r * fracR * squashY
      const lightDot = (-gx * 0.65 - gy * 0.76) / Math.max(1, r)
      if (lightDot > 0.05) {
        const gAlpha = Math.min(0.92, (0.35 + lightDot * 0.9) * alpha)
        ctx.fillStyle = `rgba(255,255,255,${gAlpha})`
        const gs = r > 11 ? 1.0 : 0.75
        ctx.beginPath()
        ctx.arc(gx, gy, gs, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  ctx.restore() // end clip

  // 6. Tight frosted crystal crumbs hugging the rim to dissolve crisp vector outlines
  if (r >= 3.4) {
    const rimCount = r >= 11 ? 16 : 10
    for (let i = 0; i < rimCount; i++) {
      const baseTheta = (i / rimCount) * Math.PI * 2 + seed * 0.71
      const worldTheta = baseTheta + angle
      const radialJit = 0.87 + hash2D(i, seed, 19) * 0.14
      const surfaceR = lumpyRadius(r, baseTheta, seed, chunky) * radialJit
      const cx = Math.cos(worldTheta) * surfaceR
      const cy = Math.sin(worldTheta) * surfaceR * squashY
      const sunFacing = -Math.cos(worldTheta) * 0.65 - Math.sin(worldTheta) * 0.76
      const crumbR = 0.4 + hash2D(seed, i, 41) * (r > 10 ? 0.72 : 0.42)
      if (sunFacing > -0.1) {
        ctx.fillStyle = `rgba(255,255,255,${(0.38 + sunFacing * 0.34) * alpha})`
      } else {
        ctx.fillStyle = `rgba(${LOOK.ballLight[2]},${0.48 * alpha})`
      }
      ctx.beginPath()
      ctx.arc(cx, cy, crumbR, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  ctx.restore()
}

export function FestiveSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Seasonal: only show Dec 1 - Jan 5, so it switches itself off
    if (!isFestiveSeason()) {
      canvas.style.display = "none"
      return
    }

    // Accessibility: no animation for people who ask for reduced motion
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      canvas.style.display = "none"
      return
    }

    const snowAtlases = buildSnowAtlases(4)

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let raf = 0
    let last = 0
    let t = 0
    let scrollBoost = 0
    let lastScrollY = window.scrollY
    const pointer = { x: -9999, y: -9999, px: -9999, vx: 0 }
    const drops: Drop[] = []
    const puffs: Puff[] = []
    const shards: Shard[] = []

    const emitPuffs = (x: number, y: number, n: number, vx0: number, speed: number) => {
      for (let i = 0; i < n && puffs.length < 180; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = speed * (0.3 + Math.random() * 0.9)
        const max = 0.45 + Math.random() * 0.65
        puffs.push({ x, y, vx: Math.cos(a) * sp + vx0, vy: Math.sin(a) * sp - speed * 0.4, life: max, max, r: 0.7 + Math.random() * 1.4 })
      }
    }

    const burstSnowball = (cx: number, cy: number, r: number, vx0: number, vy0 = -45) => {
      const chunks = Math.min(7, Math.max(3, Math.round(r * 0.45)))
      for (let i = 0; i < chunks && drops.length < 64; i++) {
        const a = -Math.PI * (0.1 + Math.random() * 0.8)
        const sp = 55 + Math.random() * 110
        drops.push({
          x: cx + (Math.random() - 0.5) * r,
          y: cy + (Math.random() - 0.5) * r * 0.6,
          vx: Math.cos(a) * sp + vx0 * 0.4,
          vy: Math.sin(a) * sp + vy0 * 0.3,
          r: Math.max(1.5, r * (0.18 + Math.random() * 0.16)),
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 14,
          seed: Math.floor(Math.random() * 100),
          fallen: 0,
          maxFall: 75 + Math.random() * 85,
        })
      }
      emitPuffs(cx, cy, Math.round(8 + r * 1.6), vx0 * 0.3, 65 + r * 4)
    }

    // ---------- Snow settling on edges marked with data-snow-ledge ----------
    const ledgeMap = new Map<Element, Ledge>()
    let ledges: Ledge[] = []
    let domLedges: Ledge[] = []

    // The end of the page is the ground: snow builds a soft drift there once you scroll to the footer
    const ground: Ledge = {
      el: document.documentElement,
      side: "top",
      bins: new Float32Array(0),
      balls: [],
      seed: Math.random() * 100,
      cap: GROUND_CAP,
      rate: 0.11,
      left: 0,
      y: 0,
      w: 0,
    }
    let groundSeeded = false
    let mountainEl: (HTMLElement & { __mountainCrestCurve?: Float32Array }) | null = null
    let mountainRect: DOMRect | null = null

    const updateGround = () => {
      // Mountain footers carry snow on their peaks instead of pooling a flat strip at the bottom
      if (mountainEl && document.contains(mountainEl)) return false
      const n = Math.max(1, Math.ceil(width / BIN))
      if (ground.bins.length !== n) {
        const next = new Float32Array(n)
        next.set(ground.bins.subarray(0, Math.min(n, ground.bins.length)))
        ground.bins = next
        if (!groundSeeded) {
          groundSeeded = true
          // a gentle undulating drift already lies there
          for (let i = 0; i < n; i++) {
            ground.bins[i] = 2.5 + 2 * Math.sin(i * 0.05 + ground.seed) + 1.2 * Math.sin(i * 0.17 + ground.seed * 2)
          }
        }
      }
      ground.left = 0
      ground.w = width
      const docBottom = document.documentElement.scrollHeight - window.scrollY
      ground.y = docBottom
      return docBottom <= height + 1 && docBottom > height * 0.5
    }
    let lastLedgeScan = 0

    // Some snow is already there when you arrive: a few soft mounds
    const seedPile = (bins: Float32Array, cap: number) => {
      const mounds = 2 + Math.floor(Math.random() * 2)
      for (let k = 0; k < mounds; k++) {
        const c = Math.floor(Math.random() * bins.length)
        const half = 3 + Math.floor(Math.random() * 6)
        const peak = 0.9 + Math.random() * 1.6
        for (let j = -half; j <= half; j++) {
          const i = c + j
          if (i >= 0 && i < bins.length) {
            bins[i] = Math.min(cap, bins[i] + peak * (1 - Math.abs(j) / (half + 1)))
          }
        }
      }
    }

    const scanLedges = (now: number) => {
      if (now - lastLedgeScan < 150) return
      lastLedgeScan = now
      mountainEl = document.querySelector<HTMLElement & { __mountainCrestCurve?: Float32Array }>(
        "[data-mountain-snow=\"true\"]"
      )
      mountainRect = mountainEl ? mountainEl.getBoundingClientRect() : null
      const seen = new Set<Element>()
      const els = document.querySelectorAll("[data-snow-ledge]")
      for (const el of Array.from(els)) {
        const r = el.getBoundingClientRect()
        if (r.width < 60 || r.bottom < 0 || r.top > height) continue
        const side = el.getAttribute("data-snow-ledge") === "bottom" ? "bottom" : "top"
        const y = side === "top" ? r.top : r.bottom
        if (y < 2 || y > height - 2) continue

        // Keep snow on the flat part of the edge, clear of rounded corners
        const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
        const inset = Math.min(Math.max(radius, 6), r.width / 3)

        let l = ledgeMap.get(el)
        const n = Math.max(1, Math.ceil((r.width - inset * 2) / BIN))
        if (!l) {
          l = { el, side, bins: new Float32Array(n), balls: [], seed: Math.random() * 100, cap: MAX_PILE, rate: ACCUMULATE, left: 0, y: 0, w: 0 }
          seedPile(l.bins, MAX_PILE)
          ledgeMap.set(el, l)
        } else if (l.bins.length !== n) {
          const next = new Float32Array(n)
          next.set(l.bins.subarray(0, Math.min(n, l.bins.length)))
          l.bins = next
        }
        l.left = r.left + inset
        l.y = y
        l.w = r.width - inset * 2
        seen.add(el)
      }
      domLedges = Array.from(seen).map((el) => ledgeMap.get(el)!)
      for (const el of Array.from(ledgeMap.keys())) {
        if (!document.contains(el)) ledgeMap.delete(el)
      }
    }

    // Returns true if the flake landed on a ledge or mountain crest (and should be recycled)
    const tryLand = (f: Flake, prevY: number) => {
      if (f.z < 0.15) return false
      if (
        mountainEl &&
        mountainRect &&
        mountainEl.__mountainCrestCurve &&
        mountainRect.bottom > 0 &&
        mountainRect.top < height &&
        f.x >= mountainRect.left &&
        f.x <= mountainRect.right &&
        mountainRect.width > 0
      ) {
        const curve = mountainEl.__mountainCrestCurve
        const idx = Math.max(
          0,
          Math.min(curve.length - 1, Math.floor(((f.x - mountainRect.left) / mountainRect.width) * curve.length))
        )
        const peakY = mountainRect.top + curve[idx]
        if (prevY <= peakY && f.y >= peakY) {
          if (Math.random() < 0.35) emitPuffs(f.x, peakY, 1, 0, 14)
          return true
        }
      }
      for (const l of ledges) {
        if (prevY <= l.y && f.y >= l.y && f.x >= l.left && f.x <= l.left + l.w) {
          const i = Math.floor((f.x - l.left) / BIN)
          if (i >= 0 && i < l.bins.length) {
            for (let k = -5; k <= 5; k++) {
              const j = i + k
              if (j < 0 || j >= l.bins.length) continue
              l.bins[j] = Math.min(l.cap, l.bins[j] + (1 - Math.abs(k) / 6) * 1.5)
            }
            return true
          }
        }
      }
      return false
    }

    // The cursor brushing along a pile scoops it into a ball
    const sweep = (l: Ledge, dt: number) => {
      const speed = Math.abs(pointer.vx)
      const inBand =
        pointer.y >= l.y - 34 && pointer.y <= l.y + 14 && pointer.x >= l.left - 10 && pointer.x <= l.left + l.w + 10
      if (!inBand || speed < SWEEP_MIN_SPEED) return

      let area = 0
      const c = Math.round((pointer.x - l.left) / BIN)
      const span = Math.ceil(SWEEP_RADIUS / BIN)
      for (let k = -span; k <= span; k++) {
        const i = c + k
        if (i < 0 || i >= l.bins.length) continue
        const take = l.bins[i] * Math.min(1, 6 * dt)
        l.bins[i] -= take
        area += take * BIN
      }
      if (area < 0.04) return

      if (l.side === "bottom") {
        // Snow can't sit under an edge, so it drops as crumbly snow bits
        const r = ballRadius(area * 6)
        drops.push({
          x: pointer.x,
          y: l.y + 2,
          vx: pointer.vx * 0.2,
          vy: 20,
          r,
          angle: 0,
          spin: (Math.random() - 0.5) * 6,
          seed: Math.floor(Math.random() * 100),
          fallen: 0,
          maxFall: 90 + Math.random() * 90,
        })
        emitPuffs(pointer.x, l.y + 2, 2, pointer.vx * 0.15, 30)
        return
      }
      // Add to a ball already near the cursor, or start a new one
      let ball = l.balls.find((b) => Math.abs(b.x - pointer.x) < 28)
      if (!ball) {
        if (l.balls.length >= 4) return
        ball = { x: pointer.x, mass: 0, vx: 0, angle: 0, seed: 1 + Math.floor(Math.random() * 97) }
        l.balls.push(ball)
      }
      ball.mass = Math.min(820, ball.mass + area)
      // a little powder kicks up as the snow is brushed aside
      if (Math.random() < 0.7) emitPuffs(pointer.x, l.y - 2, 1, -pointer.vx * 0.12, 35)
    }

    const updateBalls = (l: Ledge, dt: number) => {
      const touching = pointer.y >= l.y - 40 && pointer.y <= l.y + 14
      for (let bi = l.balls.length - 1; bi >= 0; bi--) {
        const b = l.balls[bi]
        const r = ballRadius(b.mass)
        // The cursor pushes the ball along as it moves into it
        if (touching && Math.abs(pointer.x - b.x) < r + 10 && Math.abs(pointer.vx) > SWEEP_MIN_SPEED) {
          b.vx = Math.max(-420, Math.min(420, pointer.vx * 1.05))
        } else {
          b.vx *= Math.exp(-3.4 * dt)
        }
        b.x += b.vx * dt
        b.angle += (b.vx * dt) / r

        // Rolling along a pile packs fresh snow onto the ball and leaves a bare wake
        if (l.side === "top" && Math.abs(b.vx) > 20) {
          const c = Math.round((b.x - l.left) / BIN)
          const span = Math.max(1, Math.ceil(r / BIN))
          let got = 0
          for (let k = -span; k <= span; k++) {
            const i = c + k
            if (i < 0 || i >= l.bins.length) continue
            const take = l.bins[i] * Math.min(1, 8 * dt)
            l.bins[i] -= take
            got += take * BIN
          }
          b.mass = Math.min(820, b.mass + got)
          if (Math.abs(b.vx) > 65 && Math.random() < 0.45) {
            emitPuffs(b.x - Math.sign(b.vx) * r * 0.5, l.y - 1.5, 1, -b.vx * 0.14, 28)
          }
        }

        // Pushed past the edge: it falls off intact until breaking apart
        if (b.x < l.left - r * 0.4 || b.x > l.left + l.w + r * 0.4) {
          drops.push({
            x: b.x,
            y: l.y - r,
            vx: b.vx * 0.7,
            vy: 0,
            r,
            angle: b.angle,
            spin: b.vx / Math.max(4, r),
            seed: b.seed,
            fallen: 0,
            maxFall: 120 + Math.random() * 140,
          })
          l.balls.splice(bi, 1)
          continue
        }
      }
    }

    const drawPiles = () => {
      for (const l of ledges) {
        const sign = l.side === "top" ? -1 : 1 // snow sits above a top edge, below a bottom edge
        const n = l.bins.length
        // Smoothed, slightly lumpy profile so the pile looks natural, not like a bar chart
        const xs: number[] = new Array(n)
        const ys: number[] = new Array(n)
        let any = false
        for (let i = 0; i < n; i++) {
          const h0 = (l.bins[i] * 2 + (l.bins[i - 1] ?? 0) + (l.bins[i + 1] ?? 0)) / 4
          const lump = 0.88 + 0.24 * Math.sin(i * 0.85 + l.seed) * Math.sin(i * 0.31 + l.seed * 1.7)
          const h = h0 * lump
          if (h > 0.08) any = true
          xs[i] = l.left + i * BIN + BIN / 2
          ys[i] = l.y + sign * h
        }
        if (any) {
          ctx.beginPath()
          ctx.moveTo(l.left, l.y)
          ctx.lineTo(xs[0], ys[0])
          for (let i = 1; i < n; i++) {
            ctx.quadraticCurveTo(xs[i - 1], ys[i - 1], (xs[i - 1] + xs[i]) / 2, (ys[i - 1] + ys[i]) / 2)
          }
          ctx.lineTo(xs[n - 1], ys[n - 1])
          ctx.lineTo(l.left + l.w, l.y)
          ctx.closePath()
          const g = ctx.createLinearGradient(0, l.y + sign * l.cap, 0, l.y)
          g.addColorStop(0, LOOK.pileTop)
          g.addColorStop(1, LOOK.pileBase)
          ctx.fillStyle = g
          if (LOOK.pileShadow) {
            ctx.save()
            ctx.shadowColor = LOOK.pileShadow
            ctx.shadowBlur = 3
            ctx.shadowOffsetY = -0.5
            ctx.fill()
            ctx.restore()
          } else {
            ctx.fill()
          }

          // bright rim along the top of the pile
          ctx.beginPath()
          ctx.moveTo(xs[0], ys[0])
          for (let i = 1; i < n; i++) {
            ctx.quadraticCurveTo(xs[i - 1], ys[i - 1], (xs[i - 1] + xs[i]) / 2, (ys[i - 1] + ys[i]) / 2)
          }
          ctx.strokeStyle = LOOK.rim
          ctx.lineWidth = 0.8
          ctx.stroke()

          // a few crystals glint now and then
          for (let k = 0; k < 3; k++) {
            const cyc = t * 0.9 + k * 0.37
            const slot = Math.floor(cyc)
            const phase = cyc - slot
            const r = Math.abs(Math.sin((slot + 1) * 12.9898 + k * 78.233 + l.seed) * 43758.5453)
            const i = Math.floor((r - Math.floor(r)) * n)
            if (ys[i] !== undefined && Math.abs(ys[i] - l.y) > 0.8) {
              ctx.fillStyle = `rgba(255,255,255,${Math.sin(phase * Math.PI) * 0.9})`
              ctx.beginPath()
              ctx.arc(xs[i], ys[i] - sign * 0.2, 1, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        }

        for (const b of l.balls) {
          const r = ballRadius(b.mass)
          const binIdx = Math.max(0, Math.min(n - 1, Math.round((b.x - l.left) / BIN)))
          const localH = l.bins[binIdx] || 0
          const sink = Math.min(2.6, 0.5 + localH * 0.26 + r * 0.03)

          // Directional cast shadow opposite upper-left light + tight contact occlusion
          ctx.fillStyle = LOOK.shadow
          ctx.beginPath()
          ctx.ellipse(b.x + r * 0.16, l.y + 0.65, r * 0.92, Math.max(1.2, r * 0.22), 0, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = LOOK.ao
          ctx.beginPath()
          ctx.ellipse(b.x + r * 0.04, l.y + 0.35, r * 0.46, Math.max(0.75, r * 0.11), 0, 0, Math.PI * 2)
          ctx.fill()

          drawBall(ctx, snowAtlases, b.x, l.y - r + sink, r, b.angle, b.seed, 1, true)
        }
      }
    }

    const updateDrops = (dt: number) => {
      for (let i = drops.length - 1; i >= 0; i--) {
        const p = drops[i]
        p.vy += GRAVITY * dt
        p.vx *= Math.exp(-0.6 * dt) // a little air drag
        const dx = p.vx * dt
        const dy = p.vy * dt
        p.x += dx
        p.y += dy
        p.fallen += dy
        p.angle += p.spin * dt
        // After a short fall big clumps break into smaller chunks + powder
        if (p.fallen > p.maxFall || p.y - p.r > height) {
          if (p.y < height) {
            if (p.r > 4.5) {
              burstSnowball(p.x, p.y, p.r, p.vx, -20)
            } else {
              emitPuffs(p.x, p.y, Math.round(4 + p.r * 2), p.vx * 0.3, 55 + p.r * 4)
            }
          }
          drops.splice(i, 1)
          continue
        }
        drawBall(ctx, snowAtlases, p.x, p.y, p.r, p.angle, p.seed, 1, false)
      }
    }

    const updatePuffs = (dt: number) => {
      for (let i = puffs.length - 1; i >= 0; i--) {
        const q = puffs[i]
        q.life -= dt
        if (q.life <= 0) {
          puffs.splice(i, 1)
          continue
        }
        q.vy += 140 * dt
        q.vx *= Math.exp(-2.2 * dt)
        q.vy *= Math.exp(-1.2 * dt)
        q.x += q.vx * dt
        q.y += q.vy * dt
        ctx.fillStyle = `rgba(${LOOK.puff},${(q.life / q.max) * 0.78})`
        ctx.beginPath()
        ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Clicking a falling snowflake makes it crack into pieces
    const shatter = (f: Flake) => {
      const arms = f.kind === 0 ? 4 : 6
      for (let i = 0; i < arms; i++) {
        const a = f.rot + (i * Math.PI * 2) / arms + (Math.random() - 0.5) * 0.4
        const sp = 40 + Math.random() * 70
        const max = 0.7 + Math.random() * 0.5
        shards.push({
          x: f.x + Math.cos(a) * f.r * 0.3,
          y: f.y + Math.sin(a) * f.r * 0.3,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 25,
          rot: a,
          spin: (Math.random() - 0.5) * 10,
          len: Math.max(2.5, f.r * (0.45 + Math.random() * 0.3)),
          life: max,
          max,
        })
      }
      emitPuffs(f.x, f.y, 8, 0, 45)
    }

    const updateShards = (dt: number) => {
      for (let i = shards.length - 1; i >= 0; i--) {
        const q = shards[i]
        q.life -= dt
        if (q.life <= 0) {
          shards.splice(i, 1)
          continue
        }
        q.vy += 260 * dt
        q.vx *= Math.exp(-1.4 * dt)
        q.x += q.vx * dt
        q.y += q.vy * dt
        q.rot += q.spin * dt
        const a = Math.min(1, q.life / q.max) * 0.85
        ctx.save()
        ctx.translate(q.x, q.y)
        ctx.rotate(q.rot)
        ctx.strokeStyle = `rgba(${LOOK.flake},${Math.min(1, a + LOOK.flakeBoost)})`
        ctx.lineWidth = 1.2
        ctx.lineCap = "round"
        ctx.beginPath()
        ctx.moveTo(-q.len / 2, 0)
        ctx.lineTo(q.len / 2, 0)
        // tiny side barb so it still reads as a piece of a crystal
        ctx.moveTo(0, 0)
        ctx.lineTo(q.len * 0.2, -q.len * 0.25)
        ctx.stroke()
        ctx.restore()
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      // Clicking directly on a snowball bursts it into chunks and powder
      for (const l of ledges) {
        for (let bi = l.balls.length - 1; bi >= 0; bi--) {
          const b = l.balls[bi]
          const r = ballRadius(b.mass)
          if (Math.hypot(b.x - e.clientX, l.y - r - e.clientY) <= Math.max(18, r + 10)) {
            burstSnowball(b.x, l.y - r, r, b.vx, -65)
            l.balls.splice(bi, 1)
            return
          }
        }
      }
      for (let di = drops.length - 1; di >= 0; di--) {
        const p = drops[di]
        if (Math.hypot(p.x - e.clientX, p.y - e.clientY) <= Math.max(18, p.r + 10)) {
          burstSnowball(p.x, p.y, p.r, p.vx, -40)
          drops.splice(di, 1)
          return
        }
      }

      let best: Flake | null = null
      let bestD = Infinity
      for (const f of flakes) {
        const d = Math.hypot(f.x - e.clientX, f.y - e.clientY)
        if (d < Math.max(18, f.r + 12) && d < bestD) {
          best = f
          bestD = d
        }
      }
      if (best) {
        shatter(best)
        Object.assign(best, make(false), { x: Math.random() * width })
      }
    }

    // ---------- Falling flakes ----------
    const make = (initial: boolean): Flake => {
      const z = Math.random()
      // Far flakes are small soft dots, near flakes are bigger crystals
      const kind: Flake["kind"] = z < 0.45 ? 0 : z < 0.8 ? 1 : 2
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -20,
        z,
        r: kind === 0 ? 1.5 + z * 2.5 : 3 + z * 5,
        speed: 22 + z * 48, // px per second
        sway: 8 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.14 + z * 0.3,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * (0.4 + z * 0.8),
        kind,
        vx: 0,
        vy: 22 + z * 48,
        agility: 2.6 - z * 1.3,
        flutterHz: 0.7 + Math.random() * 0.9 - z * 0.3,
        flutterAmp: 22 + Math.random() * 26,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(14, Math.min(55, Math.floor((width * height) / 38000)))
      flakes = Array.from({ length: count }, () => make(true))
    }

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY
      lastScrollY = window.scrollY
      // Scrolling gently pushes the snow the opposite way, like real parallax
      scrollBoost = Math.max(-300, Math.min(300, scrollBoost - dy * 2))
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
      pointer.px = -9999
      pointer.vx = 0
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      t += dt
      scrollBoost *= Math.pow(0.04, dt) // ease back to calm

      // Cursor speed along x, smoothed
      if (pointer.px > -9000 && pointer.x > -9000) {
        const raw = (pointer.x - pointer.px) / dt
        pointer.vx += (raw - pointer.vx) * Math.min(1, 12 * dt)
      } else {
        pointer.vx = 0
      }
      pointer.px = pointer.x

      // Slow, natural wind gusts
      const baseWind = Math.sin(t * 0.25) * 14 + Math.sin(t * 0.6 + 1.3) * 8

      LOOK = document.documentElement.dataset.portfolio === "classic" ? CLASSIC_LOOK : STUDIO_LOOK
      ctx.clearRect(0, 0, width, height)
      scanLedges(now)
      ledges = updateGround() ? [...domLedges, ground] : domLedges
      for (const l of ledges) {
        // Snow keeps settling, so piles slowly build up over time
        const n = l.bins.length
        const picks = Math.max(1, Math.round(n * dt * 2))
        for (let k = 0; k < picks; k++) {
          const i = Math.floor(Math.random() * n)
          l.bins[i] = Math.min(l.cap, l.bins[i] + (l.rate / 2) * (0.5 + Math.random()))
        }
        sweep(l, dt)
        updateBalls(l, dt)
      }
      drawPiles()
      updateDrops(dt)
      updatePuffs(dt)
      updateShards(dt)

      for (const f of flakes) {
        const prevY = f.y

        // The air: wind that varies across the screen and through time, plus small eddies
        const nx = f.x * 0.004
        const ny = f.y * 0.003
        const airX =
          (baseWind + Math.sin(t * 0.5 + ny * 3) * 9 + Math.sin(t * 1.3 + nx * 7 + f.phase) * 5) * (0.5 + f.z * 0.7)
        const airY = Math.sin(t * 0.8 + nx * 5) * 6 // gentle updrafts and downdrafts

        // Flutter: a flake rocks side to side and falls a little slower at the ends of each swing
        const theta = t * f.flutterHz * Math.PI * 2 + f.phase
        const flutterAx = Math.cos(theta) * f.flutterAmp * (0.6 + f.z * 0.4)
        const fallTarget = (f.speed + scrollBoost * f.z) * (0.82 + 0.18 * Math.cos(2 * theta)) + airY

        // Forces: drag toward the air's velocity, gravity toward terminal fall speed
        f.vx += ((airX - f.vx) * f.agility + flutterAx) * dt
        f.vy += (fallTarget - f.vy) * (1.2 + f.agility * 0.5) * dt

        // Cursor: moving it stirs the air around it, and flakes are pushed away
        const dx = f.x - pointer.x
        const dy = f.y - pointer.y
        const dist2 = dx * dx + dy * dy
        if (dist2 < 150 * 150 && dist2 > 1) {
          const dist = Math.sqrt(dist2)
          const fall = (1 - dist / 150) * (1 - dist / 150)
          const light = 0.5 + f.agility * 0.4
          f.vx += ((dx / dist) * 520 + pointer.vx * 0.9) * fall * light * dt
          f.vy += (dy / dist) * 520 * fall * light * dt
        }

        f.x += f.vx * dt
        f.y += f.vy * dt
        // The crystal tilts with its sideways motion
        f.rot += (f.spin + f.vx * 0.01) * dt

        if (tryLand(f, prevY) || f.y > height + 20 || f.y < -40) {
          Object.assign(f, make(false), {
            y: f.y < 0 ? height + 20 : -20,
          })
        }
        if (f.x > width + 20) f.x = -20
        else if (f.x < -20) f.x = width + 20

        // Fade in at the top and out at the bottom so flakes never pop
        const edge = Math.min(1, Math.max(0, Math.min(f.y + 20, height - f.y + 20) / 80))
        // Soft sparkle on the nearer crystals
        const twinkle = f.kind === 0 ? 1 : 0.8 + 0.2 * Math.sin(t * 2.2 + f.phase * 3)
        const alpha = Math.min(1, f.opacity + LOOK.flakeBoost) * edge * twinkle
        if (f.kind === 0) drawDot(ctx, f, alpha)
        else drawCrystal(ctx, f, alpha)
      }
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }
    const onMotionChange = () => {
      if (mq.matches) {
        cancelAnimationFrame(raf)
        canvas.style.display = "none"
      } else {
        canvas.style.display = ""
        start()
      }
    }

    resize()
    start()
    window.addEventListener("resize", resize)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    document.addEventListener("pointerleave", onPointerLeave)
    document.addEventListener("visibilitychange", onVisibility)
    mq.addEventListener("change", onMotionChange)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("pointerleave", onPointerLeave)
      document.removeEventListener("visibilitychange", onVisibility)
      mq.removeEventListener("change", onMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  )
}
