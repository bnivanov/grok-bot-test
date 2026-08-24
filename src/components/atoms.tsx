import type { EvidenceType, PackStatus } from '@/types/atlas'

const EVIDENCE_TITLE: Record<EvidenceType, string> = {
  remake: 'Remake — rebuilt by us, not an original artifact',
  distillation: 'Distillation — our summary of a period or pack, not a source',
  wayback: 'Wayback — an archived capture of an original',
}

export function EvidenceBadge({ type }: { type: EvidenceType }) {
  return (
    <span className={`badge badge--${type}`} title={EVIDENCE_TITLE[type]}>
      {type}
    </span>
  )
}

export function EvidenceLegend({ className = '' }: { className?: string }) {
  return (
    <ul className={`evidence-legend${className ? ` ${className}` : ''}`}>
      {(Object.keys(EVIDENCE_TITLE) as EvidenceType[]).map((type) => (
        <li key={type}>
          <EvidenceBadge type={type} />
          <span>{EVIDENCE_TITLE[type].split('—')[1]?.trim()}</span>
        </li>
      ))}
    </ul>
  )
}

export function StatusBadge({ status }: { status: PackStatus }) {
  return <span className={`badge badge--${status}`}>{status}</span>
}

/** Palette read straight from a pack's tokens. Decorative: the hex values are
 *  also listed as text so the strip is never the only path to the information. */
export function PaletteStrip({
  palette,
  label,
  size = 'md',
}: {
  palette: string[]
  label?: string
  size?: 'sm' | 'md'
}) {
  if (palette.length === 0) return null
  return (
    <div className={`palette palette--${size}`}>
      <div className="palette-chips" aria-hidden="true">
        {palette.map((color, i) => (
          <span key={`${color}-${i}`} style={{ background: color }} />
        ))}
      </div>
      {label ? <span className="palette-label">{label}</span> : null}
      <span className="visually-hidden">Palette: {palette.join(', ')}</span>
    </div>
  )
}

/** Stub marking: hatched rule plus explicit prose. Used wherever v1 is honest
 *  about not having done the research yet. */
export function StubMark({ children }: { children: React.ReactNode }) {
  return (
    <aside className="stub-mark">
      <p className="label">Stub · not yet researched</p>
      <p>{children}</p>
    </aside>
  )
}
