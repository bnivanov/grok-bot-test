import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { THEME_GROUND, THEMES, type ThemeName } from '@/theme/themes'

const STORAGE_KEY = 'atlas.theme'

interface ThemeContextValue {
  theme: ThemeName
  ground: string
  setTheme: (theme: ThemeName) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function isTheme(value: unknown): value is ThemeName {
  return typeof value === 'string' && (THEMES as string[]).includes(value)
}

function readInitialTheme(): ThemeName {
  if (typeof document === 'undefined') return 'gallery'
  const applied = document.documentElement.dataset.theme
  if (isTheme(applied)) return applied
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isTheme(stored)) return stored
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'paper' : 'gallery'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_GROUND[theme])
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  const setTheme = useCallback((next: ThemeName) => setThemeState(next), [])
  const toggleTheme = useCallback(
    () => setThemeState((current) => (current === 'gallery' ? 'paper' : 'gallery')),
    [],
  )

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, ground: THEME_GROUND[theme], setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used inside ThemeProvider')
  return value
}
