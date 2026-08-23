import { Link } from 'react-router-dom'
import { frozenIds } from '@/data/catalog'

export function AboutPage() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">About</p>
        <h1>How to read this atlas</h1>
      </header>
      <p className="lede">
        v1 is globally <em>aimed</em> — strong packs and labeled stubs. No invented schools.
      </p>
      <section>
        <h2>Three equal programs, one IA</h2>
        <ul>
          <li>
            <strong>Education.</strong> <Link to="/human">Human view</Link> is a timeline of
            ten frozen periods plus exhibits. Exhibit evidence is labeled remake, distillation,
            or wayback.
          </li>
          <li>
            <strong>Agent tooling.</strong> <Link to="/agent">Agent view</Link> is language
            packs as JSON, with prompt skeletons and rubrics. It is not a second museum.
          </li>
          <li>
            <strong>Museum.</strong> The landing canvas is a minimal R3F placeholder. A spatial
            museum is later work.
          </li>
        </ul>
      </section>
      <section>
        <h2>Zen Garden mechanic</h2>
        <p>
          The content scaffold (routes, period ids, pack ids) stays fixed. Visual and
          generative <em>language</em> lives in swappable packs. This slice commits the
          contracts; it does not yet restyle the whole site from a selected pack.
        </p>
      </section>
      <section>
        <h2>Structure locks</h2>
        <ul>
          {frozenIds.structureLocks.map((lock) => (
            <li key={lock}>{lock}</li>
          ))}
        </ul>
      </section>
      <p>
        Canonical brief: <span className="mono">docs/ACCEPTED_BRIEF.md</span>. Frozen ids:{' '}
        <span className="mono">data/frozen-ids.json</span>.
      </p>
    </main>
  )
}
