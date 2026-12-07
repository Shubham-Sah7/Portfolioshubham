"use client"

export type InterfaceSoundPreset =
  | "tick"
  | "press"
  | "release"
  | "toggle"
  | "success"
  | "chime"
  | "sparkle"
  | "droplet"
  | "whisper"
  | "bloom"
  | "parchmentTap"
  | "stonePress"
  | "paperBrush"
  | "paperStroke"
  | "brassChime"
  | "creationSpark"
  | "modalOpen"
  | "modalClose"

interface ToneLayer {
  kind: "tone"
  waveform: OscillatorType
  frequency: number
  glideTo?: number
  glideTime?: number
  detune?: number
  offset?: number
  attack: number
  decay: number
  peak: number
}

interface NoiseLayer {
  kind: "noise"
  filterType: BiquadFilterType
  filterFrequency: number
  filterQ?: number
  offset?: number
  attack: number
  decay: number
  peak: number
}

type SoundLayer = ToneLayer | NoiseLayer

interface ShimmerSpec {
  delay: number
  feedback: number
  wet: number
  lowpass: number
}

interface SoundSpec {
  masterGain: number
  minIntervalMs?: number
  layers: SoundLayer[]
  shimmer?: ShimmerSpec
}

const SOUND_PRESETS: Record<InterfaceSoundPreset, SoundSpec> = {
  tick: {
    masterGain: 0.36,
    minIntervalMs: 42,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 5400,
        filterQ: 1.8,
        attack: 0.001,
        decay: 0.018,
        peak: 0.13,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 2600,
        attack: 0.001,
        decay: 0.012,
        peak: 0.016,
      },
    ],
  },
  press: {
    masterGain: 0.38,
    minIntervalMs: 36,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 1700,
        filterQ: 1.4,
        attack: 0.001,
        decay: 0.02,
        peak: 0.12,
      },
    ],
  },
  release: {
    masterGain: 0.36,
    minIntervalMs: 36,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 4600,
        filterQ: 1.8,
        attack: 0.001,
        decay: 0.016,
        peak: 0.11,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 3200,
        offset: 0.006,
        attack: 0.001,
        decay: 0.048,
        peak: 0.018,
      },
    ],
  },
  toggle: {
    masterGain: 0.4,
    minIntervalMs: 55,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 2200,
        filterQ: 1.6,
        attack: 0.001,
        decay: 0.016,
        peak: 0.12,
      },
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 3800,
        filterQ: 1.6,
        offset: 0.024,
        attack: 0.001,
        decay: 0.02,
        peak: 0.1,
      },
    ],
  },
  success: {
    masterGain: 0.48,
    minIntervalMs: 120,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 880,
        attack: 0.004,
        decay: 0.09,
        peak: 0.055,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1108.73,
        offset: 0.06,
        attack: 0.004,
        decay: 0.1,
        peak: 0.055,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1318.51,
        offset: 0.12,
        attack: 0.004,
        decay: 0.18,
        peak: 0.065,
      },
    ],
    shimmer: { delay: 0.1, feedback: 0.22, wet: 0.16, lowpass: 4500 },
  },
  chime: {
    masterGain: 0.48,
    minIntervalMs: 90,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1046.5,
        attack: 0.006,
        decay: 0.22,
        peak: 0.08,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1568,
        offset: 0.09,
        attack: 0.006,
        decay: 0.26,
        peak: 0.072,
      },
    ],
    shimmer: { delay: 0.12, feedback: 0.25, wet: 0.18, lowpass: 4000 },
  },
  sparkle: {
    masterGain: 0.46,
    minIntervalMs: 140,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1760,
        offset: 0,
        attack: 0.003,
        decay: 0.09,
        peak: 0.042,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 2217,
        offset: 0.045,
        attack: 0.003,
        decay: 0.09,
        peak: 0.038,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 2637,
        offset: 0.09,
        attack: 0.003,
        decay: 0.1,
        peak: 0.035,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 3520,
        offset: 0.135,
        attack: 0.003,
        decay: 0.12,
        peak: 0.03,
      },
    ],
    shimmer: { delay: 0.07, feedback: 0.35, wet: 0.22, lowpass: 6000 },
  },
  droplet: {
    masterGain: 0.5,
    minIntervalMs: 90,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1200,
        glideTo: 550,
        glideTime: 0.14,
        attack: 0.004,
        decay: 0.2,
        peak: 0.07,
      },
    ],
    shimmer: { delay: 0.09, feedback: 0.2, wet: 0.15, lowpass: 3000 },
  },
  whisper: {
    masterGain: 0.45,
    minIntervalMs: 90,
    layers: [
      {
        kind: "noise",
        filterType: "lowpass",
        filterFrequency: 1200,
        filterQ: 0.7,
        attack: 0.04,
        decay: 0.16,
        peak: 0.048,
      },
    ],
  },
  bloom: {
    masterGain: 0.46,
    minIntervalMs: 110,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 528,
        attack: 0.05,
        decay: 0.3,
        peak: 0.055,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 528,
        detune: 12,
        attack: 0.05,
        decay: 0.32,
        peak: 0.045,
      },
    ],
    shimmer: { delay: 0.15, feedback: 0.2, wet: 0.12, lowpass: 2500 },
  },
  // ── Classic Edition Acoustic / Parchment / Brass Presets ───────────
  parchmentTap: {
    masterGain: 0.4,
    minIntervalMs: 48,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 1120,
        filterQ: 1.2,
        attack: 0.001,
        decay: 0.018,
        peak: 0.1,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 340,
        glideTo: 220,
        glideTime: 0.024,
        attack: 0.001,
        decay: 0.026,
        peak: 0.024,
      },
    ],
  },
  stonePress: {
    masterGain: 0.44,
    minIntervalMs: 55,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 1550,
        filterQ: 1.5,
        attack: 0.001,
        decay: 0.018,
        peak: 0.12,
      },
      {
        kind: "tone",
        waveform: "triangle",
        frequency: 230,
        glideTo: 135,
        glideTime: 0.028,
        attack: 0.001,
        decay: 0.028,
        peak: 0.028,
      },
    ],
  },
  paperBrush: {
    masterGain: 0.36,
    minIntervalMs: 220,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 1650,
        filterQ: 0.65,
        attack: 0.026,
        decay: 0.12,
        peak: 0.042,
      },
      {
        kind: "noise",
        filterType: "lowpass",
        filterFrequency: 820,
        filterQ: 0.6,
        attack: 0.03,
        decay: 0.11,
        peak: 0.032,
      },
    ],
  },
  paperStroke: {
    masterGain: 0.34,
    minIntervalMs: 110,
    layers: [
      {
        kind: "noise",
        filterType: "bandpass",
        filterFrequency: 2700,
        filterQ: 1.5,
        attack: 0.002,
        decay: 0.024,
        peak: 0.055,
      },
    ],
  },
  brassChime: {
    masterGain: 0.46,
    minIntervalMs: 140,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 293.66,
        attack: 0.004,
        decay: 0.28,
        peak: 0.036,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 587.33,
        attack: 0.004,
        decay: 0.24,
        peak: 0.052,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 880,
        offset: 0.055,
        attack: 0.004,
        decay: 0.28,
        peak: 0.046,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1174.66,
        offset: 0.115,
        attack: 0.004,
        decay: 0.34,
        peak: 0.038,
      },
    ],
    shimmer: { delay: 0.14, feedback: 0.28, wet: 0.24, lowpass: 3600 },
  },
  creationSpark: {
    masterGain: 0.36,
    minIntervalMs: 560,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 523.25,
        attack: 0.025,
        decay: 0.36,
        peak: 0.028,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 783.99,
        offset: 0.05,
        attack: 0.025,
        decay: 0.4,
        peak: 0.024,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 1046.5,
        offset: 0.11,
        attack: 0.03,
        decay: 0.42,
        peak: 0.016,
      },
    ],
    shimmer: { delay: 0.16, feedback: 0.26, wet: 0.22, lowpass: 3200 },
  },
  modalOpen: {
    masterGain: 0.38,
    minIntervalMs: 120,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 293.66,
        attack: 0.006,
        decay: 0.14,
        peak: 0.04,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 440,
        offset: 0.048,
        attack: 0.006,
        decay: 0.2,
        peak: 0.042,
      },
    ],
    shimmer: { delay: 0.1, feedback: 0.18, wet: 0.14, lowpass: 3000 },
  },
  modalClose: {
    masterGain: 0.36,
    minIntervalMs: 120,
    layers: [
      {
        kind: "tone",
        waveform: "sine",
        frequency: 440,
        attack: 0.004,
        decay: 0.11,
        peak: 0.036,
      },
      {
        kind: "tone",
        waveform: "sine",
        frequency: 293.66,
        offset: 0.042,
        attack: 0.004,
        decay: 0.16,
        peak: 0.034,
      },
    ],
  },
}

