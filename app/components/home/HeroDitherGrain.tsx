"use client"

import React, { useEffect, useRef } from "react"

export interface HeroDitherGrainProps {
  className?: string
  desktopImage?: string
  mobileImage?: string
  pixelSize?: number
  mistSpeed?: number
  grainIntensity?: number
}

// 8x8 Bayer matrix values normalized to [0, 1] matching RDF_BAYER in ridgeline-dither-footer
const VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = (a_pos + 1.0) * 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 v_uv;

uniform sampler2D u_image;
uniform vec2 u_res;
uniform vec2 u_img_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_hover;
uniform float u_reveal;
uniform float u_pixel_size;

// Smooth hash function matching ridgeline footer
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123);
}

// 2D Value noise for drifting mist
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// 8x8 Bayer threshold matrix lookup (exact normalized Bayer values)
float getBayer8(vec2 coord) {
  int x = int(mod(coord.x, 8.0));
  int y = int(mod(coord.y, 8.0));
  
  float b = 0.0;
  if (y == 0) {
    if (x == 0) b = 0.0; else if (x == 1) b = 32.0; else if (x == 2) b = 8.0; else if (x == 3) b = 40.0;
    else if (x == 4) b = 2.0; else if (x == 5) b = 34.0; else if (x == 6) b = 10.0; else b = 42.0;
  } else if (y == 1) {
    if (x == 0) b = 48.0; else if (x == 1) b = 16.0; else if (x == 2) b = 56.0; else if (x == 3) b = 24.0;
    else if (x == 4) b = 50.0; else if (x == 5) b = 18.0; else if (x == 6) b = 58.0; else b = 26.0;
  } else if (y == 2) {
    if (x == 0) b = 12.0; else if (x == 1) b = 44.0; else if (x == 2) b = 4.0; else if (x == 3) b = 36.0;
    else if (x == 4) b = 14.0; else if (x == 5) b = 46.0; else if (x == 6) b = 6.0; else b = 38.0;
  } else if (y == 3) {
    if (x == 0) b = 60.0; else if (x == 1) b = 28.0; else if (x == 2) b = 52.0; else if (x == 3) b = 20.0;
    else if (x == 4) b = 62.0; else if (x == 5) b = 30.0; else if (x == 6) b = 54.0; else b = 22.0;
  } else if (y == 4) {
    if (x == 0) b = 3.0; else if (x == 1) b = 35.0; else if (x == 2) b = 11.0; else if (x == 3) b = 43.0;
    else if (x == 4) b = 1.0; else if (x == 5) b = 33.0; else if (x == 6) b = 9.0; else b = 41.0;
  } else if (y == 5) {
    if (x == 0) b = 51.0; else if (x == 1) b = 19.0; else if (x == 2) b = 59.0; else if (x == 3) b = 27.0;
    else if (x == 4) b = 49.0; else if (x == 5) b = 17.0; else if (x == 6) b = 57.0; else b = 25.0;
  } else if (y == 6) {
    if (x == 0) b = 15.0; else if (x == 1) b = 47.0; else if (x == 2) b = 7.0; else if (x == 3) b = 39.0;
    else if (x == 4) b = 13.0; else if (x == 5) b = 45.0; else if (x == 6) b = 5.0; else b = 37.0;
  } else {
    if (x == 0) b = 63.0; else if (x == 1) b = 31.0; else if (x == 2) b = 55.0; else if (x == 3) b = 23.0;
    else if (x == 4) b = 61.0; else if (x == 5) b = 29.0; else if (x == 6) b = 53.0; else b = 21.0;
  }
  return (b + 0.5) / 64.0;
}

