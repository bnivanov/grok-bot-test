import { Link, useParams } from 'react-router-dom'
import { EvidenceLegend, PaletteStrip, StatusBadge, StubMark } from '@/components/atoms'
import { EraSpecimen } from '@/components/EraSpecimen'
import { getPeriod, packsForPeriod, periods } from '@/data/catalog'
import { eraAccentVars, getEra } from '@/data/eras'

export function PeriodPage() {
  const { periodId = '' } = useParams()
  const period = getPeriod(periodId)

  if (!period) {
    return (
      <main className="page">
        <header className="page-head">
          <p className="label label--accent crumb">
            <Link to="/human">Human / spine</Link>
          </p>
          <h1>Not on the spine</h1>
          <p className="lede">
            <span className="mono">{periodId}</span> is not one of the ten frozen v1 periods.
          </p>
        </header>
        <Link className="btn" to="/human">
          Back to the spine
        </Link>
      </main>
    )
  }

  const era = getEra(period.id)
  const linked = packsForPeriod(period.id)
  const index = periods.findIndex((p) => p.id === period.id)
  const previous = periods[index - 1]
  const next = periods[index + 1]

  return (
    <main className="page page--period" style={eraAccentVars(period.id)}>
      <header className="page-head period-head">
        <p className="label label--accent crumb">
          <Link to="/human">Human / spine</Link>
        </p>
        <div className="period-title-row">
          <span className="period-plate-number">{era?.plate}</span>
          <div>
            <p className="period-years mono">{period.years}</p>
            <h1>{period.label}</h1>
            <p className="mono meta">{period.id}</p>
          </div>
        </div>
        <p className="lede">{period.synopsis}</p>
      </header>

      <div className="period-grid">
        <div className="period-main">
          <section className="section">
            <div className="rule-head">
              <h2>Exhibits</h2>
              <p className="label">0 in v1</p>
            </div>
            <StubMark>
              This period has no exhibits yet. Writing the essay and sourcing captures is
              deliberately out of scope for the visual slice, and a plausible-sounding summary
              would be worse than an empty room. When exhibits land, every one carries an
              evidence label:
            </StubMark>
            <EvidenceLegend className="period-legend" />
          </section>

          <section className="section">
            <div className="rule-head">
              <h2>Language packs</h2>
              <p className="label">
                {linked.length} mapped to this period
              </p>
            </div>
            {linked.length === 0 ? (
              <p className="meta">No packs map to this period.</p>
            ) : (
              <ul className="period-packs">
                {linked.map((pack) => (
                  <li key={pack.id}>
                    <Link className="period-pack" to={`/agent/${pack.id}`}>
                      <span className="period-pack-head">
                        <span className="mono">{pack.id}</span>
                        <StatusBadge status={pack.status} />
                      </span>
                      <span className="meta">
                        {pack.copyTone || pack.stubNote || 'No copy tone recorded yet.'}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="period-aside">
          <div className="rule-head">
            <h2>Era hint</h2>
          </div>
          <p className="meta">
            A specimen distilled from this period&rsquo;s signature pack tokens. It is a hint
            at the visual language, not an artifact from the period.
          </p>
          <EraSpecimen
            slug={period.slug}
            palette={era?.palette ?? []}
            sourcePackId={era?.sourcePackId ?? null}
          />
          <PaletteStrip
            palette={era?.palette ?? []}
            label={era?.sourcePackId ? `palette · ${era.sourcePackId}` : undefined}
          />
        </aside>
      </div>

      <nav className="period-nav" aria-label="Adjacent periods">
        {previous ? (
          <Link className="period-nav-link" to={`/human/${previous.id}`}>
            <span className="label">Previous</span>
            <span>{previous.label}</span>
            <span className="mono meta">{previous.years}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="period-nav-link period-nav-link--next" to={`/human/${next.id}`}>
            <span className="label">Next</span>
            <span>{next.label}</span>
            <span className="mono meta">{next.years}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  )
}
