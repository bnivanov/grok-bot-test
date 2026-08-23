import { periods } from '@/data/catalog'
import { SPINE_END, SPINE_START, eraAccent, periodExtent } from '@/data/eras'
import { useTheme } from '@/theme/ThemeProvider'

/**
 * No-WebGL path. Rather than a placeholder mark, it draws the same spine the
 * 3D scene draws — flat, in SVG — so the landing still says what the atlas is.
 */
export function CanvasFallback() {
  const { theme } = useTheme()
  const rowHeight = 100 / periods.length

  return (
    <div className="canvas-slot canvas-slot--flat" aria-hidden="true">
      <svg
        className="canvas-flat-spine"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        focusable="false"
      >
        {periods.map((period, index) => {
          const extent = periodExtent(period.id)
          if (!extent) return null
          return (
            <rect
              key={period.id}
              x={extent.left}
              y={index * rowHeight + rowHeight * 0.28}
              width={extent.width}
              height={rowHeight * 0.34}
              fill={eraAccent(period.id, theme)}
              opacity={0.7}
            />
          )
        })}
      </svg>
      <p className="canvas-flat-note label">
        {SPINE_START}–{SPINE_END} · ten periods · flat fallback (no WebGL)
      </p>
    </div>
  )
}
