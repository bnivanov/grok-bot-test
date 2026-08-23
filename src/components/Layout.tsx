import { NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Landing', end: true },
  { to: '/human', label: 'Human' },
  { to: '/agent', label: 'Agent' },
  { to: '/about', label: 'About' },
]

function modeFromPath(pathname: string): 'human' | 'agent' | 'shared' {
  if (pathname === '/' || pathname.startsWith('/about')) return 'shared'
  if (pathname.startsWith('/agent')) return 'agent'
  if (pathname.startsWith('/human')) return 'human'
  return 'shared'
}

export function Layout() {
  const { pathname } = useLocation()
  const mode = modeFromPath(pathname)
  const isLanding = pathname === '/'

  return (
    <div className={isLanding ? 'site site--landing' : 'site'}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <NavLink to="/" className="wordmark">
          Design History Atlas
        </NavLink>
        <nav className="mast-nav" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <p className="mode-pill" aria-live="polite">
          {mode === 'shared' ? 'education · tooling · museum' : `${mode} view`}
        </p>
      </header>
      <div id="main">
        <Outlet />
      </div>
    </div>
  )
}
