#!/usr/bin/env node
/**
 * Contrast gate for the two themes.
 *
 * Theme colours are hand-edited in src/styles/tokens.css, so they are the thing
 * that can silently regress. Era accents derived from pack palettes are not
 * checked here: they are produced by ensureContrast() at runtime and are
 * guaranteed by construction.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const tokensCss = readFileSync(join(root, 'src', 'styles', 'tokens.css'), 'utf8')
const themesTs = readFileSync(join(root, 'src', 'theme', 'themes.ts'), 'utf8')

const THEMES = ['gallery', 'paper']

/** Text pairs must clear AA; the last three are non-text and use the 3:1 bar. */
const PAIRS = [
  { fg: '--ink', bg: '--ground', min: 7, note: 'body text' },
  { fg: '--ink-2', bg: '--ground', min: 4.5, note: 'secondary text' },
  { fg: '--ink-3', bg: '--ground', min: 4.5, note: 'captions and labels' },
  { fg: '--accent', bg: '--ground', min: 4.5, note: 'accent text' },
  { fg: '--warn', bg: '--ground', min: 4.5, note: 'stub marking' },
  { fg: '--ink', bg: '--surface', min: 7, note: 'body text on cards' },
  { fg: '--ink-2', bg: '--surface', min: 4.5, note: 'secondary text on cards' },
  { fg: '--ink-3', bg: '--surface', min: 4.5, note: 'captions on cards' },
  { fg: '--accent', bg: '--surface', min: 4.5, note: 'accent text on cards' },
  { fg: '--evidence-remake', bg: '--ground', min: 4.5, note: 'remake label' },
  { fg: '--evidence-distillation', bg: '--ground', min: 4.5, note: 'distillation label' },
  { fg: '--evidence-wayback', bg: '--ground', min: 4.5, note: 'wayback label' },
  { fg: '--accent-ink', bg: '--accent', min: 4.5, note: 'text on accent fill' },
  { fg: '--focus', bg: '--ground', min: 3, note: 'focus ring' },
  { fg: '--focus', bg: '--surface', min: 3, note: 'focus ring on cards' },
  { fg: '--rule-strong', bg: '--ground', min: 1.4, note: 'hairline' },
]

function readThemeBlock(theme) {
  const match = tokensCss.match(
    new RegExp(`\\[data-theme='${theme}'\\]\\s*\\{([\\s\\S]*?)\\n\\}`),
  )
  if (!match) throw new Error(`no [data-theme='${theme}'] block in tokens.css`)
  const vars = {}
  for (const line of match[1].split('\n')) {
    const declaration = line.match(/^\s*(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;/)
    if (declaration) vars[declaration[1]] = declaration[2]
  }
  return vars
}

function channel(value) {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function luminance(hex) {
  const raw = hex.replace('#', '')
  const six =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw.slice(0, 6)
  const r = parseInt(six.slice(0, 2), 16)
  const g = parseInt(six.slice(2, 4), 16)
  const b = parseInt(six.slice(4, 6), 16)
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function ratio(a, b) {
  const la = luminance(a)
  const lb = luminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

const errors = []
let checks = 0

for (const theme of THEMES) {
  const vars = readThemeBlock(theme)

  const declared = themesTs.match(new RegExp(`${theme}:\\s*'(#[0-9a-fA-F]{6})'`))
  if (!declared) {
    errors.push(`themes.ts: no THEME_GROUND entry for ${theme}`)
  } else if (declared[1].toLowerCase() !== vars['--ground']?.toLowerCase()) {
    errors.push(
      `themes.ts THEME_GROUND.${theme} is ${declared[1]} but tokens.css --ground is ${vars['--ground']}`,
    )
  }

  for (const pair of PAIRS) {
    const fg = vars[pair.fg]
    const bg = vars[pair.bg]
    if (!fg || !bg) {
      errors.push(`${theme}: missing ${!fg ? pair.fg : pair.bg}`)
      continue
    }
    checks += 1
    const value = ratio(fg, bg)
    if (value < pair.min) {
      errors.push(
        `${theme}: ${pair.fg} on ${pair.bg} is ${value.toFixed(2)}:1, needs ${pair.min}:1 (${pair.note})`,
      )
    }
  }
}

if (errors.length) {
  console.error(`Contrast check failed (${errors.length}):\n- ${errors.join('\n- ')}`)
  process.exit(1)
}

console.log(`Contrast OK: ${checks} pairs across ${THEMES.length} themes.`)
