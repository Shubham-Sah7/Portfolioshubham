"use client"

import { useEffect, useRef, useState, useCallback } from 'react'
import { playInterfaceSound } from '@/lib/interface-sounds'

// Serene neoclassical chord cycle in D major (frequencies in Hz)
// Progression: Dmaj7 -> Bm7 -> Gmaj7 -> A6sus4
interface ChordVoicing {
  pad: readonly number[]
  melody: readonly number[]
  arp: readonly number[]
}

const SCORE_PROGRESSION: readonly ChordVoicing[] = [
  {
    // Dmaj7: warm tonic home
    pad: [146.83, 220.0, 277.18],       // D3, A3, C#4
    melody: [587.33, 554.37, 440.0, 369.99], // D5, C#5, A4, F#4
    arp: [440.0, 554.37, 587.33],
  },
  {
    // Bm7: reflective minor VI
    pad: [123.47, 220.0, 293.66],       // B2, A3, D4
    melody: [493.88, 440.0, 369.99, 587.33], // B4, A4, F#4, D5
    arp: [369.99, 440.0, 493.88],
  },
  {
    // Gmaj7: luminous lift
    pad: [98.0, 196.0, 246.94, 369.99], // G2, G3, B3, F#4
    melody: [493.88, 554.37, 587.33, 739.99], // B4, C#5, D5, F#5
    arp: [392.0, 493.88, 659.25],
  },
  {
    // A6sus4 -> Aadd9: gentle open suspension
    pad: [110.0, 220.0, 293.66, 329.63], // A2, A3, D4, E4
    melody: [659.25, 587.33, 493.88, 440.0], // E5, D5, B4, A4
    arp: [440.0, 587.33, 659.25],
  },
] as const

const CHORD_INTERVAL_MS = 4600

