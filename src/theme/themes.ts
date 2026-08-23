export type ThemeName = 'gallery' | 'paper'

/** Ground colours mirrored from src/styles/tokens.css.
 *  scripts/check-contrast.mjs asserts these stay in sync. */
export const THEME_GROUND: Record<ThemeName, string> = {
  gallery: '#0c0b0a',
  paper: '#f4efe6',
}

export const THEME_LABEL: Record<ThemeName, string> = {
  gallery: 'Gallery',
  paper: 'Paper',
}

export const HOUSE_ACCENT: Record<ThemeName, string> = {
  gallery: '#e0653f',
  paper: '#a83a1c',
}

export const THEMES: ThemeName[] = ['gallery', 'paper']
