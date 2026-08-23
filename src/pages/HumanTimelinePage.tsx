import { Link } from 'react-router-dom'
import { EvidenceBadge, PaletteStrip, StatusBadge, StubMark } from '@/components/atoms'
import { EraSpecimen } from '@/components/EraSpecimen'
import { Reveal } from '@/components/Reveal'
import { SpineChart } from '@/components/SpineChart'
import { packsForPeriod, periods, wings } from '@/data/catalog'
import { SPINE_END, SPINE_START, eraAccentVars, getEra } from '@/data/eras'

export function HumanTimelinePage() {
  return (
    <main className="page page--human">
      <header className="page-head">
        <p className="label label--accent">Human view</p>
        <h1>The spine</h1>
        <p className="lede">
          Ten frozen periods on one axis from {SPINE_START} to {SPINE_END}. They overlap,
          because the history does: Flash ran underneath the standards movement, and responsive
          grids arrived alongside flat interfaces. Period essays are still stubs — the shape of
          the spine is the claim v1 makes.
        </p>
      </header>

      <section className="section" aria-labelledby="spine-heading">
        <div className="rule-head">
          <h2 id="spine-heading">Spine chart</h2>
          <p className="label">{periods.length} periods · jump to a plate</p>
        </div>
        <SpineChart />
      </section>

      <section className="section" aria-labelledby="plates-heading">
        <div className="rule-head">
          <h2 id="plates-heading">Plates</h2>
          <p className="label">Era hints derived from pack tokens</p>
        </div>
        <p className="plates-preamble">
          Every plate carries a specimen distilled from its period&rsquo;s signature pack
          tokens — a hint at the visual language, not an artifact from it. Exhibits are empty
          across all ten periods in v1; when they land, each one will be labelled{' '}
          <EvidenceBadge type="remake" /> <EvidenceBadge type="distillation" />{' '}
          <EvidenceBadge type="wayback" />.
        </p>
        <ol className="plates">
          {periods.map((period, index) => {
            const era = getEra(period.id)
            const linked = packsForPeriod(period.id)
            return (
              <Reveal
                as="li"
                key={period.id}
                index={index}
                className="plate"
                style={eraAccentVars(period.id)}
              >
                <article id={`plate-${period.slug}`}>
                  <div className="plate-index">
                    <span className="plate-number">{era?.plate}</span>
                    <span className="plate-years mono">{period.years}</span>
                  </div>

                  <div className="plate-body">
                    <h3 className="plate-title">
                      <Link to={`/human/${period.id}`}>{period.label}</Link>
                    </h3>
                    <p className="plate-synopsis">{period.synopsis}</p>

                    <div className="plate-facts">
                      <PaletteStrip palette={era?.palette ?? []} label="tokens.palette" />
                      <ul className="plate-packs">
                        {linked.map((pack) => (
                          <li key={pack.id}>
                            <Link className="pack-chip" to={`/agent/${pack.id}`}>
                              <span className="mono">{pack.id}</span>
                              <StatusBadge status={pack.status} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  <div className="plate-specimen">
                    <EraSpecimen
                      slug={period.slug}
                      palette={era?.palette ?? []}
                      sourcePackId={era?.sourcePackId ?? null}
                    />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ol>
      </section>

      <section className="section" aria-labelledby="wings-heading">
        <div className="rule-head">
          <h2 id="wings-heading">Wings</h2>
          <p className="label">Not on the spine</p>
        </div>
        <StubMark>
          A wing is material the atlas knows exists but has not researched. It is deliberately
          not promoted to a spine period, and it is never filled in with a plausible-sounding
          school.
        </StubMark>
        <ul className="wing-list">
          {wings.map((wing) => (
            <li key={wing.id}>
              <Link className="wing-card" to={`/human/wings/${wing.slug}`}>
                <span className="wing-card-head">
                  <span className="wing-card-title">{wing.label}</span>
                  <StatusBadge status={wing.status} />
                </span>
                <span className="meta">{wing.synopsis}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