const STORAGE_KEY = "studio:interface-sounds"

let audioCtx: AudioContext | null = null
let enabledState = true
let hydrated = false
const subscribers = new Set<() => void>()
const lastPlayedAt = new Map<InterfaceSoundPreset, number>()

function hydrateFromStorage() {
  if (hydrated || typeof window === "undefined") return
  hydrated = true
  try {
    enabledState = window.localStorage.getItem(STORAGE_KEY) !== "off"
  } catch {
    enabledState = true
  }
}

export function isInterfaceSoundsEnabled(): boolean {
  hydrateFromStorage()
  return enabledState
}

export function serverInterfaceSoundsSnapshot(): boolean {
  return true
}

export function setInterfaceSoundsEnabled(next: boolean) {
  hydrateFromStorage()
  enabledState = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off")
  } catch {
    // Ignore restricted storage
  }
  subscribers.forEach((fn) => fn())
}

export function subscribeInterfaceSounds(cb: () => void): () => void {
  hydrateFromStorage()
  subscribers.add(cb)

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      enabledState = event.newValue !== "off"
      subscribers.forEach((fn) => fn())
    }
  }

  if (subscribers.size === 1 && typeof window !== "undefined") {
    window.addEventListener("storage", onStorage)
  }

  return () => {
    subscribers.delete(cb)
    if (subscribers.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage)
    }
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  if (audioCtx) return audioCtx
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctor) return null
  try {
    audioCtx = new Ctor()
  } catch {
    return null
  }
  return audioCtx
}

