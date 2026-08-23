import { Link } from 'react-router-dom'
import { packsForPeriod, periods, wings } from '@/data/catalog'

export function HumanTimelinePage() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Human view</p>
        <h1>Spine of ten periods</h1>
        <p className="lede">
          Frozen v1 timeline. Period pages are placeholders. Japanese keitai / i-mode is spine,
          not a wing. Chinese portals are a stub wing only.
        </p>
      </header>
      <ol className="timeline">
        {periods.map((period) => {
          const linked = packsForPeriod(period.id)
          return (
            <li key={period.id}>
              <Link className="period-card" to={`/human/${period.id}`}>
                <time>{period.years}</time>
                <h2>{period.label}</h2>
                <p>{period.synopsis}</p>
                <p className="meta">
                  {period.id} · {linked.length} pack{linked.length === 1 ? '' : 's'}
                </p>
              </Link>
            </li>
          )
        })}
      </ol>
      <section className="wing-rail">
        <h2>Wings (not spine)</h2>
        <ul>
          {wings.map((wing) => (
            <li key={wing.id}>
              <Link to={`/human/wings/${wing.slug}`}>
                {wing.label} <span className="badge">{wing.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
