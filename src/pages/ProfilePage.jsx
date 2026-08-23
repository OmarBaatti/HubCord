import { useAppSelector } from '../app/hooks.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function ProfilePage() {
  useDocumentTitle('Profile')

  const { user, role } = useAppSelector((state) => state.auth)

  if (!user) return null

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body items-center text-center sm:items-start sm:text-left sm:flex-row gap-6">
          <div className="avatar">
            <div className="w-24 rounded-full">
              <img src={user.avatarUrl} alt={user.displayName} />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.displayName}</h1>
            <span className="badge badge-primary badge-outline mt-1 capitalize">{role}</span>

            <div className="mt-4 space-y-1 text-sm text-base-content/70">
              <p>
                <span className="font-medium text-base-content">Username:</span> {user.username}
              </p>
              <p>
                <span className="font-medium text-base-content">Joined:</span>{' '}
                {new Date(user.joinedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage