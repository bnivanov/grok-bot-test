import type { CSSProperties } from 'react'
import { EvidenceBadge } from '@/components/atoms'

/**
 * A small framed plate hinting at a period's visual language. It is drawn
 * entirely from the period's signature pack `tokens.palette` — passed in as
 * --p0..--pN — and is decorative (aria-hidden) with a labelled caption beside
 * it. It is a distillation, never presented as an artifact.
 */
export function EraSpecimen({
  slug,
  palette,
  sourcePackId,
}: {
  slug: string
  palette: string[]
  sourcePackId: string | null
}) {
  if (palette.length === 0 || !sourcePackId) return null

  const vars = Object.fromEntries(
    palette.map((color, index) => [`--p${index}`, color]),
  ) as CSSProperties

  return (
    <figure className="specimen-figure">
      <div className="specimen-frame">
        <div className="specimen" data-era={slug} style={vars} aria-hidden="true">
          <span className="specimen-a" />
          <span className="specimen-b" />
          <span className="specimen-c" />
          <span className="specimen-d" />
        </div>
      </div>
      <figcaption className="specimen-caption">
        <EvidenceBadge type="distillation" />
        <span className="mono">{sourcePackId}</span>
      </figcaption>
    </figure>
  )
}
