import { frozenIds, getPack, periods } from '@/data/catalog'
import { chroma, contrastRatio, ensureContrast } from '@/lib/color'
import { HOUSE_ACCENT, THEME_GROUND, type ThemeName } from '@/theme/themes'

/**
 * Era visuals are *derived*, never authored. Every colour on the timeline comes
 * from a frozen pack's `tokens.palette`; nothing here invents a period's look.
 * The specimen hook is a labelled distillation of that pack, not an artifact.
 */
export interface EraVisual {
  periodId: string
  slug: string
  plate: string
  sourcePackId: string | null
  palette: string[]
  accent: Record<ThemeName, string>
}

export function paletteOf(packId: string | null | undefined): string[] {
  if (!packId) return []
  const tokens = getPack(packId)?.tokens as { palette?: unknown } | undefined
  const palette = tokens?.palette
  if (!Array.isArray(palette)) return []
  return palette.filter((entry): entry is string => typeof entry === 'string')
}

/** Minimum contrast a palette entry must reach against *both* grounds before it
 *  is eligible as an era accent. Below this, tinting toward legibility would
 *  destroy the source hue, so we prefer a different entry from the same pack. */
const ELIGIBLE_FLOOR = 2

function worstContrast(color: string): number {
  return Math.min(
    contrastRatio(color, THEME_GROUND.gallery),
    contrastRatio(color, THEME_GROUND.paper),
  )
}

function pickSignatureColor(palette: string[]): string | null {
  const ranked = palette
    .map((color) => ({ color, chroma: chroma(color), floor: worstContrast(color) }))
    .filter((entry) => entry.chroma > 0.05 && entry.floor >= ELIGIBLE_FLOOR)
    .sort((a, b) => b.chroma - a.chroma || b.floor - a.floor)
  return ranked[0]?.color ?? null
}

/** The pack that speaks for a period: first frozen `full` pack mapped to it. */
function signaturePackId(periodId: string): string | null {
  return (
    frozenIds.packs.full.find((id) => frozenIds.packPrimaryPeriod[id] === periodId) ?? null
  )
}

const eraByPeriod = new Map<string, EraVisual>(
  periods.map((period, index) => {
    const sourcePackId = signaturePackId(period.id)
    const palette = paletteOf(sourcePackId)
    const signature = pickSignatureColor(palette)
    return [
      period.id,
      {
        periodId: period.id,
        slug: period.slug,
        plate: String(index + 1).padStart(2, '0'),
        sourcePackId,
        palette,
        accent: {
          gallery: signature
            ? ensureContrast(signature, THEME_GROUND.gallery, 4.5)
            : HOUSE_ACCENT.gallery,
          paper: signature
            ? ensureContrast(signature, THEME_GROUND.paper, 4.5)
            : HOUSE_ACCENT.paper,
        },
      },
    ]
  }),
)

export const eras: EraVisual[] = periods.map((p) => eraByPeriod.get(p.id) as EraVisual)

export function getEra(periodId: string): EraVisual | undefined {
  return eraByPeriod.get(periodId)
}

export function eraAccent(periodId: string, theme: ThemeName): string {
  return getEra(periodId)?.accent[theme] ?? HOUSE_ACCENT[theme]
}

/** Inline custom properties so a card can carry both theme accents and let the
 *  cascade choose; see .plate rules in src/styles/human.css. */
export function eraAccentVars(periodId: string): Record<string, string> {
  const era = getEra(periodId)
  if (!era) return {}
  return {
    '--era-gallery': era.accent.gallery,
    '--era-paper': era.accent.paper,
    '--era-accent': era.accent.gallery,
  }
}

/** Timeline extent. Open-ended periods run to the current year. */
export const SPINE_START = Math.min(...periods.map((p) => p.yearStart))
export const SPINE_END = Math.max(
  ...periods.map((p) => p.yearEnd ?? new Date().getFullYear()),
)

export function spinePosition(year: number): number {
  return ((year - SPINE_START) / (SPINE_END - SPINE_START)) * 100
}

export function periodExtent(periodId: string): { left: number; width: number } | null {
  const period = periods.find((p) => p.id === periodId)
  if (!period) return null
  const end = period.yearEnd ?? SPINE_END
  const left = spinePosition(period.yearStart)
  return { left, width: Math.max(spinePosition(end) - left, 1.5) }
}
