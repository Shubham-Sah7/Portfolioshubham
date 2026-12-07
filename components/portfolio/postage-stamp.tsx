"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type StampVariant =
  | "chakra"
  | "compass"
  | "lotus"
  | "surya"
  | "laurel"
  | "mark"

interface BallPalette {
  leatherLight: string
  leatherMid: string
  leatherEdge: string
  patch: string
  patchShade: string
  seam: string
  rim: string
  jerseyNumber?: string
}

const BALL_PALETTES: Record<StampVariant, BallPalette> = {
  chakra: {
    leatherLight: "#ffffff",
    leatherMid: "#efeae0",
    leatherEdge: "#beb6a6",
    patch: "#1c1d20",
    patchShade: "#0b0c0e",
    seam: "#47433d",
    rim: "rgba(18, 18, 20, 0.55)",
  },
  compass: {
    leatherLight: "#f9fcf9",
    leatherMid: "#e6f0ea",
    leatherEdge: "#b3c9bc",
    patch: "#134e45",
    patchShade: "#0a332c",
    seam: "#2c685e",
    rim: "rgba(19, 78, 69, 0.55)",
  },
  lotus: {
    leatherLight: "#fff8f9",
    leatherMid: "#f4e4e7",
    leatherEdge: "#cfb3b8",
    patch: "#8e1c34",
    patchShade: "#590e1e",
    seam: "#702031",
    rim: "rgba(112, 32, 49, 0.52)",
  },
  surya: {
    leatherLight: "#fffcf4",
    leatherMid: "#f2e8d2",
    leatherEdge: "#cbb992",
    patch: "#784c0b",
    patchShade: "#4b2e04",
    seam: "#5c3d0d",
    rim: "rgba(92, 61, 13, 0.52)",
  },
  laurel: {
    leatherLight: "#f8faff",
    leatherMid: "#e3eaf7",
    leatherEdge: "#b4c3df",
    patch: "#1a4187",
    patchShade: "#0f2857",
    seam: "#294b8c",
    rim: "rgba(26, 65, 135, 0.52)",
  },
  mark: {
    leatherLight: "#ffffff",
    leatherMid: "#f0ece2",
    leatherEdge: "#bfb8a8",
    patch: "#17171a",
    patchShade: "#09090b",
    seam: "#3d3a35",
    rim: "rgba(18, 18, 20, 0.58)",
    jerseyNumber: "7",
  },
}

export function PostageStamp({
  variant,
  showCancellation = false,
  className,
  size = "section",
}: {
  variant: StampVariant
  showCancellation?: boolean
  className?: string
  size?: "section" | "hero" | "footer"
}) {
  const uid = React.useId().replace(/:/g, "")
  const palette = BALL_PALETTES[variant]

  const sizeClass =
    size === "hero"
      ? "size-[70px]"
      : size === "footer"
        ? "size-[48px]"
        : "size-[42px]"

  const clipId = `ball-clip-${uid}`
  const leatherGradId = `ball-leather-${uid}`
  const shadowGradId = `ball-shadow-${uid}`

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative block shrink-0 select-none drop-shadow-[0_4px_7px_rgba(0,0,0,0.28)]",
        sizeClass,
        className
      )}
    >
      <svg viewBox="0 0 64 64" className="size-full overflow-visible" fill="none">
        <defs>
          <clipPath id={clipId}>
            <circle cx="32" cy="32" r="27" />
          </clipPath>
          <radialGradient id={leatherGradId} cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor={palette.leatherLight} />
            <stop offset="56%" stopColor={palette.leatherMid} />
            <stop offset="100%" stopColor={palette.leatherEdge} />
          </radialGradient>
          <radialGradient id={shadowGradId} cx="30%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
          </radialGradient>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Base leather sphere */}
          <circle cx="32" cy="32" r="27.2" fill={`url(#${leatherGradId})`} />

          {/* Geodesic stitch lines radiating across the ball */}
          <g
            stroke={palette.seam}
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.65"
          >
            {/* Primary spokes from center pentagon vertices */}
            <path d="M32 22.6V12.2" />
            <path d="M40.9 29.1L50.8 25.9" />
            <path d="M37.5 39.6L43.6 48.1" />
            <path d="M26.5 39.6L20.4 48.1" />
            <path d="M23.1 29.1L13.2 25.9" />

            {/* Diagonal secondary seams joining edge panels */}
            <path d="M24.2 7.4C18.8 11.4 14.5 16.8 11.8 22.8" />
            <path d="M39.8 7.4C45.2 11.4 49.5 16.8 52.2 22.8" />
            <path d="M54.6 34.4C54.6 39.8 53.3 44.4 50.8 48.4" />
            <path d="M23.8 56.6C28.8 58.6 35.2 58.6 40.2 56.6" />
            <path d="M9.4 34.4C9.4 39.8 10.7 44.4 13.2 48.4" />
          </g>

          {/* 5 surrounding edge pentagon patches cropped cleanly by sphere */}
          <g fill={palette.patch}>
            {/* Top patch */}
            <path d="M32 12.2L39.8 7.4L36.8 2.6H27.2L24.2 7.4Z" />
            {/* Top-right patch */}
            <path d="M50.8 25.9L56.2 19.2L62.2 22.4L61.2 32.4L54.6 34.4Z" />
            {/* Bottom-right patch */}
            <path d="M43.6 48.1L50.8 46.8L55.2 54.4L46.4 61.6L40.2 56.6Z" />
            {/* Bottom-left patch */}
            <path d="M20.4 48.1L23.8 56.6L17.6 61.6L8.8 54.4L13.2 46.8Z" />
            {/* Top-left patch */}
            <path d="M13.2 25.9L9.4 34.4L2.8 32.4L1.8 22.4L7.8 19.2Z" />
          </g>

          {/* Center leather pentagon */}
          <polygon
            points="32,22.6 40.9,29.1 37.5,39.6 26.5,39.6 23.1,29.1"
            fill={palette.patch}
          />
          <polygon
            points="32,24 39.4,29.5 36.6,38.3 27.4,38.3 24.6,29.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="0.65"
            opacity="0.16"
          />

          {/* Subtle #7 mark on signature footer/hero ball */}
          {palette.jerseyNumber ? (
            <text
              x="32"
              y="35.3"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--studio-mono), monospace"
              fill={palette.leatherLight}
              opacity="0.92"
            >
              {palette.jerseyNumber}
            </text>
          ) : null}

          {/* Specular leather gloss highlight */}
          <ellipse
            cx="23.5"
            cy="18.2"
            rx="7.5"
            ry="3.6"
            transform="rotate(-28 23.5 18.2)"
            fill="#ffffff"
            opacity="0.34"
          />

          {/* Spherical ambient shading vignette */}
          <circle cx="32" cy="32" r="27" fill={`url(#${shadowGradId})`} />
        </g>

        {/* Crisp outer silhouette contour (ensures razor edge on light & dark backgrounds) */}
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke={palette.rim}
          strokeWidth="1.25"
        />
      </svg>

      {/* Motion speed lines when showCancellation (e.g. 404 hero ball) */}
      {showCancellation ? (
        <svg
          viewBox="0 0 46 28"
          className="pointer-events-none absolute -right-5 top-2 w-8 opacity-70"
          fill="none"
        >
          {[6, 13, 20].map((y, idx) => (
            <line
              key={y}
              x1={idx === 1 ? "2" : "8"}
              y1={y}
              x2="38"
              y2={y}
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ))}
        </svg>
      ) : null}
    </span>
  )
}
