import { Link, useParams } from 'react-router-dom'
import { StatusBadge, StubMark } from '@/components/atoms'
import { getPack, getWing } from '@/data/catalog'

export function WingPage() {
  const { wingSlug = '' } = useParams()
  const wing = getWing(wingSlug)

  if (!wing) {
    return (
      <main className="page">
        <header className="page-head">
          <p className="label label--accent crumb">
            <Link to="/human">Human / wings</Link>
          </p>
          <h1>Unknown wing</h1>
        </header>
        <Link className="btn" to="/human">
          Back to the spine
        </Link>
      </main>
    )
  }

  return (
    <main className="page page--wing">
      <header className="page-head">
        <p className="label label--accent crumb">
          <Link to="/human">Human / wings</Link>
        </p>
        <div className="badge-row">
          <StatusBadge status={wing.status} />
          <span className="badge badge--plain">not on the spine</span>
        </div>
        <h1>{wing.label}</h1>
        <p className="mono meta">{wing.id}</p>
        <p className="lede">{wing.synopsis}</p>
      </header>

      <StubMark>
        A wing exists so the atlas can say &ldquo;this matters and we have not done the work
        yet&rdquo; without either hiding the gap or filling it with invention. This wing stays a
        stub until it is researched with real sources.
      </StubMark>

      <section className="section">
        <div className="rule-head">
          <h2>Structure lock</h2>
        </div>
        <p className="prose">
          There is no East Asia portals <em>spine</em> period in v1, and adding one would be a
          content decision dressed up as a layout decision. This wing is the only v1 home for
          that material. Separately, <span className="mono">period.jp_keitai_imode</span> is a
          spine period, not a wing — it is not the same subject.
        </p>
      </section>

      <section className="section">
        <div className="rule-head">
          <h2>Related packs</h2>
          <p className="label">{wing.relatedPacks.length}</p>
        </div>
        <ul className="period-packs">
          {wing.relatedPacks.map((id) => {
            const pack = getPack(id)
            return (
              <li key={id}>
                <Link className="period-pack" to={`/agent/${id}`}>
                  <span className="period-pack-head">
                    <span className="mono">{id}</span>
                    {pack ? <StatusBadge status={pack.status} /> : null}
                  </span>
                  <span className="meta">{pack?.stubNote ?? pack?.copyTone ?? ''}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
