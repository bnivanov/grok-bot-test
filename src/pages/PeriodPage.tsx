import { Link, useParams } from 'react-router-dom'
import { getPeriod, packsForPeriod } from '@/data/catalog'

export function PeriodPage() {
  const { periodId = '' } = useParams()
  const period = getPeriod(periodId)

  if (!period) {
    return (
      <main className="page">
        <h1>Unknown period</h1>
        <p>
          <code>{periodId}</code> is not on the frozen v1 spine.{' '}
          <Link to="/human">Back to timeline</Link>
        </p>
      </main>
    )
  }

  const linked = packsForPeriod(period.id)

  return (
    <main className="page">
      <p className="eyebrow">
        <Link to="/human">Human / timeline</Link>
      </p>
      <header className="page-head">
        <p className="years">{period.years}</p>
        <h1>{period.label}</h1>
        <p className="mono">{period.id}</p>
      </header>
      <p className="lede">{period.synopsis}</p>
      <section>
        <h2>Exhibits</h2>
        <p>
          Empty in this slice. When they land, each is labeled{' '}
          <span className="badge">remake</span> <span className="badge">distillation</span>{' '}
          <span className="badge">wayback</span>.
        </p>
      </section>
      <section>
        <h2>Language packs</h2>
        {linked.length === 0 ? (
          <p>No packs mapped to this period.</p>
        ) : (
          <ul className="pack-list">
            {linked.map((pack) => (
              <li key={pack.id}>
                <Link to={`/agent/${pack.id}`}>
                  {pack.id} <span className="badge">{pack.status}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
