import { useTheme } from '@/theme/ThemeProvider'
import { THEME_LABEL } from '@/theme/themes'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'gallery' ? 'paper' : 'gallery'

  return (
    <button
      type="button"
      className="btn theme-toggle"
      onClick={toggleTheme}
      title={`Switch to ${THEME_LABEL[next]}`}
    >
      <span aria-hidden="true" className="theme-toggle-mark" data-theme-mark={theme} />
      <span className="theme-toggle-text">{THEME_LABEL[theme]}</span>
      <span className="visually-hidden">
        {`Current room light: ${THEME_LABEL[theme]}. Switch to ${THEME_LABEL[next]}.`}
      </span>
    </button>
  )
}
