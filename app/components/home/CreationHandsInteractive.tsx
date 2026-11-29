"use client"

import React, { useEffect, useRef } from "react"

export interface CreationHandsInteractiveProps {
  className?: string
  src?: string
  color?: [number, number, number]
  pointSize?: number
  radius?: number
  force?: number
  maxDisplacement?: number
  returnForce?: number
}

const VERTEX_SHADER = `
uniform vec2 u_res;
uniform float u_size;
uniform float u_time;
uniform float u_breathe;
uniform float u_twinkle;
uniform float u_blend;
uniform float u_reveal;
attribute vec2 a_prev;
attribute vec2 a_pos;
attribute float a_alpha;
attribute float a_phase;
varying float v_alpha;
varying vec2 v_pos;

void main() {
  vec2 p = mix(a_prev, a_pos, u_blend);
  p += u_breathe * vec2(sin(u_time * 0.7 + a_phase), cos(u_time * 0.55 + a_phase * 1.7));
  vec2 clip = (p / u_res) * 2.0 - 1.0;
  gl_Position = vec4(clip * vec2(1.0, -1.0), 0.0, 1.0);
  gl_PointSize = u_size;
  v_alpha = a_alpha * u_reveal * (1.0 - u_twinkle * (0.5 + 0.5 * sin(u_time * 1.3 + a_phase * 3.1)));
  v_pos = p;
}
`

const FRAGMENT_SHADER = `
precision highp float;
uniform vec3 u_color;
varying float v_alpha;
varying vec2 v_pos;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = v_alpha * (1.0 - smoothstep(0.32, 0.5, d));
  if (a < 0.01) discard;
  gl_FragColor = vec4(u_color * a, a);
}
`

