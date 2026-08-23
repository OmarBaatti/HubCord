import { Link } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks.js'
import { selectUserById } from '../users/usersSlice.js'
import { formatDate } from '../../utils/formatDate.js'

function ThreadCard({ thread, categoryName, actions }) {
  const author = useAppSelector((state) => selectUserById(state, thread.authorId))

  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="card-body">
        <div className="flex items-start justify-between gap-2">
          <h2 className="card-title">
            <Link to={`/forum/${thread.id}`} className="link link-hover">
              {thread.title}
            </Link>
          </h2>
          {categoryName && <span className="badge badge-outline shrink-0">{categoryName}</span>}
        </div>

        <p className="text-base-content/70 line-clamp-2">{thread.body}</p>

        <div className="flex items-center gap-2 mt-2 text-sm text-base-content/60">
          <div className="avatar">
            <div className="w-5 rounded-full">
              <img src={author.avatarUrl} alt={author.displayName} />
            </div>
          </div>
          <span>{author.displayName}</span>
          <span>·</span>
          <span>{formatDate(thread.createdAt)}</span>
        </div>

        <div className="card-actions justify-end mt-2 gap-2">{actions}</div>
      </div>
    </div>
  )
}

export default ThreadCard