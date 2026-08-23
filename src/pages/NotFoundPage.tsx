import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="page">
      <h1>Not in the atlas</h1>
      <p>
        That route is not on the v1 map. Return to the <Link to="/">landing</Link>,{' '}
        <Link to="/human">human timeline</Link>, or <Link to="/agent">agent packs</Link>.
      </p>
    </main>
  )
}
