import { Link } from 'react-router-dom'
import { EvidenceLegend } from '@/components/atoms'
import { frozenIds, packs, periods, wings } from '@/data/catalog'
import { useTheme } from '@/theme/ThemeProvider'
import { THEME_LABEL } from '@/theme/themes'

export function AboutPage() {
  const { theme } = useTheme()

  return (
    <main className="page page--about">
      <header className="page-head">
        <p className="label label--accent">About</p>
        <h1>How to read this atlas</h1>
        <p className="lede">
          v1 is globally <em>aimed</em>, not globally complete: strong packs and labelled stubs,
          no invented schools. Everything below describes what the site currently claims and
          what it explicitly does not.
        </p>
      </header>

      <Article label="The three programs" id="programs">
        <p>
          Education, agent tooling, and museum are equal readings of one information
          architecture, not a main product with two side features. The same ten periods and
          twenty-one packs sit underneath all three.
        </p>
        <ul className="about-list">
          <li>
            <strong>Education.</strong> <Link to="/human">The Human view</Link> is a spine of{' '}
            {periods.length} periods plus {wings.length} stub wing. Period essays and exhibits
            are not written yet and are marked as stubs rather than filled with summary.
          </li>
          <li>
            <strong>Agent tooling.</strong> <Link to="/agent">The Agent view</Link> exposes{' '}
            {packs.length} language packs as JSON with prompt skeletons and rubrics. It is a
            toolbox, not a second museum.
          </li>
          <li>
            <strong>Museum.</strong> The landing canvas is the first built fragment of the
            spatial reading: the spine in three dimensions, drawn from the same data. Halls of
            exhibits are later work.
          </li>
        </ul>
      </Article>

      <Article label="Evidence labels" id="evidence">
        <p>
          Nothing reconstructed is presented as an original. Every exhibit, specimen, and pack
          evidence item carries one of three labels, and the label is part of the design rather
          than a footnote:
        </p>
        <EvidenceLegend className="about-legend" />
        <p className="meta">
          The era hints on the timeline are <strong>distillations</strong> of pack tokens. They
          are drawn from <span className="mono">tokens.palette</span> in the frozen pack files,
          not from period artifacts, and they say so beneath every plate.
        </p>
      </Article>

      <Article label="The Zen Garden mechanic" id="mechanic">
        <p>
          Named for CSS Zen Garden: one fixed document, many visual languages. Routes, ids, and
          copy are frozen; the language is swappable. In this slice the mechanic is real but
          deliberately narrow — <strong>Language</strong> in the masthead re-derives the site
          accent from a pack&rsquo;s own{' '}
          <span className="mono">tokens.palette</span>, contrast-guarded against the active
          theme, and leaves the scaffold untouched.
        </p>
        <p>
          Selecting a stub pack changes nothing, because a stub has no tokens to give. That
          no-op is the point: the mechanic reports the state of the research instead of
          papering over it.
        </p>
      </Article>

      <Article label="Light and dark" id="rooms">
        <p>
          The atlas ships two rooms rather than one theme with an inverted copy.{' '}
          <strong>Gallery</strong> is a dark warm ground where colour specimens read as lit
          objects on a wall — it suits the timeline, where the point is comparing era palettes.{' '}
          <strong>Paper</strong> is a warm light stock for long reading and for JSON, where a
          dark field fatigues faster. You are currently in{' '}
          <strong>{THEME_LABEL[theme]}</strong>.
        </p>
        <p>
          The site opens in the room your system asks for and remembers your choice. Both rooms
          resolve the same semantic tokens, so no component knows which one it is in.
        </p>
      </Article>

      <Article label="Accessibility" id="access">
        <p>
          Historical interface languages were frequently inaccessible, and the atlas will
          eventually need to show that honestly. The rule adopted here: a historical
          &ldquo;tell&rdquo; may be shown, but it must be labelled, it must be decorative, and
          it must never be the only path to the information. The era specimens follow it — they
          are marked <span className="mono">aria-hidden</span>, and every fact they hint at is
          also present as text.
        </p>
        <p>
          Body and secondary text clear WCAG AA against both grounds, focus is always visible,
          and <span className="mono">prefers-reduced-motion</span> removes every transition and
          freezes the canvas on a single rendered frame.
        </p>
      </Article>

      <Article label="Structure locks" id="locks">
        <p>These are frozen and any change to them is a content decision, not a design one.</p>
        <ol className="lock-list">
          {frozenIds.structureLocks.map((lock) => (
            <li key={lock}>{lock}</li>
          ))}
        </ol>
      </Article>

      <Article label="Sources of truth" id="sources">
        <ul className="about-list">
          <li>
            Brief: <span className="mono">docs/ACCEPTED_BRIEF.md</span>
          </li>
          <li>
            Frozen ids: <span className="mono">data/frozen-ids.json</span>
          </li>
          <li>
            Design system: <span className="mono">docs/DESIGN_SYSTEM.md</span>
          </li>
          <li>
            Packs: <span className="mono">data/packs/*.json</span> — validated on every build
          </li>
        </ul>
      </Article>
    </main>
  )
}

function Article({
  label,
  id,
  children,
}: {
  label: string
  id: string
  children: React.ReactNode
}) {
  return (
    <section className="about-article" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="about-label">
        {label}
      </h2>
      <div className="about-body">{children}</div>
    </section>
  )
}