/** Generates a warm stereo chamber / wooden concert hall impulse response */
function createChamberImpulse(ctx: AudioContext, durationSec = 2.8): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec)
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate)

  for (let ch = 0; ch < 2; ch++) {
    const channel = impulse.getChannelData(ch)
    let lpState = 0
    for (let i = 0; i < length; i++) {
      const t = i / length
      const decay = Math.pow(1 - t, 2.55)
      const white = Math.random() * 2 - 1
      lpState = lpState * 0.76 + white * 0.24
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
  const activeTimers   = useRef<Set<ReturnType<typeof setTimeout>>>(new Set())
  const stopTimer      = useRef<ReturnType<typeof setTimeout> | null>(null)
  const musicActive    = useRef(false)
  const startedManual  = useRef(false)
  const stepRef        = useRef(0)

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      activeTimers.current.delete(id)
      fn()
    }, ms)
    activeTimers.current.add(id)
    return id
  }, [])

  const clearScheduledMusic = useCallback(() => {
    activeTimers.current.forEach((id) => clearTimeout(id))
    activeTimers.current.clear()
  }, [])

  // ── Voice 1: Intimate Felt Piano Note (soft mallet + warm wood decay) ──
  const playFeltPianoNote = useCallback(
    (
      ctx: AudioContext,
      dryBus: GainNode,
      wetBus: GainNode,
      freq: number,
      velocity = 0.085,
      panOffset = 0,
      decaySec = 3.2
    ) => {
      const now = ctx.currentTime

      // Delicate mechanical felt thud transient (~14 ms)
      const malletLen = Math.max(1, Math.floor(ctx.sampleRate * 0.018))
      const malletBuf = ctx.createBuffer(1, malletLen, ctx.sampleRate)
      const malletData = malletBuf.getChannelData(0)
      for (let i = 0; i < malletLen; i++) {
        malletData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / malletLen, 2)
      }
      const malletSrc = ctx.createBufferSource()
      malletSrc.buffer = malletBuf
      const malletLp = ctx.createBiquadFilter()
      malletLp.type = 'lowpass'
      malletLp.frequency.value = 520
      const malletGain = ctx.createGain()
      malletGain.gain.value = velocity * 0.22
      malletSrc.connect(malletLp).connect(malletGain).connect(dryBus)
      malletSrc.start(now)

      // Piano string body + damped brightness sweep
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(Math.min(2400, freq * 3.6), now)
      filter.frequency.exponentialRampToValueAtTime(Math.max(360, freq * 1.1), now + decaySec * 0.85)
      filter.Q.value = 0.7

      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, now)
      env.gain.linearRampToValueAtTime(velocity, now + 0.014)
      env.gain.exponentialRampToValueAtTime(velocity * 0.28, now + decaySec * 0.38)
      env.gain.exponentialRampToValueAtTime(0.0001, now + decaySec)

      const partials = [
        { mult: 1, gain: 0.78, wave: 'sine' as OscillatorType, detune: -2 },
        { mult: 1, gain: 0.22, wave: 'triangle' as OscillatorType, detune: 2.5 },
        { mult: 2, gain: 0.14, wave: 'sine' as OscillatorType, detune: 1.5 },
      ]

      partials.forEach((p) => {
        const osc = ctx.createOscillator()
        const pGain = ctx.createGain()
        osc.type = p.wave
        osc.frequency.value = freq * p.mult
        osc.detune.value = p.detune
        pGain.gain.value = p.gain
        osc.connect(pGain).connect(filter)
        osc.start(now)
        osc.stop(now + decaySec + 0.1)
      })

      if (typeof ctx.createStereoPanner === 'function') {
        const pan = ctx.createStereoPanner()
        pan.pan.value = Math.max(-0.45, Math.min(0.45, panOffset))
        filter.connect(env).connect(pan)
        pan.connect(dryBus)
        pan.connect(wetBus)
      } else {
        filter.connect(env)
        env.connect(dryBus)
        env.connect(wetBus)
      }
    },
    []
  )

  // ── Voice 2: Velvety Chamber Strings Pad (long crossfaded swell) ───────
  const playStringPadChord = useCallback(
    (
      ctx: AudioContext,
      dryBus: GainNode,
      wetBus: GainNode,
      freqs: readonly number[],
      durationSec = 5.6
    ) => {
      const now = ctx.currentTime

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 720
      filter.Q.value = 0.5

      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, now)
      env.gain.linearRampToValueAtTime(0.042, now + 1.8)
      env.gain.setValueAtTime(0.042, now + durationSec - 2.0)
      env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

      freqs.forEach((freq, idx) => {
        ;[-6, 6].forEach((detune, voiceIdx) => {
          const osc = ctx.createOscillator()
          const vGain = ctx.createGain()
          osc.type = 'triangle'
          osc.frequency.value = freq
          osc.detune.value = detune
          vGain.gain.value = 0.5 / freqs.length

          if (typeof ctx.createStereoPanner === 'function') {
            const pan = ctx.createStereoPanner()
            pan.pan.value = (voiceIdx === 0 ? -1 : 1) * (0.14 + (idx % 2) * 0.12)
            osc.connect(vGain).connect(pan).connect(filter)
          } else {
            osc.connect(vGain).connect(filter)
          }

          osc.start(now)
          osc.stop(now + durationSec + 0.15)
        })
      })

      filter.connect(env)
      env.connect(dryBus)
      env.connect(wetBus)
    },
    []
  )

  // ── Voice 3: Delicate Plucked Harp Grace Arpeggio ──────────────────────
  const playHarpPluck = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode, freq: number) => {
      const now = ctx.currentTime
      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, now)
      env.gain.linearRampToValueAtTime(0.036, now + 0.008)
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1)

      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.setValueAtTime(2200, now)
      lp.frequency.exponentialRampToValueAtTime(600, now + 1.6)

      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = freq
      osc.connect(lp).connect(env)
      env.connect(dryBus)
      env.connect(wetBus)

      osc.start(now)
      osc.stop(now + 2.2)
    },
    []
  )

  // ── Generative Measure Scheduler (smooth lyrical phrases, zero buzz) ───
  const scheduleNextMeasure = useCallback(
    (ctx: AudioContext, dryBus: GainNode, wetBus: GainNode) => {
      if (!musicActive.current) return

      const chordIndex = stepRef.current % SCORE_PROGRESSION.length
      const chord = SCORE_PROGRESSION[chordIndex]
      const barCount = stepRef.current
      stepRef.current += 1

      // 1. Warm chamber pad swelling underneath the measure
      playStringPadChord(ctx, dryBus, wetBus, chord.pad, 5.6)

      // 2. Gentle warm left-hand felt piano root + fifth anchor
      playFeltPianoNote(ctx, dryBus, wetBus, chord.pad[0], 0.072, -0.22, 3.9)
      scheduleTimeout(() => {
        if (!musicActive.current) return
        playFeltPianoNote(ctx, dryBus, wetBus, chord.pad[1], 0.056, -0.1, 3.4)
      }, 640 + Math.random() * 80)

      // 3. Unhurried expressive right-hand melody phrase across the bar
      const pickA = chord.melody[barCount % chord.melody.length]
      const pickB = chord.melody[(barCount + 1) % chord.melody.length]
      const pickC = chord.melody[(barCount + 2) % chord.melody.length]

      scheduleTimeout(() => {
        if (!musicActive.current) return
        playFeltPianoNote(ctx, dryBus, wetBus, pickA, 0.068, 0.16, 3.1)
      }, 1320 + Math.random() * 110)

      scheduleTimeout(() => {
        if (!musicActive.current) return
        playFeltPianoNote(ctx, dryBus, wetBus, pickB, 0.06, 0.24, 2.8)
      }, 2480 + Math.random() * 140)

      if (barCount % 2 === 1) {
        scheduleTimeout(() => {
          if (!musicActive.current) return
          playFeltPianoNote(ctx, dryBus, wetBus, pickC, 0.05, 0.28, 3.0)
        }, 3520 + Math.random() * 120)
      }

      // 4. Airy 3-note harp flourish every second chord
      if (barCount % 2 === 0) {
        chord.arp.forEach((arpFreq, idx) => {
          scheduleTimeout(() => {
            if (!musicActive.current) return
            playHarpPluck(ctx, dryBus, wetBus, arpFreq)
          }, 3450 + idx * 145)
        })
      }

      scheduleTimeout(() => {
        scheduleNextMeasure(ctx, dryBus, wetBus)
      }, CHORD_INTERVAL_MS)
    },
    [playFeltPianoNote, playHarpPluck, playStringPadChord, scheduleTimeout]
  )

  // ── Fade out and tear down audio cleanly ──────────────────────────────
  const stopAudio = useCallback(
    (fadeTime = 1.0) => {
      clearScheduledMusic()
      if (stopTimer.current) clearTimeout(stopTimer.current)

      musicActive.current = false
      startedManual.current = false

      const ctx = ctxRef.current
      const master = masterRef.current

      ctxRef.current = null
      masterRef.current = null
      dryBusRef.current = null
      wetBusRef.current = null

      if (master && ctx) {
        try {
          const now = ctx.currentTime
          master.gain.cancelScheduledValues(now)
          master.gain.setValueAtTime(master.gain.value, now)
          master.gain.linearRampToValueAtTime(0, now + fadeTime)
        } catch {
          // Ignore closed context
        }
        stopTimer.current = setTimeout(() => {
          ctx.close().catch(() => {})
        }, (fadeTime + 0.25) * 1000)
      }
      setIsPlaying(false)
    },
    [clearScheduledMusic]
  )

  // ── Start chamber piano & strings score ───────────────────────────────
  const startMusic = useCallback(
    async (manual = false) => {
      if (musicActive.current) {
        if (manual) startedManual.current = true
        return
      }
      if (stopTimer.current) {
        clearTimeout(stopTimer.current)
        stopTimer.current = null
      }

      musicActive.current = true
      startedManual.current = manual

      try {
        const AudioCtx =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext
        const ctx = new AudioCtx()
        await ctx.resume()

        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -16
        limiter.knee.value = 14
        limiter.ratio.value = 3
        limiter.attack.value = 0.01
        limiter.release.value = 0.22

        const master = ctx.createGain()
        master.gain.setValueAtTime(0, ctx.currentTime)
        master.gain.linearRampToValueAtTime(0.42, ctx.currentTime + 1.2)

        const dryBus = ctx.createGain()
        dryBus.gain.value = 0.72

        const wetBus = ctx.createGain()
        wetBus.gain.value = 0.44

        const convolver = ctx.createConvolver()
        convolver.buffer = createChamberImpulse(ctx, 2.8)

        const wetFilter = ctx.createBiquadFilter()
        wetFilter.type = 'lowpass'
        wetFilter.frequency.value = 2400

        dryBus.connect(limiter)
        wetBus.connect(convolver).connect(wetFilter).connect(limiter)
        limiter.connect(master).connect(ctx.destination)

        ctxRef.current = ctx
        masterRef.current = master
        dryBusRef.current = dryBus
        wetBusRef.current = wetBus

        stepRef.current = 0
        scheduleNextMeasure(ctx, dryBus, wetBus)
        setIsPlaying(true)
      } catch {
        musicActive.current = false
        startedManual.current = false
      }
    },
    [scheduleNextMeasure]
  )

  // ── Loader event hooks (kept strictly for Classic splash transition) ──
  useEffect(() => {
    const onStart = () => {
      startMusic(false)
    }

    const onLoaderExit = () => {
      if (!ctxRef.current || !dryBusRef.current || !wetBusRef.current) return
      // Play a bright tonic resolve note as loader reveals hero
      playFeltPianoNote(ctxRef.current, dryBusRef.current, wetBusRef.current, 587.33, 0.08, 0.1, 3.6)
      if (!startedManual.current) {
        setTimeout(() => stopAudio(1.8), 3000)
      }
    }

    window.addEventListener('ambient-start', onStart)
    window.addEventListener('loader-exit', onLoaderExit)

    return () => {
      window.removeEventListener('ambient-start', onStart)
      window.removeEventListener('loader-exit', onLoaderExit)
    }
  }, [startMusic, playFeltPianoNote, stopAudio])

  // ── Cleanup on unmount / edition switch ───────────────────────────────
  useEffect(() => () => {
    clearScheduledMusic()
    if (stopTimer.current) clearTimeout(stopTimer.current)
    musicActive.current = false
    ctxRef.current?.close().catch(() => {})
  }, [clearScheduledMusic])

  const toggle = useCallback(() => {
    playInterfaceSound('toggle')
    if (isPlaying) stopAudio()
    else startMusic(true)
  }, [isPlaying, stopAudio, startMusic])

  return (
    <button
      onClick={toggle}
      data-sound-custom
      aria-label={isPlaying ? 'Mute ambient music' : 'Play ambient music — calm piano & strings'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Mute ambient music' : 'Play ambient music — calm piano & strings'}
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
