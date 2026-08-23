import { Link, useParams } from 'react-router-dom'
import { getPack, getWing } from '@/data/catalog'

export function WingPage() {
  const { wingSlug = '' } = useParams()
  const wing = getWing(wingSlug)

  if (!wing) {
    return (
      <main className="page">
        <h1>Unknown wing</h1>
        <p>
          <Link to="/human">Back to timeline</Link>
        </p>
      </main>
    )
  }

  return (
    <main className="page">
      <p className="eyebrow">
        <Link to="/human">Human / wings</Link> · stub
      </p>
      <header className="page-head">
        <h1>{wing.label}</h1>
        <p className="mono">{wing.id}</p>
      </header>
      <p className="lede">{wing.synopsis}</p>
      <p>
        Structure lock: there is no East Asia portals <em>spine</em> period. This wing is the
        only v1 home for that material.
      </p>
      <section>
        <h2>Related packs</h2>
        <ul className="pack-list">
          {wing.relatedPacks.map((id) => {
            const pack = getPack(id)
            return (
              <li key={id}>
                <Link to={`/agent/${id}`}>
                  {id} {pack ? <span className="badge">{pack.status}</span> : null}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
