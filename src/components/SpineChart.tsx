import { periods } from '@/data/catalog'
import {
  SPINE_END,
  SPINE_START,
  eraAccentVars,
  periodExtent,
  spinePosition,
} from '@/data/eras'

function decadeTicks(): number[] {
  const ticks: number[] = []
  const first = Math.ceil(SPINE_START / 5) * 5
  for (let year = first; year <= SPINE_END; year += 5) ticks.push(year)
  return ticks
}

/**
 * The spine as a strip chart. Bars are positioned on a shared year axis, so
 * overlapping periods visibly overlap — Flash runs under Standards, Responsive
 * under Flat. A stacked list of cards cannot show that.
 */
export function SpineChart({ hrefPrefix = '#plate-' }: { hrefPrefix?: string }) {
  const ticks = decadeTicks()

  return (
    <div className="spine">
      <div className="spine-axis" aria-hidden="true">
        {ticks.map((year) => (
          <span
            key={year}
            className="spine-tick"
            data-decade={year % 10 === 0}
            style={{ left: `${spinePosition(year)}%` }}
          >
            {year}
          </span>
        ))}
      </div>
      <ol className="spine-rows">
        {periods.map((period, index) => {
          const extent = periodExtent(period.id)
          const open = period.yearEnd === null
          return (
            <li key={period.id} className="spine-row" style={eraAccentVars(period.id)}>
              <a className="spine-link" href={`${hrefPrefix}${period.slug}`}>
                <span className="spine-plate mono">{String(index + 1).padStart(2, '0')}</span>
                <span className="spine-label">{period.label}</span>
                <span className="spine-track">
                  <span
                    className={open ? 'spine-bar spine-bar--open' : 'spine-bar'}
                    style={{ left: `${extent?.left ?? 0}%`, width: `${extent?.width ?? 0}%` }}
                  >
                    <span className="spine-years mono">{period.years}</span>
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ol>
      <p className="spine-footnote label">
        Axis {SPINE_START}–{SPINE_END} · bar length is the period&rsquo;s span · open-ended
        periods fade at the right edge
      </p>
    </div>
  )
}
