import { Link, useParams } from 'react-router-dom'
import { getPack } from '@/data/catalog'

export function PackPage() {
  const { packId = '' } = useParams()
  const pack = getPack(packId)

  if (!pack) {
    return (
      <main className="page">
        <h1>Unknown pack</h1>
        <p>
          <code>{packId}</code> is not in the frozen set. <Link to="/agent">Pack index</Link>
        </p>
      </main>
    )
  }

  return (
    <main className="page pack-page">
      <p className="eyebrow">
        <Link to="/agent">Agent / packs</Link>
      </p>
      <header className="page-head">
        <p className="badge-row">
          <span className="badge">{pack.status}</span>
          <span className="badge">{pack.region}</span>
          {pack.toggles.anti_slop ? <span className="badge badge--warn">anti_slop</span> : null}
        </p>
        <h1>{pack.id}</h1>
        <p className="meta">
          primaryPeriod:{' '}
          {pack.primaryPeriod ? (
            <Link to={`/human/${pack.primaryPeriod}`}>{pack.primaryPeriod}</Link>
          ) : (
            'null'
          )}
        </p>
      </header>
      {pack.stubNote ? <p className="callout">{pack.stubNote}</p> : null}

      <Field title="copyTone" body={pack.copyTone || '—'} />
      <List title="layoutPatterns" items={pack.layoutPatterns} />
      <List title="motionGrammar" items={pack.motionGrammar} />
      <List title="antiPatterns" items={pack.antiPatterns} />
      <List title="generationConstraints" items={pack.generationConstraints} />

      <section>
        <h2>tokens</h2>
        <pre>{JSON.stringify(pack.tokens, null, 2)}</pre>
      </section>

      <section>
        <h2>toggles</h2>
        <pre>{JSON.stringify(pack.toggles, null, 2)}</pre>
      </section>

      <section>
        <h2>evidence</h2>
        {pack.evidence.length === 0 ? (
          <p className="meta">None in this stub.</p>
        ) : (
          <ul>
            {pack.evidence.map((item) => (
              <li key={`${item.type}-${item.ref}`}>
                <span className="badge">{item.type}</span> {item.label}{' '}
                <span className="mono">({item.ref})</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>promptSkeletons</h2>
        {pack.promptSkeletons.length === 0 ? (
          <p className="meta">None in this stub.</p>
        ) : (
          pack.promptSkeletons.map((sk) => (
            <article key={sk.id} className="prompt">
              <h3>
                {sk.title} <span className="mono">{sk.id}</span>
              </h3>
              <pre className="prompt-body">{sk.prompt}</pre>
            </article>
          ))
        )}
      </section>

      <Rubric title="teachRubric" rubric={pack.teachRubric} />
      <Rubric title="critiqueRubric" rubric={pack.critiqueRubric} />
    </main>
  )
}

function Field({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{body}</p>
    </section>
  )
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2>{title}</h2>
      {items.length === 0 ? (
        <p className="meta">[]</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Rubric({
  title,
  rubric,
}: {
  title: string
  rubric: { dimensions: { id: string; label: string; description: string }[]; notes?: string }
}) {
  return (
    <section>
      <h2>{title}</h2>
      {rubric.notes ? <p>{rubric.notes}</p> : null}
      {rubric.dimensions.length === 0 ? (
        <p className="meta">No dimensions on this stub.</p>
      ) : (
        <ul>
          {rubric.dimensions.map((d) => (
            <li key={d.id}>
              <strong>{d.label}</strong> <span className="mono">{d.id}</span>
              <br />
              {d.description}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
