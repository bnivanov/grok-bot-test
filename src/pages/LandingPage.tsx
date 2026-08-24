import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { EvidenceBadge, EvidenceLegend } from '@/components/atoms'
import { Reveal } from '@/components/Reveal'
import { packs, periods, wings } from '@/data/catalog'
import { SPINE_END, SPINE_START } from '@/data/eras'

const LandingCanvas = lazy(() =>
  import('@/components/LandingCanvas').then((m) => ({ default: m.LandingCanvas })),
)

const fullCount = packs.filter((p) => p.status === 'full').length
const stubCount = packs.length - fullCount

const programs = [
  {
    plate: '01',
    name: 'Education',
    body: 'A chronological spine of ten periods with exhibits. Every reconstruction carries an evidence label, so a remake is never mistaken for a source.',
    to: '/human',
    cta: 'Enter the timeline',
  },
  {
    plate: '02',
    name: 'Agent tooling',
    body: 'The same history as machine-readable language packs: tokens, layout patterns, motion grammar, anti-patterns, prompt skeletons, and rubrics.',
    to: '/agent',
    cta: 'Open the pack index',
  },
  {
    plate: '03',
    name: 'Museum',
    body: 'A spatial reading of the spine. The landing canvas is the first built fragment; halls of exhibits are later work and are not pretended at here.',
    to: '/about',
    cta: 'How the modes relate',
  },
]

export function LandingPage() {
  return (
    <main className="landing">
      <section className="frontispiece">
        <Suspense fallback={<div className="canvas-slot" aria-hidden="true" />}>
          <LandingCanvas />
        </Suspense>

        <div className="frontispiece-copy">
          <p className="label label--accent frontispiece-eyebrow">
            Design History Atlas — first edition, in progress
          </p>
          <h1 className="frontispiece-title">
            A timeline, a toolkit, and a museum still under construction.
          </h1>
          <p className="lede frontispiece-lede">
            Equal architecture for education, agent tooling, and a spatial museum. The Human
            view reads the history as periods. The Agent view reads the same history as
            language packs. Strong packs plus labelled stubs — no invented schools.
          </p>

          <div className="doors" role="group" aria-label="Choose a reading">
            <Link className="door" to="/human">
              <span className="label label--accent">Human</span>
              <span className="door-title">The chronological spine</span>
              <span className="door-body">
                Ten periods on one axis, with era hints drawn from pack tokens.
              </span>
              <span className="door-meta mono">
                {periods.length} periods · {wings.length} stub wing
              </span>
            </Link>
            <Link className="door" to="/agent">
              <span className="label label--accent">Agent</span>
              <span className="door-title">The language packs</span>
              <span className="door-body">
                JSON contracts, prompt skeletons, and critique rubrics. Not a second museum.
              </span>
              <span className="door-meta mono">
                {packs.length} packs · {fullCount} full · {stubCount} stub
              </span>
            </Link>
          </div>
        </div>

        <figcaption className="frontispiece-caption">
          <EvidenceBadge type="distillation" />
          <span>
            The canvas is the v1 spine in space: one slab per period, length proportional to
            its span, on a shared {SPINE_START}–{SPINE_END} axis. Colours are read from each
            period&rsquo;s pack tokens. WebGL is optional — a flat SVG spine replaces it.
          </span>
        </figcaption>
      </section>

      <section className="contents" aria-labelledby="contents-heading">
        <div className="contents-inner">
          <div className="rule-head">
            <h2 id="contents-heading">Contents</h2>
            <p className="label">Three equal programs</p>
          </div>
          <ol className="program-list">
            {programs.map((program, index) => (
              <Reveal as="li" key={program.plate} index={index} className="program">
                <p className="program-plate">{program.plate}</p>
                <div className="program-body">
                  <h3>{program.name}</h3>
                  <p>{program.body}</p>
                  <Link className="program-cta" to={program.to}>
                    {program.cta}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mechanic" aria-labelledby="mechanic-heading">
        <div className="mechanic-inner">
          <div className="mechanic-text">
            <p className="label label--accent">The mechanic</p>
            <h2 id="mechanic-heading">One scaffold, many languages</h2>
            <p className="prose">
              Named for CSS Zen Garden: the document does not fork per skin. Routes, ids, and
              copy are frozen; the visual and generative <em>language</em> lives in swappable
              packs. Use <strong>Language</strong> in the masthead to swap the accent of this
              site to a pack&rsquo;s own tokens. Stubs are selectable too — they simply have no
              tokens to give, which is the honest result rather than a hidden fallback.
            </p>
          </div>
          <div className="mechanic-legend">
            <p className="label">Every reconstruction is labelled</p>
            <EvidenceLegend />
            <p className="meta">
              v1 is globally <em>aimed</em>. Regions without research stay stubs or stub wings,
              never a synthesised canon.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
