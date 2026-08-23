import { useEffect, useMemo, useRef, useState } from 'react'
import { PaletteStrip } from '@/components/atoms'
import { packs, periods } from '@/data/catalog'
import { paletteOf } from '@/data/eras'
import { useLanguage } from '@/lang/LanguageProvider'
import type { LanguagePack } from '@/types/atlas'

function groupPacks(): { label: string; items: LanguagePack[] }[] {
  const groups = periods.map((period) => ({
    label: `${period.years} · ${period.label}`,
    items: packs.filter((pack) => pack.primaryPeriod === period.id),
  }))
  const unmapped = packs.filter((pack) => !pack.primaryPeriod)
  if (unmapped.length) groups.push({ label: 'Wings · no spine period', items: unmapped })
  return groups.filter((group) => group.items.length > 0)
}

export function LanguageSwitcher() {
  const { packId, pack, tokenless, setPackId } = useLanguage()
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const groups = useMemo(groupPacks, [])
  const activePalette = paletteOf(packId)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    panel.current?.querySelector<HTMLElement>('button')?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const summary = packId ? packId.replace(/^lang\./, '') : 'house'

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="btn lang-trigger"
        aria-expanded={open}
        aria-controls="language-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {activePalette.length > 0 ? (
          <span className="lang-swatches" aria-hidden="true">
            {activePalette.slice(0, 4).map((color, i) => (
              <span key={`${color}-${i}`} className="lang-swatch" style={{ background: color }} />
            ))}
          </span>
        ) : null}
        <span>Language: {summary}</span>
      </button>

      {open ? (
        <button
          type="button"
          className="lang-scrim"
          aria-label="Close language packs"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div
        id="language-panel"
        ref={panel}
        className={open ? 'lang-panel is-open' : 'lang-panel'}
        role="dialog"
        aria-label="Swap language pack"
        aria-hidden={!open}
        inert={open ? undefined : true}
      >
        <div className="lang-panel-head">
          <p className="label label--accent">Zen Garden mechanic</p>
          <h2>Swap the language</h2>
          <p className="meta">
            The scaffold does not move. Routes, ids, and copy stay fixed; only the visual
            language changes. In this slice the swap drives accent colour derived from a
            pack&rsquo;s <span className="mono">tokens.palette</span>, contrast-guarded against
            the active theme.
          </p>
          <button type="button" className="btn close" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <div className="lang-panel-body">
          <button
            type="button"
            className="lang-option"
            aria-pressed={packId === null}
            onClick={() => setPackId(null)}
          >
            <span>
              <span className="lang-option-id">house</span>
              <span className="lang-option-note">Atlas default</span>
            </span>
          </button>

          {groups.map((group) => (
            <section key={group.label}>
              <p className="lang-group">{group.label}</p>
              {group.items.map((item) => {
                const palette = paletteOf(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="lang-option"
                    aria-pressed={packId === item.id}
                    onClick={() => setPackId(item.id)}
                  >
                    <span>
                      <span className="lang-option-id">{item.id}</span>
                      <span className="lang-option-note">
                        {palette.length === 0 ? 'stub · no tokens yet' : item.region}
                      </span>
                    </span>
                    <PaletteStrip palette={palette.slice(0, 4)} size="sm" />
                  </button>
                )
              })}
            </section>
          ))}
        </div>
      </div>

      {pack && tokenless ? (
        <p className="visually-hidden" role="status">
          {pack.id} is a stub with no tokens. The house accent stays in place.
        </p>
      ) : null}
    </>
  )
}
