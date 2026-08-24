import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="label label--accent">404</p>
        <h1>No such room</h1>
        <p className="lede">
          That path is not part of the frozen scaffold. The atlas has exactly two readings and
          one shared front door.
        </p>
      </header>
      <div className="badge-row">
        <Link className="btn" to="/">
          Atlas
        </Link>
        <Link className="btn" to="/human">
          Human spine
        </Link>
        <Link className="btn" to="/agent">
          Agent packs
        </Link>
      </div>
    </main>
  )
}
