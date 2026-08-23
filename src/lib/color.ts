export interface Rgb {
  r: number
  g: number
  b: number
}

export function parseHex(hex: string): Rgb | null {
  const raw = hex.trim().replace('#', '')
  const six =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw.length === 8
        ? raw.slice(0, 6)
        : raw
  if (six.length !== 6 || !/^[0-9a-f]{6}$/i.test(six)) return null
  return {
    r: parseInt(six.slice(0, 2), 16),
    g: parseInt(six.slice(2, 4), 16),
    b: parseInt(six.slice(4, 6), 16),
  }
}

function channelLuminance(value: number): number {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(rgb: Rgb): number {
  return (
    0.2126 * channelLuminance(rgb.r) +
    0.7152 * channelLuminance(rgb.g) +
    0.0722 * channelLuminance(rgb.b)
  )
}

export function contrastRatio(a: string, b: string): number {
  const ca = parseHex(a)
  const cb = parseHex(b)
  if (!ca || !cb) return 0
  const la = relativeLuminance(ca)
  const lb = relativeLuminance(cb)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

/** Chroma as max-min channel spread, 0..1. Used to prefer a pack's most
 *  characteristic hue over its neutrals when deriving an era accent. */
export function chroma(hex: string): number {
  const rgb = parseHex(hex)
  if (!rgb) return 0
  const max = Math.max(rgb.r, rgb.g, rgb.b)
  const min = Math.min(rgb.r, rgb.g, rgb.b)
  return (max - min) / 255
}

function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return {
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  }
}

function toHex(rgb: Rgb): string {
  const part = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0')
  return `#${part(rgb.r)}${part(rgb.g)}${part(rgb.b)}`
}

const WHITE: Rgb = { r: 255, g: 255, b: 255 }
const BLACK: Rgb = { r: 0, g: 0, b: 0 }

/**
 * Nudge a colour toward white or black until it clears `target` contrast
 * against `ground`. Pack palettes are historical, not accessible by design —
 * this keeps derived accents legible without discarding the source hue.
 */
export function ensureContrast(color: string, ground: string, target = 4.5): string {
  const rgb = parseHex(color)
  const groundRgb = parseHex(ground)
  if (!rgb || !groundRgb) return color
  const towardLight = relativeLuminance(groundRgb) < 0.5
  const end = towardLight ? WHITE : BLACK
  let best = toHex(rgb)
  for (let step = 0; step <= 20; step += 1) {
    const candidate = toHex(mix(rgb, end, step / 20))
    best = candidate
    if (contrastRatio(candidate, ground) >= target) return candidate
  }
  return best
}
