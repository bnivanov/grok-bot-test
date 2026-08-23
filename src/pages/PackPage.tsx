import { Link, useParams } from 'react-router-dom'
import { EvidenceBadge, PaletteStrip, StatusBadge, StubMark } from '@/components/atoms'
import { CopyButton } from '@/components/CopyButton'
import { getPack, getPeriod } from '@/data/catalog'
import { paletteOf } from '@/data/eras'
import { useLanguage } from '@/lang/LanguageProvider'
import type { Rubric as RubricShape } from '@/types/atlas'

export function PackPage() {
  const { packId = '' } = useParams()
  const pack = getPack(packId)
  const { packId: activeLanguage, setPackId } = useLanguage()

  if (!pack) {
    return (
      <main className="page">
        <header className="page-head">
          <p className="label label--accent crumb">
            <Link to="/agent">Agent / packs</Link>
          </p>
          <h1>Unknown pack</h1>
          <p className="lede">
            <span className="mono">{packId}</span> is not in the frozen set of 21.
          </p>
        </header>
        <Link className="btn" to="/agent">
          Back to the pack index
        </Link>
      </main>
    )
  }

  const period = pack.primaryPeriod ? getPeriod(pack.primaryPeriod) : undefined
  const palette = paletteOf(pack.id)
  const isActive = activeLanguage === pack.id
  const json = JSON.stringify(pack, null, 2)

  return (
    <main className="page page--pack">
      <header className="page-head">
        <p className="label label--accent crumb">
          <Link to="/agent">Agent / packs</Link>
        </p>
        <h1 className="pack-title mono">{pack.id}</h1>
        <div className="badge-row">
          <StatusBadge status={pack.status} />
          <span className="badge badge--plain">{pack.region}</span>
          {pack.toggles.anti_slop ? <span className="badge badge--stub">anti_slop</span> : null}
          {period ? (
            <Link className="badge badge--plain" to={`/human/${period.id}`}>
              {period.years} · {period.label}
            </Link>
          ) : (
            <span className="badge badge--plain">primaryPeriod: null · wing</span>
          )}
        </div>
        <div className="pack-actions">
          <button
            type="button"
            className="btn"
            aria-pressed={isActive}
            disabled={palette.length === 0}
            onClick={() => setPackId(isActive ? null : pack.id)}
          >
            {palette.length === 0
              ? 'no tokens to apply'
              : isActive
                ? 'language applied'
                : 'apply as site language'}
          </button>
          <CopyButton value={json} label="copy pack json" />
        </div>
      </header>

      {pack.stubNote ? <StubMark>{pack.stubNote}</StubMark> : null}

      <div className="pack-grid">
        <div className="pack-main">
          <FieldCard title="copyTone">
            <p>{pack.copyTone || <span className="meta">Not recorded on this stub.</span>}</p>
          </FieldCard>

          <FieldCard title="layoutPatterns" count={pack.layoutPatterns.length}>
            <TokenList items={pack.layoutPatterns} />
          </FieldCard>

          <FieldCard title="motionGrammar" count={pack.motionGrammar.length}>
            <TokenList items={pack.motionGrammar} />
          </FieldCard>

          <FieldCard title="antiPatterns" count={pack.antiPatterns.length}>
            <TokenList items={pack.antiPatterns} tone="warn" />
          </FieldCard>

          <FieldCard title="generationConstraints" count={pack.generationConstraints.length}>
            {pack.generationConstraints.length === 0 ? (
              <p className="meta">[]</p>
            ) : (
              <ul className="constraint-list">
                {pack.generationConstraints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </FieldCard>

          <FieldCard title="promptSkeletons" count={pack.promptSkeletons.length}>
            {pack.promptSkeletons.length === 0 ? (
              <p className="meta">None on this stub.</p>
            ) : (
              <div className="prompt-stack">
                {pack.promptSkeletons.map((skeleton) => (
                  <article key={skeleton.id} className="prompt">
                    <header className="prompt-head">
                      <h3>{skeleton.title}</h3>
                      <span className="mono meta">{skeleton.id}</span>
                      <CopyButton value={skeleton.prompt} label="copy" />
                    </header>
                    <pre className="code-block">{skeleton.prompt}</pre>
                  </article>
                ))}
              </div>
            )}
          </FieldCard>

          <FieldCard title="evidence" count={pack.evidence.length}>
            {pack.evidence.length === 0 ? (
              <p className="meta">None on this stub.</p>
            ) : (
              <ul className="evidence-list">
                {pack.evidence.map((item) => (
                  <li key={`${item.type}-${item.ref}`}>
                    <EvidenceBadge type={item.type} />
                    <span>{item.label}</span>
                    <span className="mono meta">{item.ref}</span>
                  </li>
                ))}
              </ul>
            )}
          </FieldCard>

          <Rubric title="teachRubric" rubric={pack.teachRubric} />
          <Rubric title="critiqueRubric" rubric={pack.critiqueRubric} />
        </div>

        <aside className="pack-aside">
          <FieldCard title="tokens">
            {palette.length > 0 ? (
              <PaletteStrip palette={palette} label="tokens.palette" />
            ) : null}
            <pre className="code-block">{JSON.stringify(pack.tokens, null, 2)}</pre>
          </FieldCard>
          <FieldCard title="toggles">
            <pre className="code-block">{JSON.stringify(pack.toggles, null, 2)}</pre>
          </FieldCard>
        </aside>
      </div>
    </main>
  )
}

function FieldCard({
  title,
  count,
  children,
}: {
  title: string
  count?: number
  children: React.ReactNode
}) {
  return (
    <section className="field">
      <div className="rule-head">
        <h2 className="field-title mono">{title}</h2>
        {count === undefined ? null : <p className="label">{count}</p>}
      </div>
      <div className="field-body">{children}</div>
    </section>
  )
}

function TokenList({ items, tone }: { items: string[]; tone?: 'warn' }) {
  if (items.length === 0) return <p className="meta">[]</p>
  return (
    <ul className={tone === 'warn' ? 'token-list token-list--warn' : 'token-list'}>
      {items.map((item) => (
        <li key={item} className="mono">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Rubric({ title, rubric }: { title: string; rubric: RubricShape }) {
  return (
    <FieldCard title={title} count={rubric.dimensions.length}>
      {rubric.notes ? <p className="meta rubric-notes">{rubric.notes}</p> : null}
      {rubric.dimensions.length === 0 ? (
        <p className="meta">No dimensions on this stub.</p>
      ) : (
        <dl className="rubric">
          {rubric.dimensions.map((dimension) => (
            <div key={dimension.id} className="rubric-row">
              <dt>
                <span className="rubric-label">{dimension.label}</span>
                <span className="mono meta">{dimension.id}</span>
              </dt>
              <dd>{dimension.description}</dd>
            </div>
          ))}
        </dl>
      )}
    </FieldCard>
  )
}
