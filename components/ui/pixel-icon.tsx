import type { CSSProperties } from "react"

type IconName =
  | "arrow-right"
  | "book"
  | "chart-line"
  | "home"
  | "moon"
  | "save"
  | "sun"

export function PixelIcon({ name }: { name: IconName }) {
  return (
    <span
      aria-hidden="true"
      className="pixel-icon"
      style={
        { "--pixel-icon-url": `url(/pixel-icons/${name}.svg)` } as CSSProperties
      }
    />
  )
}
