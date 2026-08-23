import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'

const LandingCanvas = lazy(() =>
  import('@/components/LandingCanvas').then((m) => ({ default: m.LandingCanvas })),
)

export function LandingPage() {
  return (
    <main className="landing">
      <Suspense fallback={<div className="canvas-slot" aria-hidden="true" />}>
        <LandingCanvas />
      </Suspense>
      <div className="landing-copy">
        <p className="eyebrow">v1 scaffold · globally aimed</p>
        <h1>A timeline, a toolkit, and a museum still under construction.</h1>
        <p className="lede">
          Equal architecture for education, agent tooling, and a future spatial museum. Human
          view is periods and exhibits. Agent view is language packs as JSON and prompts.
          Strong packs plus labeled stubs — no invented schools.
        </p>
        <div className="mode-switch" role="group" aria-label="Choose a view">
          <Link className="mode-card" to="/human">
            <span className="mode-kicker">Human</span>
            <strong>Timeline of periods</strong>
            <span>Exhibits labeled remake, distillation, or wayback.</span>
          </Link>
          <Link className="mode-card" to="/agent">
            <span className="mode-kicker">Agent</span>
            <strong>Language packs</strong>
            <span>JSON contracts, rubrics, and prompt skeletons only.</span>
          </Link>
        </div>
        <p className="landing-note">
          Museum canvas: placeholder icosahedron. WebGL is optional — the site remains readable
          without it.{' '}
          <Link to="/about">How to read modes</Link>
        </p>
      </div>
    </main>
  )
}