function synthesizeSpec(ctx: AudioContext, spec: SoundSpec) {
  const startBase = ctx.currentTime
  const master = ctx.createGain()
  master.gain.value = spec.masterGain
  master.connect(ctx.destination)

  const cleanupNodes: AudioNode[] = []

  if (spec.shimmer) {
    const delay = ctx.createDelay(1)
    delay.delayTime.value = spec.shimmer.delay

    const lp = ctx.createBiquadFilter()
    lp.type = "lowpass"
    lp.frequency.value = spec.shimmer.lowpass

    const fb = ctx.createGain()
    fb.gain.value = spec.shimmer.feedback

    const wet = ctx.createGain()
    wet.gain.value = spec.shimmer.wet

    master.connect(delay)
    delay.connect(lp)
    lp.connect(fb)
    fb.connect(delay)
    lp.connect(wet)
    wet.connect(ctx.destination)

    cleanupNodes.push(delay, lp, fb, wet)
  }

  for (const layer of spec.layers) {
    const t0 = startBase + (layer.offset ?? 0)
    if (layer.kind === "tone") {
      const osc = ctx.createOscillator()
      osc.type = layer.waveform
      osc.frequency.setValueAtTime(layer.frequency, t0)
      if (layer.detune) osc.detune.value = layer.detune
      if (layer.glideTo !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(
          layer.glideTo,
          t0 + (layer.glideTime ?? layer.attack + layer.decay)
        )
      }

      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, t0)
      env.gain.exponentialRampToValueAtTime(layer.peak, t0 + layer.attack)
      env.gain.exponentialRampToValueAtTime(
        0.0001,
        t0 + layer.attack + layer.decay
      )

      osc.connect(env).connect(master)
      osc.start(t0)
      osc.stop(t0 + layer.attack + layer.decay + 0.05)
    } else {
      const dur = layer.attack + layer.decay + 0.05
      const len = Math.max(1, Math.floor(dur * ctx.sampleRate))
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1
      }

      const src = ctx.createBufferSource()
      src.buffer = buf

      const filter = ctx.createBiquadFilter()
      filter.type = layer.filterType
      filter.frequency.value = layer.filterFrequency
      if (layer.filterQ !== undefined) filter.Q.value = layer.filterQ

      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, t0)
      env.gain.exponentialRampToValueAtTime(layer.peak, t0 + layer.attack)
      env.gain.exponentialRampToValueAtTime(
        0.0001,
        t0 + layer.attack + layer.decay
      )

      src.connect(filter).connect(env).connect(master)
      src.start(t0)
      src.stop(t0 + dur)
    }
  }

  const maxLayerEnd = Math.max(
    ...spec.layers.map((l) => (l.offset ?? 0) + l.attack + l.decay + 0.05)
  )
  const shimmerTail = spec.shimmer
    ? spec.shimmer.feedback <= 0
      ? 0
      : spec.shimmer.feedback >= 1
        ? spec.shimmer.delay
        : spec.shimmer.delay *
          (1 + Math.ceil(Math.log(0.001) / Math.log(spec.shimmer.feedback)))
    : 0

  setTimeout(() => {
    try {
      master.disconnect()
      for (const n of cleanupNodes) n.disconnect()
    } catch {
      // Ignore already disconnected nodes
    }
  }, (maxLayerEnd + shimmerTail + 0.06) * 1000)
}

export function playInterfaceSound(
  preset: InterfaceSoundPreset = "tick"
): void {
  if (!isInterfaceSoundsEnabled()) return
  const spec = SOUND_PRESETS[preset]
  if (!spec) return

  const now = typeof performance !== "undefined" ? performance.now() : Date.now()
  const prev = lastPlayedAt.get(preset) ?? 0
  if (spec.minIntervalMs && now - prev < spec.minIntervalMs) return
  lastPlayedAt.set(preset, now)

  const ctx = getAudioContext()
  if (!ctx) return

  if (ctx.state === "running") {
    synthesizeSpec(ctx, spec)
  } else {
    try {
      ctx.resume().then(
        () => {
          if (enabledState && ctx.state === "running") {
            synthesizeSpec(ctx, spec)
          }
        },
        () => {}
      )
    } catch {
      // Ignore autoplay lock rejections before gesture
    }
  }
}
