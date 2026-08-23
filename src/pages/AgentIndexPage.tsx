import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PaletteStrip, StatusBadge } from '@/components/atoms'
import { CopyButton } from '@/components/CopyButton'
import { getPeriod, packs } from '@/data/catalog'
import { paletteOf } from '@/data/eras'
import { useLanguage } from '@/lang/LanguageProvider'
import type { PackStatus } from '@/types/atlas'

type StatusFilter = 'all' | PackStatus

const regions = Array.from(new Set(packs.map((p) => p.region))).sort()
const fullCount = packs.filter((p) => p.status === 'full').length

function indexJson() {
  return packs.map((pack) => ({
    id: pack.id,
    status: pack.status,
    region: pack.region,
    primaryPeriod: pack.primaryPeriod,
    promptSkeletons: pack.promptSkeletons.length,
    evidence: pack.evidence.length,
    toggles: pack.toggles,
  }))
}

export function AgentIndexPage() {
  const [status, setStatus] = useState<StatusFilter>('all')
  const [region, setRegion] = useState<string>('all')
  const [asJson, setAsJson] = useState(false)
  const { packId: activeLanguage, setPackId } = useLanguage()

  const rows = useMemo(
    () =>
      packs.filter(
        (pack) =>
          (status === 'all' || pack.status === status) &&
          (region === 'all' || pack.region === region),
      ),
    [status, region],
  )

  const json = useMemo(() => JSON.stringify(indexJson(), null, 2), [])

  return (
    <main className="page page--agent">
      <header className="page-head">
        <p className="label label--accent">Agent view</p>
        <h1>Language packs</h1>
        <p className="lede">
          The same history, addressed by machines: tokens, layout patterns, motion grammar,
          anti-patterns, prompt skeletons, and rubrics. Not a second museum — a toolbox with
          the scaffold held fixed.
        </p>
      </header>

      <section className="console" aria-labelledby="console-heading">
        <h2 id="console-heading" className="visually-hidden">
          Pack index
        </h2>

        <div className="console-stats">
          <Stat label="packs" value={String(packs.length)} />
          <Stat label="full" value={String(fullCount)} />
          <Stat label="stub" value={String(packs.length - fullCount)} />
          <Stat label="regions" value={String(regions.length)} />
          <Stat label="showing" value={String(rows.length)} emphasis />
        </div>

        <div className="console-controls">
          <div className="filter-group" role="group" aria-label="Filter by status">
            <span className="label">status</span>
            {(['all', 'full', 'stub'] as StatusFilter[]).map((value) => (
              <button
                key={value}
                type="button"
                className="btn"
                aria-pressed={status === value}
                onClick={() => setStatus(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="filter-group" role="group" aria-label="Filter by region">
            <span className="label">region</span>
            {['all', ...regions].map((value) => (
              <button
                key={value}
                type="button"
                className="btn"
                aria-pressed={region === value}
                onClick={() => setRegion(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="filter-group console-view">
            <button
              type="button"
              className="btn"
              aria-pressed={asJson}
              onClick={() => setAsJson((v) => !v)}
            >
              {asJson ? 'table view' : 'json view'}
            </button>
            <CopyButton value={json} label="copy index" />
          </div>
        </div>

        {asJson ? (
          <pre className="code-block" tabIndex={0} aria-label="Pack index as JSON">
            {json}
          </pre>
        ) : (
          <div className="table-scroll">
            <table className="pack-table">
              <caption className="visually-hidden">
                {rows.length} language packs matching the current filters
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="col-num">
                    #
                  </th>
                  <th scope="col">id</th>
                  <th scope="col">region</th>
                  <th scope="col">primaryPeriod</th>
                  <th scope="col">tokens</th>
                  <th scope="col">prompts</th>
                  <th scope="col">status</th>
                  <th scope="col">
                    <span className="visually-hidden">apply language</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((pack, index) => {
                  const period = pack.primaryPeriod ? getPeriod(pack.primaryPeriod) : undefined
                  const palette = paletteOf(pack.id)
                  const isActive = activeLanguage === pack.id
                  return (
                    <tr key={pack.id} data-status={pack.status} data-active={isActive}>
                      <td className="col-num mono">{String(index + 1).padStart(2, '0')}</td>
                      <td>
                        <Link className="pack-id" to={`/agent/${pack.id}`}>
                          {pack.id}
                        </Link>
                      </td>
                      <td className="mono">{pack.region}</td>
                      <td>
                        {period ? (
                          <Link className="period-ref" to={`/human/${period.id}`}>
                            <span className="mono">{period.slug}</span>
                            <span className="meta"> {period.years}</span>
                          </Link>
                        ) : (
                          <span className="meta">null · wing</span>
                        )}
                      </td>
                      <td>
                        {palette.length ? (
                          <PaletteStrip palette={palette} size="sm" />
                        ) : (
                          <span className="meta">—</span>
                        )}
                      </td>
                      <td className="mono">{pack.promptSkeletons.length}</td>
                      <td>
                        <StatusBadge status={pack.status} />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn"
                          aria-pressed={isActive}
                          onClick={() => setPackId(isActive ? null : pack.id)}
                        >
                          {isActive ? 'applied' : 'apply'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="console-note">
          <strong>apply</strong> swaps the site accent to that pack&rsquo;s tokens without
          changing a single route, id, or line of copy. Stub packs have no tokens, so applying
          one is a no-op — the honest outcome, not a hidden fallback.
        </p>
      </section>
    </main>
  )
}

function Stat({
  label,
  value,
  emphasis,
}: {
  label: string
  value: string
  emphasis?: boolean
}) {
  return (
    <div className={emphasis ? 'stat stat--emphasis' : 'stat'}>
      <span className="stat-value">{value}</span>
      <span className="label">{label}</span>
    </div>
  )
}
