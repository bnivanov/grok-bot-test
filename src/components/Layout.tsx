import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { EvidenceLegend } from '@/components/atoms'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ThemeToggle } from '@/components/ThemeToggle'
import { packs, periods, wings } from '@/data/catalog'

type Mode = 'human' | 'agent' | 'shared'

const links = [
  { to: '/', label: 'Atlas', end: true },
  { to: '/human', label: 'Human' },
  { to: '/agent', label: 'Agent' },
  { to: '/about', label: 'About' },
]

function modeFromPath(pathname: string): Mode {
  if (pathname.startsWith('/agent')) return 'agent'
  if (pathname.startsWith('/human')) return 'human'
  return 'shared'
}

const fullCount = packs.filter((p) => p.status === 'full').length
const stubCount = packs.length - fullCount

const MODE_FACTS: Record<Mode, { name: string; facts: string[] }> = {
  shared: {
    name: 'atlas',
    facts: ['education · agent tooling · museum', 'three equal programs, one IA'],
  },
  human: {
    name: 'human view',
    facts: [
      `spine v1 · ${periods.length} periods`,
      `${wings.length} stub wing`,
      'evidence: remake | distillation | wayback',
    ],
  },
  agent: {
    name: 'agent view',
    facts: [
      `${packs.length} packs · ${fullCount} full · ${stubCount} stub`,
      'scaffold fixed · language swappable',
    ],
  },
}

function AtlasMark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="currentColor" />
      <path d="M1.5 12h21M12 1.5v21" stroke="currentColor" opacity="0.45" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" />
    </svg>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  const mode = modeFromPath(pathname)
  const isLanding = pathname === '/'
  const { name, facts } = MODE_FACTS[mode]

  return (
    <div className="site" data-mode={mode} data-landing={isLanding ? 'true' : undefined}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="mast">
        <div className="mast-bar">
          <NavLink to="/" className="wordmark">
            <AtlasMark />
            <span className="wordmark-text">
              <span className="wordmark-title">Design History Atlas</span>
              <span className="wordmark-sub">v1 · globally aimed</span>
            </span>
          </NavLink>
          <nav className="mast-nav" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mast-controls">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
        <div className="mast-strip">
          <p className="mast-strip-inner" aria-live="polite">
            <span className="mast-strip-mode">{name}</span>
            <span className="mast-strip-facts">
              {facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </span>
          </p>
        </div>
      </header>

      <div id="main">
        <Outlet />
      </div>

      <footer className="colophon">
        <div className="colophon-inner">
          <div>
            <h2>Human</h2>
            <ul>
              <li>
                <Link to="/human">Spine of ten periods</Link>
              </li>
              {wings.map((wing) => (
                <li key={wing.id}>
                  <Link to={`/human/wings/${wing.slug}`}>{wing.label} (stub wing)</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Agent</h2>
            <ul>
              <li>
                <Link to="/agent">Pack index ({packs.length})</Link>
              </li>
              <li>
                <Link to="/agent/lang.global.standards.zen_garden.v1">Zen Garden pack</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Shared</h2>
            <ul>
              <li>
                <Link to="/about">About &amp; honesty line</Link>
              </li>
              <li>
                <a href="https://github.com/bnivanov/grok-bot-test">Repository</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Evidence labels</h2>
            <EvidenceLegend className="colophon-legend" />
          </div>
          <p className="colophon-honesty">
            v1 is globally <em>aimed</em>: strong packs and labelled stubs. Period essays,
            exhibits, and regional depth that are not yet researched stay marked as stubs. No
            invented schools.
          </p>
        </div>
      </footer>
    </div>
  )
}
