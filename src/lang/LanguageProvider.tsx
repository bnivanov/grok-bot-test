import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getPack, packs } from '@/data/catalog'
import { paletteOf } from '@/data/eras'
import { chroma, contrastRatio, ensureContrast } from '@/lib/color'
import { useTheme } from '@/theme/ThemeProvider'
import { HOUSE_ACCENT } from '@/theme/themes'
import type { LanguagePack } from '@/types/atlas'

const STORAGE_KEY = 'atlas.language'

export interface LanguageState {
  /** null = the atlas house language. */
  packId: string | null
  pack: LanguagePack | undefined
  /** Resolved accent for the active theme, contrast-guarded. */
  accent: string
  /** True when a pack is selected but carries no usable tokens (stubs). */
  tokenless: boolean
  setPackId: (id: string | null) => void
}

const LanguageContext = createContext<LanguageState | null>(null)

/** A pack's loudest legible colour, tinted only as far as legibility requires. */
function accentFromPalette(palette: string[], ground: string): string | null {
  const ranked = palette
    .map((color) => ({ color, chroma: chroma(color), ratio: contrastRatio(color, ground) }))
    .filter((entry) => entry.chroma > 0.05)
    .sort((a, b) => b.chroma - a.chroma || b.ratio - a.ratio)
  const chosen = ranked.find((entry) => entry.ratio >= 2) ?? ranked[0]
  return chosen ? ensureContrast(chosen.color, ground, 4.5) : null
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { theme, ground } = useTheme()
  const [packId, setPackIdState] = useState<string | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored && getPack(stored) ? stored : null
    } catch {
      return null
    }
  })

  const pack = packId ? getPack(packId) : undefined
  const palette = useMemo(() => paletteOf(packId), [packId])
  const derived = useMemo(
    () => (palette.length ? accentFromPalette(palette, ground) : null),
    [palette, ground],
  )
  const accent = derived ?? HOUSE_ACCENT[theme]
  const tokenless = Boolean(packId) && palette.length === 0

  useEffect(() => {
    const root = document.documentElement
    if (derived) {
      const onLight = contrastRatio(derived, '#ffffff') < contrastRatio(derived, '#000000')
      root.style.setProperty('--accent', derived)
      root.style.setProperty('--accent-quiet', ensureContrast(derived, ground, 6))
      root.style.setProperty('--accent-ink', onLight ? '#ffffff' : '#0c0b0a')
    } else {
      root.style.removeProperty('--accent')
      root.style.removeProperty('--accent-quiet')
      root.style.removeProperty('--accent-ink')
    }
    if (packId) root.dataset.language = packId
    else delete root.dataset.language
  }, [derived, ground, packId])

  const setPackId = useCallback((id: string | null) => {
    setPackIdState(id)
    try {
      if (id) localStorage.setItem(STORAGE_KEY, id)
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo<LanguageState>(
    () => ({ packId, pack, accent, tokenless, setPackId }),
    [packId, pack, accent, tokenless, setPackId],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageState {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider')
  return value
}

export const selectableLanguages = packs
