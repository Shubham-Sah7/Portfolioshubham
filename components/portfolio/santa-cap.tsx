import * as React from "react"

// A pixel-art Santa cap drawn on a small grid so it matches Ronaldo's sprite.
// R = red, D = shaded red, W = white fur, G = fur shadow, . = empty
const CAP = [
  ".WW..........",
  "WWWW.........",
  "WGWRR........",
  "..RRRD.......",
  "...RRRRD.....",
  "...RRRRRDD...",
  "...RRRRRRRD..",
  "..RRRRRRRRRD.",
  "..WWWWWWWWWWW",
  "..GGGGGGGGGGG",
] as const

const COLORS: Record<string, string> = {
  R: "#D7263D",
  D: "#A3172A",
  W: "#FAFAFA",
  G: "#D4D4D8",
}

const COLS = CAP[0].length
const ROWS = CAP.length

export function SantaCap({
  cell,
  style,
  className,
}: {
  /** Size of one grid square in px */
  cell: number
  style?: React.CSSProperties
  className?: string
}) {
  const rects: React.ReactNode[] = []
  CAP.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const fill = COLORS[row[x]]
      if (fill) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.04} height={1.04} fill={fill} />)
    }
  })
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${COLS} ${ROWS}`}
      width={COLS * cell}
      height={ROWS * cell}
      shapeRendering="crispEdges"
      style={style}
      className={className}
    >
      {rects}
    </svg>
  )
}

/** Where the brim's centre sits inside the cap grid, used to place it on a head */
export const SANTA_CAP_BRIM = { col: 7.5, row: ROWS }
