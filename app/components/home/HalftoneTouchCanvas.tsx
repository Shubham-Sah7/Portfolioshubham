"use client"

import React, { useEffect, useRef } from "react"

interface Particle {
  bx: number // base x (fraction of width 0..1)
  by: number // base y (fraction of height 0..1)
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  phase: number
  speed: number
}

export default function HalftoneTouchCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let animationFrameId: number
    let width = 0
    let height = 0
    let dpr = 1

    // Initialize particles around the two reaching hands and the Creation touchpoint
    const PARTICLE_COUNT = 55
    const particles: Particle[] = []

    const initParticles = () => {
      particles.length = 0
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Cluster primarily between x: 0.32 and 0.68, y: 0.35 and 0.52 (around fingertips)
        const isLeftTouch = i % 3 === 0
        const isRightTouch = i % 3 === 1
        const isCenterSpark = i % 3 === 2

        let bx = 0.5
        let by = 0.43

        if (isLeftTouch) {
          bx = 0.35 + (Math.random() - 0.5) * 0.12
          by = 0.42 + (Math.random() - 0.5) * 0.10
        } else if (isRightTouch) {
          bx = 0.65 + (Math.random() - 0.5) * 0.12
          by = 0.43 + (Math.random() - 0.5) * 0.10
        } else if (isCenterSpark) {
          bx = 0.45 + (Math.random() - 0.5) * 0.16
          by = 0.43 + (Math.random() - 0.5) * 0.08
        }

        particles.push({
          bx,
          by,
          x: bx * width,
          y: by * height,
          vx: 0,
          vy: 0,
          radius: 0.8 + Math.random() * 1.4, // 0.8px to 2.2px fine halftone dots
          alpha: 0.2 + Math.random() * 0.45,  // subtle stipple ink
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 0.7,
        })
      }
    }

    const resize = () => {
      if (!canvas) return
      dpr = window.devicePixelRatio || 1
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.scale(dpr, dpr)
      initParticles()
    }

    resize()
    window.addEventListener("resize", resize)

    // Mouse tracking for subtle interactive displacement (inspired by omhindlekar.com)
    let mouseX = -1000
    let mouseY = -1000
    let isHovered = false

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
      isHovered = true
    }

    const handleMouseLeave = () => {
      mouseX = -1000
      mouseY = -1000
      isHovered = false
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseleave", handleMouseLeave)

    // Animation Loop
    let time = 0
    const render = () => {
      time += 0.016
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Organic breathing motion (sine waves)
        const breatheX = Math.sin(time * 0.7 * p.speed + p.phase) * 6
        const breatheY = Math.cos(time * 0.55 * p.speed + p.phase * 1.5) * 5

        const targetX = p.bx * width + breatheX
        const targetY = p.by * height + breatheY

        // Mouse displacement physics
        if (isHovered) {
          const dx = p.x - mouseX
          const dy = p.y - mouseY
          const dist = Math.hypot(dx, dy)
          const maxDist = 110 // interaction radius

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 18
            p.vx += (dx / dist) * force * 0.18
            p.vy += (dy / dist) * force * 0.18
          }
        }

        // Return spring physics
        p.vx += (targetX - p.x) * 0.04
        p.vy += (targetY - p.y) * 0.04
        p.vx *= 0.88 // friction / dampening
        p.vy *= 0.88

        p.x += p.vx
        p.y += p.vy

        // Subtle twinkling opacity
        const twinkle = 0.5 + 0.5 * Math.sin(time * 1.3 + p.phase * 2)
        const currentAlpha = p.alpha * (0.7 + 0.3 * twinkle)

        // Draw crisp monochrome halftone dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(28, 27, 23, ${currentAlpha})` // Deep vintage print ink
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 select-none"
      aria-hidden="true"
    />
  )
}
