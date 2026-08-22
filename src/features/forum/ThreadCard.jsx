import { Link } from 'react-router-dom'

function ThreadCard({ thread, categoryName, actions }) {
  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="card-body">
        <div className="flex items-start justify-between gap-2">
          <h2 className="card-title">
            <Link to={`/forum/${thread.id}`} className="link link-hover">
              {thread.title}
            </Link>
          </h2>
          {categoryName && (
            <span className="badge badge-outline shrink-0">{categoryName}</span>
          )}
        </div>
        <p className="text-base-content/70 line-clamp-2">{thread.body}</p>
        <div className="card-actions justify-end mt-2 gap-2">{actions}</div>
      </div>
    </div>
  )
}

export default ThreadCard