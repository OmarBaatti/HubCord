import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks.js'

function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, role } = useAppSelector((state) => state.auth)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute