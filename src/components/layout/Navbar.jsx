import { Link, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { logout } from '../../features/auth/authSlice.js'

function Navbar() {
  const { isAuthenticated, role, user } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  function handleLogout() {
    dispatch(logout())
    navigate('/')
  }

  return (
    <div className="navbar bg-base-100 border-b border-base-300 px-4 md:px-8">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
          HubCord
        </Link>
      </div>

      <div className="flex-none gap-2">
        <Link to="/library" className="btn btn-ghost btn-sm">
          Library
        </Link>
        <Link to="/forum" className="btn btn-ghost btn-sm">
          Forum
        </Link>

        {isAuthenticated && role === 'staff' && (
          <Link to="/dashboard" className="btn btn-ghost btn-sm">
            Dashboard
          </Link>
        )}

        {isAuthenticated ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm gap-2">
              <div className="avatar">
                <div className="w-6 rounded-full">
                  <img src={user?.avatarUrl} alt={user?.displayName} />
                </div>
              </div>
              {user?.displayName}
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-10 mt-3 w-48 p-2 shadow"
            >
              <li>
                <Link to="/profile">Profile</Link>
              </li>
              <li>
                <button onClick={handleLogout}>Log out</button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm">
            Log in
          </Link>
        )}
      </div>
    </div>
  )
}

export default Navbar