void main() {
  // Quantize coordinates to dither pixel blocks (matching footer pixel grain)
  vec2 pixelCoord = floor(gl_FragCoord.xy / u_pixel_size);

  // Object-cover object-top projection matching Next.js Image styling
  float scale = max(u_res.x / u_img_res.x, u_res.y / u_img_res.y);
  vec2 renderedSize = u_img_res * scale;
  float topDownY = u_res.y - gl_FragCoord.y;
  vec2 imgUV = vec2(
    (gl_FragCoord.x - (u_res.x - renderedSize.x) * 0.5) / renderedSize.x,
    topDownY / renderedSize.y
  );

  // Paper background color: #FEFBF4
  vec3 paperCol = vec3(0.996, 0.984, 0.957);
  // Deep ink tone: #18181B
  vec3 inkCol = vec3(0.094, 0.094, 0.106);

  // If outside image bounds or in the pure background sky
  if (imgUV.x < 0.0 || imgUV.x > 1.0 || imgUV.y < 0.0 || imgUV.y > 1.0) {
    gl_FragColor = vec4(paperCol, 1.0);
    return;
  }

  vec4 src = texture2D(u_image, imgUV);
  float luma = dot(src.rgb, vec3(0.299, 0.587, 0.114));

  // If background is warm ivory (sky #FEFBF4 has luma ~0.9847)
  if (luma >= 0.980) {
    gl_FragColor = vec4(paperCol, 1.0);
    return;
  }

  // Ink density: 0.0 = paper (#FEFBF4), 1.0 = deep black ink (#18181B)
  float inkDensity = clamp((0.980 - luma) / 0.980, 0.0, 1.0);
  // Cleanly eliminate scanner/raster noise floor without hard boundaries
  inkDensity = smoothstep(0.015, 0.09, inkDensity) * inkDensity * 1.1;
  inkDensity = clamp(inkDensity, 0.0, 1.0);

  if (inkDensity <= 0.001) {
    gl_FragColor = vec4(paperCol, 1.0);
    return;
  }

  // LIVING MOTION GRAIN (Hands, Pillars & Clouds):
  // 1. Slow organic mist drift (inspired by footer mountain mist)
  float driftX = u_time * 0.035;
  float driftY = u_time * 0.02;
  float driftNoise = (noise(pixelCoord * 0.045 + vec2(driftX, driftY)) - 0.5) * 0.08;

  // 2. High-frequency film grain / stipple vibration
  float fineGrain = (hash(pixelCoord + vec2(sin(u_time * 3.5), cos(u_time * 2.8))) - 0.5) * 0.05;

  // 3. Interactive cursor lantern:
  // When cursor is near hands/pillars, lantern illuminates fine muscle contours and lines
  float mouseDist = distance(gl_FragCoord.xy, vec2(u_mouse.x, u_res.y - u_mouse.y));
  float lantern = exp(-mouseDist * mouseDist / 28000.0) * u_hover;
  float lanternLight = lantern * 0.12;

  // Modulate ink density with motion grain, mist, and lantern
  float dynamicInk = inkDensity + driftNoise + fineGrain - lanternLight;
  dynamicInk = clamp(dynamicInk, 0.0, 1.0);

  // Entrance reveal: print sweeps smoothly from paper into tone
  dynamicInk *= clamp(u_reveal, 0.0, 1.0);

  // 4. 8x8 Bayer Matrix Dither: 7 ordered print tones
  float bayer = getBayer8(pixelCoord);
  float toneVal = dynamicInk * 6.0 + bayer;
  int toneIdx = int(clamp(floor(toneVal), 0.0, 6.0));

  // 7 authentic print-palette tones (exact match to ridgeline footer):
  // 0: #FEFBF4 (paper)
  // 1: #E7E4E0
  // 2: #CBC7C1
  // 3: #9E9992
  // 4: #6E6963
  // 5: #413E39
  // 6: #18181B (deepest ink)
  vec3 outColor;
  if (toneIdx == 0) {
    outColor = vec3(0.996, 0.984, 0.957); // #FEFBF4
  } else if (toneIdx == 1) {
    outColor = vec3(0.906, 0.894, 0.878); // #E7E4E0
  } else if (toneIdx == 2) {
    outColor = vec3(0.796, 0.780, 0.757); // #CBC7C1
  } else if (toneIdx == 3) {
    outColor = vec3(0.620, 0.600, 0.573); // #9E9992
  } else if (toneIdx == 4) {
    outColor = vec3(0.431, 0.412, 0.388); // #6E6963
  } else if (toneIdx == 5) {
    outColor = vec3(0.255, 0.243, 0.224); // #413E39
  } else {
    outColor = vec3(0.094, 0.094, 0.106); // #18181B
  }

  gl_FragColor = vec4(outColor, 1.0);
}
`

export default function HeroDitherGrain({
  className = "",
  desktopImage = "/images/HomeImages/hero-pillars-hands-halftone-bg.jpg",
  mobileImage = "/images/HomeImages/hero-pillars-hands-halftone-mobile-bg.jpg",
  pixelSize = 1.5,
}: {
  className?: string
  desktopImage?: string
  mobileImage?: string
  pixelSize?: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    })

    if (!gl) {
      console.warn("WebGL not supported for hero dither grain; static fallback will render.")
      return
    }

    // Compile shaders
    const createShader = (type: number, src: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, src)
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

    // Setup full-screen quad
    const posBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const aPosLoc = gl.getAttribLocation(program, "a_pos")
    gl.enableVertexAttribArray(aPosLoc)
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0)

    // Uniform locations
    const uResLoc = gl.getUniformLocation(program, "u_res")
    const uImgResLoc = gl.getUniformLocation(program, "u_img_res")
    const uTimeLoc = gl.getUniformLocation(program, "u_time")
    const uMouseLoc = gl.getUniformLocation(program, "u_mouse")
    const uHoverLoc = gl.getUniformLocation(program, "u_hover")
    const uRevealLoc = gl.getUniformLocation(program, "u_reveal")
    const uPixelSizeLoc = gl.getUniformLocation(program, "u_pixel_size")
    const uImageLoc = gl.getUniformLocation(program, "u_image")

    gl.uniform1i(uImageLoc, 0)
    gl.uniform1f(uPixelSizeLoc, pixelSize)

    // Texture setup
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    // Default 1x1 placeholder texture (ivory)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([254, 251, 244, 255])
    )

    let imgWidth = 2048
    let imgHeight = 1280
    let isTextureLoaded = false

    const loadTexture = (src: string) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        imgWidth = img.naturalWidth || 2048
        imgHeight = img.naturalHeight || 1280
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
        isTextureLoaded = true
        if (uImgResLoc) gl.uniform2f(uImgResLoc, imgWidth, imgHeight)
      }
      img.src = src
    }

    const isMobile = window.innerWidth < 768
    loadTexture(isMobile ? mobileImage : desktopImage)

    // Sizing
    let width = 0
    let height = 0
    const resize = () => {
      if (!container || !canvas) return
      const rect = container.getBoundingClientRect()
      width = Math.round(rect.width)
      height = Math.round(rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.useProgram(program)
      if (uResLoc) gl.uniform2f(uResLoc, canvas.width, canvas.height)
      if (uPixelSizeLoc) gl.uniform1f(uPixelSizeLoc, pixelSize * dpr)
    }

    resize()
    window.addEventListener("resize", resize)

    // Interactive mouse tracking
    let targetMouseX = -1000
    let targetMouseY = -1000
    let currentMouseX = -1000
    let currentMouseY = -1000
    let targetHover = 0.0
    let currentHover = 0.0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      targetMouseX = (e.clientX - rect.left) * dpr
      targetMouseY = (e.clientY - rect.top) * dpr
      targetHover = 1.0
    }

    const handleMouseLeave = () => {
      targetHover = 0.0
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseleave", handleMouseLeave)

    // Animation Loop
    let animId: number
    const startTime = performance.now()
    let isVisible = true

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    })
    observer.observe(container)

    const render = (now: number) => {
      if (!isVisible) {
        animId = requestAnimationFrame(render)
        return
      }

      const elapsed = (now - startTime) / 1000
      gl.useProgram(program)

      // Smooth mouse spring interpolation
      currentMouseX += (targetMouseX - currentMouseX) * 0.1
      currentMouseY += (targetMouseY - currentMouseY) * 0.1
      currentHover += (targetHover - currentHover) * 0.08

      // Reveal progress sweeps over first 1.5 seconds
      const reveal = Math.min(1.0, elapsed / 1.5)

      if (uTimeLoc) gl.uniform1f(uTimeLoc, elapsed)
      if (uMouseLoc) gl.uniform2f(uMouseLoc, currentMouseX, currentMouseY)
      if (uHoverLoc) gl.uniform1f(uHoverLoc, currentHover)
      if (uRevealLoc) gl.uniform1f(uRevealLoc, reveal)

      gl.drawArrays(gl.TRIANGLES, 0, 6)

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      observer.disconnect()
      cancelAnimationFrame(animId)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteTexture(texture)
      gl.deleteBuffer(posBuffer)
    }
  }, [desktopImage, mobileImage, pixelSize])

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      style={{ zIndex: 1 }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-hidden="true"
      />
    </div>
  )
}
