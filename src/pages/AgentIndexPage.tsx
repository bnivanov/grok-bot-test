import { Link } from 'react-router-dom'
import { packs } from '@/data/catalog'

export function AgentIndexPage() {
  const full = packs.filter((p) => p.status === 'full')
  const stub = packs.filter((p) => p.status === 'stub')

  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Agent view</p>
        <h1>Language packs</h1>
        <p className="lede">
          JSON + prompts only. {full.length} full, {stub.length} stub. Zen Garden rule: the
          site scaffold stays fixed; packs are the swappable grammar.
        </p>
      </header>
      <PackTable title="Full" items={full} />
      <PackTable title="Stub" items={stub} />
    </main>
  )
}

function PackTable({
  title,
  items,
}: {
  title: string
  items: typeof packs
}) {
  return (
    <section className="pack-table-wrap">
      <h2>
        {title} <span className="meta">({items.length})</span>
      </h2>
      <table className="pack-table">
        <thead>
          <tr>
            <th>id</th>
            <th>region</th>
            <th>primaryPeriod</th>
            <th>status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((pack) => (
            <tr key={pack.id}>
              <td>
                <Link to={`/agent/${pack.id}`}>{pack.id}</Link>
              </td>
              <td>{pack.region}</td>
              <td>
                {pack.primaryPeriod ? (
                  <Link to={`/human/${pack.primaryPeriod}`}>{pack.primaryPeriod}</Link>
                ) : (
                  <span className="meta">null (wing)</span>
                )}
              </td>
              <td>
                <span className="badge">{pack.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
