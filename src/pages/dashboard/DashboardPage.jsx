import { Link } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks.js'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function DashboardPage() {
  useDocumentTitle('Dashboard')

  const { user } = useAppSelector((state) => state.auth)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
      <p className="text-base-content/60 mb-6">Welcome back, {user?.displayName}.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link to="/dashboard/library" className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="card-body">
            <h2 className="card-title">Manage library</h2>
            <p className="text-sm text-base-content/60">
              Create, edit, and remove library resources.
            </p>
          </div>
        </Link>

        <Link to="/forum" className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="card-body">
            <h2 className="card-title">Moderate forum</h2>
            <p className="text-sm text-base-content/60">
              Edit or delete any thread directly from the public forum page.
            </p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default DashboardPage