export default function CreationHandsInteractive({
  className = "",
  src = "/images/HomeImages/particle-hero.svg",
  color = [24, 24, 27], // deep ink #18181B
  pointSize = 2.2,
  radius = 350,
  force = 0.0035,
  maxDisplacement = 90,
  returnForce = 0.035,
}: CreationHandsInteractiveProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const gl = canvas.getContext("webgl", {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    })

    if (!gl) {
      console.warn("WebGL not supported for CreationHandsInteractive")
      return
    }

    // Shader compilation
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader error:", gl.getShaderInfoLog(shader))
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vs = createShader(gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program))
      return
    }

    gl.useProgram(program)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    // Attrib and Uniform locations
    const aPosLoc = gl.getAttribLocation(program, "a_pos")
    const aPrevLoc = gl.getAttribLocation(program, "a_prev")
    const aAlphaLoc = gl.getAttribLocation(program, "a_alpha")
    const aPhaseLoc = gl.getAttribLocation(program, "a_phase")

    const uResLoc = gl.getUniformLocation(program, "u_res")
    const uSizeLoc = gl.getUniformLocation(program, "u_size")
    const uTimeLoc = gl.getUniformLocation(program, "u_time")
    const uBreatheLoc = gl.getUniformLocation(program, "u_breathe")
    const uTwinkleLoc = gl.getUniformLocation(program, "u_twinkle")
    const uBlendLoc = gl.getUniformLocation(program, "u_blend")
    const uRevealLoc = gl.getUniformLocation(program, "u_reveal")
    const uColorLoc = gl.getUniformLocation(program, "u_color")

    gl.uniform3f(uColorLoc, color[0] / 255, color[1] / 255, color[2] / 255)

    const posBuffer = gl.createBuffer()
    const prevBuffer = gl.createBuffer()
    const alphaBuffer = gl.createBuffer()
    const phaseBuffer = gl.createBuffer()

    let particleCount = 0
    let homeX = new Float32Array(0)
    let homeY = new Float32Array(0)
    let currentPos = new Float32Array(0)
    let prevPos = new Float32Array(0)
    let velX = new Float32Array(0)
    let velY = new Float32Array(0)
    let alphas = new Float32Array(0)
    let phases = new Float32Array(0)
    let isAdamArray = new Uint8Array(0)

    // Assemble / Reveal Animation state (Om Hindlekar spring assembly)
    let assembleFrame = 0
    let assembleDelays = new Uint16Array(0)
    let startTime = performance.now()
    let tipAdamTarget = { x: 0, y: 0 }
    let tipCreatorTarget = { x: 0, y: 0 }

    let dpr = 1
    let width = 0
    let height = 0
    let activePointer = { x: -1e5, y: -1e5 }
    let pointerStrength = 0
    let shockwave = { x: 0, y: 0, t: -1e9 }

    let isDisposed = false
    let animId = 0
    let lastTime = performance.now()
    let accumTime = 0
    const fixedDt = 1000 / 60

    // Scatter and trigger assemble animation
    const triggerAssemble = () => {
      if (particleCount === 0) return

      let maxDistAdam = 1
      let maxDistCreator = 1
      for (let i = 0; i < particleCount; i++) {
        const isAdam = isAdamArray[i] === 1
        const tipX = (isAdam ? tipAdamTarget.x : tipCreatorTarget.x) * dpr
        const tipY = (isAdam ? tipAdamTarget.y : tipCreatorTarget.y) * dpr
        const d = Math.hypot(homeX[i] - tipX, homeY[i] - tipY)
        if (isAdam) maxDistAdam = Math.max(maxDistAdam, d)
        else maxDistCreator = Math.max(maxDistCreator, d)
      }

      for (let i = 0; i < particleCount; i++) {
        const isAdam = isAdamArray[i] === 1
        const tipX = (isAdam ? tipAdamTarget.x : tipCreatorTarget.x) * dpr
        const tipY = (isAdam ? tipAdamTarget.y : tipCreatorTarget.y) * dpr
        const normDist = Math.hypot(homeX[i] - tipX, homeY[i] - tipY) / (isAdam ? maxDistAdam : maxDistCreator)

        // Stagger: wrist particles start assembling first, fingertips arrive last
        assembleDelays[i] = Math.round(20 * Math.random() + (1.0 - normDist) * 16)

        // Scatter outward with directional bias toward the pillars
        const angle = Math.atan2(homeY[i] - tipY, homeX[i] - tipX) + (Math.random() - 0.5) * 1.5
        const dist = (45 + Math.random() * 135) * dpr
        const pillarBias = (isAdam ? -40 : 40) * dpr

        const startPosX = homeX[i] + Math.cos(angle) * dist + pillarBias
        const startPosY = homeY[i] + Math.sin(angle) * dist * 0.75

        currentPos[2 * i] = startPosX
        currentPos[2 * i + 1] = startPosY
        prevPos[2 * i] = startPosX
        prevPos[2 * i + 1] = startPosY
        velX[i] = 0
        velY[i] = 0
      }

      assembleFrame = 0
      startTime = performance.now()

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, currentPos)

      gl.bindBuffer(gl.ARRAY_BUFFER, prevBuffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, prevPos)
    }

    // Load SVG mask and sample dots
    const maskImg = new Image()
    maskImg.crossOrigin = "anonymous"

    maskImg.onload = () => {
      if (isDisposed) return
      initGrid()
    }
    maskImg.src = src

    const initGrid = () => {
      if (!container || !canvas || !maskImg.complete) return
      const rect = container.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      const isMobile = width < 768

      // Sample mask at native SVG resolution for crisp vector fidelity
      const nativeW = 1916
      const nativeH = 821
      const offscreen = document.createElement("canvas")
      offscreen.width = nativeW
      offscreen.height = nativeH
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true })
      if (!offCtx) return

      offCtx.drawImage(maskImg, 0, 0, nativeW, nativeH)
      const imgData = offCtx.getImageData(0, 0, nativeW, nativeH).data

      // Fingertip coordinates in raw SVG (1916 x 821)
      const adamTipX = 910.2
      const adamTipY = 461.9

      const creatorTipX = 1039.4
      const creatorTipY = 482.7

      // Target positions for Adam (pointing toward 'S' of Shubham) and Creator (pointing toward 'h' of Sah)
      let targetAdamX = width * 0.5 - (isMobile ? 120 : 215)
      let targetAdamY = height * (isMobile ? 0.50 : 0.54)
      let targetCreatorX = width * 0.5 + (isMobile ? 120 : 215)
      let targetCreatorY = height * (isMobile ? 0.50 : 0.54)

      const heading = document.getElementById("hero-name-heading")
      if (heading) {
        const spans = heading.querySelectorAll("span")
        const cRect = container.getBoundingClientRect()
        if (spans.length >= 4) {
          const rectS = spans[0].getBoundingClientRect()
          const rectAh = spans[3].getBoundingClientRect()
          if (rectS.width > 0 && rectAh.width > 0) {
            // Shift left hand noticeably to the left of 'S', and right hand noticeably to the right of 'h'
            const offsetOutward = isMobile ? 14 : 54
            targetAdamX = rectS.left - cRect.left - offsetOutward
            targetAdamY = rectS.top - cRect.top + rectS.height * 0.40

            targetCreatorX = rectAh.right - cRect.left + offsetOutward
            targetCreatorY = rectAh.top - cRect.top + rectAh.height * 0.44
          }
        }
      }

      tipAdamTarget = { x: targetAdamX, y: targetAdamY }
      tipCreatorTarget = { x: targetCreatorX, y: targetCreatorY }

      // Refined smaller scale factors (~25% smaller for refined print proportion)
      const scaleAdam = isMobile
        ? Math.min(Math.max((width * 0.28) / 890, 0.18), 0.24)
        : Math.min(Math.max((width * 0.32) / 890, 0.38), 0.47)

      const scaleCreator = scaleAdam

      const hX: number[] = []
      const hY: number[] = []
      const aList: number[] = []
      const pList: number[] = []
      const isAdamList: number[] = []

      // Sample step: 2 on retina, 2 on desktop
      const step = isMobile ? 3 : 2
      const alphaThreshold = 22

      for (let y = 0; y < nativeH; y += step) {
        for (let x = 0; x < nativeW; x += step) {
          const idx = (y * nativeW + x) * 4
          const a = imgData[idx + 3]
          if (a > alphaThreshold) {
            let worldX = 0
            let worldY = 0
            const isAdam = x < 950

            if (isAdam) {
              // Adam's hand (reaching rightward to 'S' of Shubham)
              worldX = (targetAdamX + (x - adamTipX) * scaleAdam) * dpr
              worldY = (targetAdamY + (y - adamTipY) * scaleAdam) * dpr
            } else {
              // Creator's hand (reaching leftward to 'h' of Sah)
              worldX = (targetCreatorX + (x - creatorTipX) * scaleCreator) * dpr
              worldY = (targetCreatorY + (y - creatorTipY) * scaleCreator) * dpr
            }

            hX.push(worldX)
            hY.push(worldY)
            aList.push(a / 255)
            pList.push(Math.random() * Math.PI * 2)
            isAdamList.push(isAdam ? 1 : 0)
          }
        }
      }

      particleCount = hX.length
      homeX = Float32Array.from(hX)
      homeY = Float32Array.from(hY)
      currentPos = new Float32Array(particleCount * 2)
      prevPos = new Float32Array(particleCount * 2)
      velX = new Float32Array(particleCount)
      velY = new Float32Array(particleCount)
      alphas = Float32Array.from(aList)
      phases = Float32Array.from(pList)
      isAdamArray = Uint8Array.from(isAdamList)
      assembleDelays = new Uint16Array(particleCount)

      // Initial buffer binding
      gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, alphas, gl.STATIC_DRAW)

      gl.bindBuffer(gl.ARRAY_BUFFER, phaseBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, phases, gl.STATIC_DRAW)

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, currentPos, gl.DYNAMIC_DRAW)

      gl.bindBuffer(gl.ARRAY_BUFFER, prevBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, prevPos, gl.DYNAMIC_DRAW)

      // Trigger initial assemble
      triggerAssemble()
    }

    let lastObservedW = 0
    let lastObservedH = 0
    const resizeObserver = new ResizeObserver(([entry]) => {
      const cr = entry.contentRect
      const nw = Math.round(cr.width)
      const nh = Math.round(cr.height)
      if (Math.abs(nw - lastObservedW) > 10 || Math.abs(nh - lastObservedH) > 10) {
        lastObservedW = nw
        lastObservedH = nh
        initGrid()
      }
    })
    resizeObserver.observe(container)

    // Re-trigger assemble right as the loader curtain lifts
    const onLoaderExit = () => {
      setTimeout(() => {
        if (!isDisposed) {
          initGrid()
        }
      }, 350)
    }
    window.addEventListener("loader-exit", onLoaderExit)

    // Re-check alignment once DOM fonts and layout stabilize
    const timeoutId = setTimeout(() => {
      if (!isDisposed) initGrid()
    }, 300)

    // Interactive pointer handling
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const inX = e.clientX >= rect.left - 40 && e.clientX <= rect.right + 40
      const inY = e.clientY >= rect.top - 40 && e.clientY <= rect.bottom + 40

      if (inX && inY) {
        activePointer.x = (e.clientX - rect.left) * dpr
        activePointer.y = (e.clientY - rect.top) * dpr
        pointerStrength = 1.0
      } else {
        pointerStrength = 0.0
      }
    }

    const onPointerLeave = () => {
      activePointer.x = -1e5
      activePointer.y = -1e5
      pointerStrength = 0.0
    }

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (e.clientY <= rect.bottom && e.clientY >= rect.top) {
        shockwave.x = (e.clientX - rect.left) * dpr
        shockwave.y = (e.clientY - rect.top) * dpr
        shockwave.t = performance.now()
      }
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })

    // Physics step
    const stepPhysics = (now: number) => {
      if (particleCount === 0) return

      prevPos.set(currentPos)

      const rad = radius * dpr
      const radSq = rad * rad
      const pStrength = pointerStrength
      const tx = activePointer.x
      const ty = activePointer.y
      const maxDisp = maxDisplacement * dpr
      const shockAge = shockwave.t < 0 ? 1e9 : now - shockwave.t
      const shockR = (shockAge * 1.1) * dpr

      const isAssembling = assembleFrame >= 0

      for (let i = 0; i < particleCount; i++) {
        // Om Hindlekar staggered assemble release
        if (isAssembling && assembleFrame < assembleDelays[i]) {
          continue
        }

        const s = 2 * i
        let cx = currentPos[s]
        let cy = currentPos[s + 1]
        const hx = homeX[i]
        const hy = homeY[i]
        let vx = velX[i]
        let vy = velY[i]

        // 1. Mouse cursor repulsion
        if (pStrength > 0) {
          const dx = cx - tx
          const dy = cy - ty
          const distSq = dx * dx + dy * dy
          if (distSq > 0 && distSq < radSq) {
            const invDist = 1.0 / Math.sqrt(distSq)
            const f = (radSq / distSq) * force * pStrength * Math.max(0.12, 1.0 - Math.hypot(cx - hx, cy - hy) / (2.0 * maxDisp))
            vx += dx * invDist * f
            vy += dy * invDist * f
          }
        }

        // 2. Shockwave ripple on click/tap
        if (shockAge < 900) {
          const sdx = cx - shockwave.x
          const sdy = cy - shockwave.y
          const sdist = Math.sqrt(sdx * sdx + sdy * sdy) + 0.001
          const band = 1.0 - Math.min(1.0, Math.abs(sdist - shockR) / (40.0 * dpr))
          if (band > 0) {
            const sf = band * 5.4 * (1.0 - shockAge / 900.0)
            vx += (sdx / sdist) * sf
            vy += (sdy / sdist) * sf
          }
        }

        // 3. Elastic spring return toward home with damping (0.82)
        // Spring pull brings particles swiftly and smoothly into contour
        const effectiveReturnForce = isAssembling ? returnForce * 1.3 : returnForce
        let nx = cx + (vx *= 0.82) + (hx - cx) * effectiveReturnForce
        let ny = cy + (vy *= 0.82) + (hy - cy) * effectiveReturnForce

        // 4. Maximum displacement restraint (relaxed during initial assembly)
        if (!isAssembling) {
          const dispX = nx - hx
          const dispY = ny - hy
          const disp = Math.hypot(dispX, dispY)
          if (disp > maxDisp) {
            const ratio = maxDisp / disp
            const t = ratio + (1.0 - ratio) * Math.exp(-0.025 * (disp - maxDisp))
            nx = hx + dispX * t
            ny = hy + dispY * t
            vx *= 0.7
            vy *= 0.7
          }
        }

        currentPos[s] = nx
        currentPos[s + 1] = ny
        velX[i] = vx
        velY[i] = vy
      }

      if (isAssembling) {
        assembleFrame++
        if (assembleFrame > 55) {
          assembleFrame = -1 // Assembly complete
        }
      }

      // Upload updated positions to GPU buffers
      gl.bindBuffer(gl.ARRAY_BUFFER, prevBuffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, prevPos)

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, currentPos)
    }

    // Render loop
    const render = (now: number) => {
      if (isDisposed) return

      const dt = Math.min(now - lastTime, 100)
      lastTime = now
      accumTime += dt

      let steps = 0
      while (accumTime >= fixedDt && steps < 4) {
        stepPhysics(now)
        accumTime -= fixedDt
        steps++
      }
      if (steps === 4) accumTime = 0

      // Render frame
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)

      if (particleCount > 0) {
        gl.useProgram(program)

        const blend = accumTime / fixedDt
        const elapsed = now / 1000

        // Smooth cubic ease-out reveal opacity over first 0.85s
        const elapsedSinceStart = (now - startTime) / 1000
        const revealT = Math.min(1.0, elapsedSinceStart / 0.85)
        const easedReveal = 1.0 - Math.pow(1.0 - revealT, 3)

        gl.uniform2f(uResLoc, canvas.width, canvas.height)
        gl.uniform1f(uSizeLoc, pointSize * dpr)
        gl.uniform1f(uTimeLoc, elapsed)
        gl.uniform1f(uBreatheLoc, 0.65 * dpr)
        gl.uniform1f(uTwinkleLoc, 0.22)
        gl.uniform1f(uBlendLoc, Math.min(1.0, blend))
        gl.uniform1f(uRevealLoc, easedReveal)

        gl.bindBuffer(gl.ARRAY_BUFFER, prevBuffer)
        gl.enableVertexAttribArray(aPrevLoc)
        gl.vertexAttribPointer(aPrevLoc, 2, gl.FLOAT, false, 0, 0)

        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
        gl.enableVertexAttribArray(aPosLoc)
        gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0)

        gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuffer)
        gl.enableVertexAttribArray(aAlphaLoc)
        gl.vertexAttribPointer(aAlphaLoc, 1, gl.FLOAT, false, 0, 0)

        gl.bindBuffer(gl.ARRAY_BUFFER, phaseBuffer)
        gl.enableVertexAttribArray(aPhaseLoc)
        gl.vertexAttribPointer(aPhaseLoc, 1, gl.FLOAT, false, 0, 0)

        gl.drawArrays(gl.POINTS, 0, particleCount)
      }

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)

    return () => {
      isDisposed = true
      cancelAnimationFrame(animId)
      clearTimeout(timeoutId)
      resizeObserver.disconnect()
      window.removeEventListener("loader-exit", onLoaderExit)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      window.removeEventListener("pointerdown", onPointerDown)

      gl.deleteBuffer(posBuffer)
      gl.deleteBuffer(prevBuffer)
      gl.deleteBuffer(alphaBuffer)
      gl.deleteBuffer(phaseBuffer)
      gl.deleteProgram(program)
    }
  }, [src, pointSize, radius, force, maxDisplacement, returnForce, color])

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full touch-pan-y overflow-hidden select-none ${className}`}
      style={{ zIndex: 10 }}
    >
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 block w-full h-full pointer-events-auto cursor-crosshair"
        aria-hidden="true"
      />
    </div>
  )
}
