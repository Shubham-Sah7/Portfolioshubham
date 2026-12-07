"use client"

import { useEffect, useRef, useState, useCallback } from 'react'
import { playInterfaceSound } from '@/lib/interface-sounds'

const TANPURA_STRINGS = [98.0, 130.81, 130.81, 65.41] as const // Pa (G2), Sa' (C3), Sa' (C3), Sa (C2)

/** Generates a warm stereo courtyard / hall impulse response for Web Audio reverb */
function createHallImpulse(ctx: AudioContext, durationSec = 2.6): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec)
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate)

  for (let ch = 0; ch < 2; ch++) {
    const channel = impulse.getChannelData(ch)
    let lpState = 0
    for (let i = 0; i < length; i++) {
      const decay = Math.pow(1 - i / length, 2.75)
      const white = Math.random() * 2 - 1
      lpState = lpState * 0.72 + white * 0.28
      channel[i] = lpState * decay
    }
  }

  return impulse
}

export default function AmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false)

  const ctxRef         = useRef<AudioContext | null>(null)
  const masterRef      = useRef<GainNode | null>(null)
  const dryBusRef      = useRef<GainNode | null>(null)
  const wetBusRef      = useRef<GainNode | null>(null)
  const oscRefs        = useRef<AudioNode[]>([])
  const bellTimer      = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pluckTimer     = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stopTimer      = useRef<ReturnType<typeof setTimeout> | null>(null)
  const droneActive    = useRef(false)
  const startedManual  = useRef(false)
  const stringStepRef  = useRef(0)

  // ── Tanpura harmonic bed with stereo spread & organic LFO swells ───
  const buildDrone = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode) => {
      const Sa    = 65.41
      const harms = [1, 2, 3, 4, 5, 6, 7, 8]
      const amps  = [0.22, 0.16, 0.12, 0.085, 0.06, 0.04, 0.028, 0.018]
      const nodes: AudioNode[] = []

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 1650
      filter.Q.value = 0.5
      filter.connect(dryBus)
      filter.connect(wetBus)

      harms.forEach((h, i) => {
        const osc  = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = i === 0 ? 'triangle' : 'sine'
        osc.frequency.value = Sa * h
        osc.detune.value = (Math.random() - 0.5) * 4.5
        gain.gain.value = amps[i]

        const lfo     = ctx.createOscillator()
        const lfoGain = ctx.createGain()
        lfo.type = 'sine'
        lfo.frequency.value = 0.055 + i * 0.008
        lfoGain.gain.value  = amps[i] * 0.34
        lfo.connect(lfoGain)
        lfoGain.connect(gain.gain)

        if (typeof ctx.createStereoPanner === 'function') {
          const pan = ctx.createStereoPanner()
          pan.pan.value = ((i % 2 === 0 ? 1 : -1) * Math.min(i, 4)) * 0.04
          osc.connect(gain).connect(pan).connect(filter)
        } else {
          osc.connect(gain).connect(filter)
        }

        osc.start()
        lfo.start()
        nodes.push(osc, lfo)
      })

      return nodes
    },
    []
  )

  // ── Soft open-string tanpura pluck with swept jawari resonance ───
  const pluckTanpuraString = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode, freq: number) => {
      const now = ctx.currentTime

      const strFilter = ctx.createBiquadFilter()
      strFilter.type = 'lowpass'
      strFilter.frequency.setValueAtTime(1150, now)
      strFilter.frequency.exponentialRampToValueAtTime(280, now + 3.2)
      strFilter.Q.value = 1.4

      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, now)
      env.gain.linearRampToValueAtTime(0.085, now + 0.14)
      env.gain.exponentialRampToValueAtTime(0.0001, now + 3.5)

      const partials = [
        { mult: 1, gain: 0.72, wave: 'triangle' as OscillatorType },
        { mult: 2, gain: 0.34, wave: 'sine' as OscillatorType },
        { mult: 3, gain: 0.16, wave: 'sine' as OscillatorType },
      ]

      partials.forEach((p) => {
        const osc = ctx.createOscillator()
        const pGain = ctx.createGain()
        osc.type = p.wave
        osc.frequency.value = freq * p.mult
        osc.detune.value = (Math.random() - 0.5) * 3
        pGain.gain.value = p.gain
        osc.connect(pGain).connect(strFilter)
        osc.start(now)
        osc.stop(now + 3.6)
      })

      strFilter.connect(env)
      env.connect(dryBus)
      env.connect(wetBus)
    },
    []
  )

  const schedulePluckLoop = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode) => {
      if (!droneActive.current) return
      const freq = TANPURA_STRINGS[stringStepRef.current % TANPURA_STRINGS.length]
      stringStepRef.current += 1
      pluckTanpuraString(ctx, dryBus, wetBus, freq)

      pluckTimer.current = setTimeout(() => {
        schedulePluckLoop(ctx, dryBus, wetBus)
      }, 2250 + Math.random() * 450)
    },
    [pluckTanpuraString]
  )

  // ── Resonant temple bell — warm undertone + metallic shimmer ──────
  const ringBell = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode, level = 1) => {
      const partials = [220, 440, 1213, 1946, 2680]
      const weights  = [0.028, 0.055, 0.03, 0.018, 0.01]
      const decays   = [5.4, 5.8, 4.4, 3.6, 2.8]
      const now = ctx.currentTime

      const dryBell = ctx.createGain()
      const wetBell = ctx.createGain()
      dryBell.gain.value = 0.75 * level
      wetBell.gain.value = 0.85 * level
      dryBell.connect(dryBus)
      wetBell.connect(wetBus)

      partials.forEach((freq, i) => {
        const osc  = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.linearRampToValueAtTime(weights[i], now + 0.005)
        gain.gain.exponentialRampToValueAtTime(0.00001, now + decays[i])
        osc.connect(gain)
        gain.connect(dryBell)
        gain.connect(wetBell)
        osc.start(now)
        osc.stop(now + decays[i] + 0.25)
      })
    },
    []
  )

  // ── Recurring bell schedule (manual play mode) ────────────────────
  const scheduleBell = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode) => {
      bellTimer.current = setTimeout(() => {
        if (!droneActive.current) return
        ringBell(ctx, dryBus, wetBus, 0.9)
        scheduleBell(ctx, dryBus, wetBus)
      }, 22000 + Math.random() * 14000)
    },
    [ringBell]
  )

  // ── Tear down audio cleanly ───────────────────────────────────────
  const stopAudio = useCallback((fadeTime = 1.2) => {
    if (bellTimer.current) clearTimeout(bellTimer.current)
    if (pluckTimer.current) clearTimeout(pluckTimer.current)
    if (stopTimer.current) clearTimeout(stopTimer.current)

    bellTimer.current = null
    pluckTimer.current = null
    droneActive.current = false
    startedManual.current = false

    const ctx = ctxRef.current
    const master = masterRef.current
    const activeNodes = oscRefs.current

    ctxRef.current = null
    masterRef.current = null
    dryBusRef.current = null
    wetBusRef.current = null
    oscRefs.current = []

    if (master && ctx) {
      try {
        const now = ctx.currentTime
        master.gain.cancelScheduledValues(now)
        master.gain.setValueAtTime(master.gain.value, now)
        master.gain.linearRampToValueAtTime(0, now + fadeTime)
      } catch {
        // Ignore stopped context
      }
      stopTimer.current = setTimeout(() => {
        activeNodes.forEach((n) => {
          try {
            ;(n as OscillatorNode).stop()
          } catch {
            // Already stopped
          }
        })
        ctx.close().catch(() => {})
      }, (fadeTime + 0.25) * 1000)
    }
    setIsPlaying(false)
  }, [])

  // ── Start acoustic soundscape ─────────────────────────────────────
  const startDrone = useCallback(
    async (manual = false) => {
      if (droneActive.current) {
        if (manual) startedManual.current = true
        return
      }
      if (stopTimer.current) {
        clearTimeout(stopTimer.current)
        stopTimer.current = null
      }

      droneActive.current = true
      startedManual.current = manual

      try {
        const AudioCtx =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext
        const ctx = new AudioCtx()
        await ctx.resume()

        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -18
        limiter.knee.value = 12
        limiter.ratio.value = 3
        limiter.attack.value = 0.01
        limiter.release.value = 0.2

        const master = ctx.createGain()
        master.gain.setValueAtTime(0, ctx.currentTime)
        master.gain.linearRampToValueAtTime(0.24, ctx.currentTime + 1.4)

        const dryBus = ctx.createGain()
        dryBus.gain.value = 0.78

        const wetBus = ctx.createGain()
        wetBus.gain.value = 0.36

        const convolver = ctx.createConvolver()
        convolver.buffer = createHallImpulse(ctx, 2.6)

        const wetFilter = ctx.createBiquadFilter()
        wetFilter.type = 'lowpass'
        wetFilter.frequency.value = 2600

        dryBus.connect(limiter)
        wetBus.connect(convolver).connect(wetFilter).connect(limiter)
        limiter.connect(master).connect(ctx.destination)

        ctxRef.current = ctx
        masterRef.current = master
        dryBusRef.current = dryBus
        wetBusRef.current = wetBus

        oscRefs.current = buildDrone(ctx, dryBus, wetBus)
        stringStepRef.current = 0
        schedulePluckLoop(ctx, dryBus, wetBus)
        setIsPlaying(true)
      } catch {
        droneActive.current = false
        startedManual.current = false
      }
    },
    [buildDrone, schedulePluckLoop]
  )

  // ── Manual play with warm entrance bell ───────────────────────────
  const startManual = useCallback(async () => {
    await startDrone(true)
    if (ctxRef.current && dryBusRef.current && wetBusRef.current) {
      const ctx = ctxRef.current
      const dryBus = dryBusRef.current
      const wetBus = wetBusRef.current
      ringBell(ctx, dryBus, wetBus, 0.72)
      scheduleBell(ctx, dryBus, wetBus)
    }
  }, [startDrone, ringBell, scheduleBell])

  // ── Wire loader splash audio cleanly ──────────────────────────────
  useEffect(() => {
    const onStart = () => {
      startDrone(false)
    }

    const onLoaderExit = () => {
      if (!ctxRef.current || !dryBusRef.current || !wetBusRef.current) return
      ringBell(ctxRef.current, dryBusRef.current, wetBusRef.current, 0.85)
      if (!startedManual.current) {
        setTimeout(() => stopAudio(2), 3200)
      }
    }

    window.addEventListener('ambient-start', onStart)
    window.addEventListener('loader-exit', onLoaderExit)

    return () => {
      window.removeEventListener('ambient-start', onStart)
      window.removeEventListener('loader-exit', onLoaderExit)
    }
  }, [startDrone, ringBell, stopAudio])

  // ── Cleanup on unmount / edition switch ───────────────────────────
  useEffect(() => () => {
    if (bellTimer.current) clearTimeout(bellTimer.current)
    if (pluckTimer.current) clearTimeout(pluckTimer.current)
    if (stopTimer.current) clearTimeout(stopTimer.current)
    oscRefs.current.forEach((n) => {
      try {
        ;(n as OscillatorNode).stop()
      } catch {
        // Ignore
      }
    })
    ctxRef.current?.close().catch(() => {})
  }, [])

  const toggle = useCallback(() => {
    playInterfaceSound('toggle')
    if (isPlaying) stopAudio()
    else startManual()
  }, [isPlaying, stopAudio, startManual])

  return (
    <button
      onClick={toggle}
      data-sound-custom
      aria-label={isPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape — tanpura & temple bells'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape — tanpura & temple bells'}
      className="fixed bottom-[74px] right-4 z-[10000] flex items-center justify-center w-8 h-8 transition-all duration-300 hover:scale-110 select-none sm:bottom-[78px] sm:right-6"
      style={{
        background:     isPlaying ? 'rgba(19,18,16,0.90)' : 'rgba(247,244,239,0.90)',
        border:         isPlaying ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.12)',
        backdropFilter: 'blur(10px)',
        boxShadow:      isPlaying ? '0 4px 20px rgba(0,0,0,0.35)' : '0 4px 16px rgba(0,0,0,0.08)',
      }}
    >
      {isPlaying ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="rgba(255,255,255,0.85)" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(255,255,255,0.15)" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="rgba(0,0,0,0.45)" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(0,0,0,0.06)" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  )
}
