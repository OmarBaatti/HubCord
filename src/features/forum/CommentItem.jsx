import { useAppSelector } from '../../app/hooks.js'
import { selectUserById } from '../users/usersSlice.js'
import { formatDate } from '../../utils/formatDate.js'

function CommentItem({ comment, canDelete, onDelete }) {
  const author = useAppSelector((state) => selectUserById(state, comment.authorId))

  return (
    <div className="card bg-base-100 shadow-sm">
      <div className="card-body py-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-base-content/60">
            <div className="avatar">
              <div className="w-5 rounded-full">
                <img src={author.avatarUrl} alt={author.displayName} />
              </div>
            </div>
            <span className="font-medium text-base-content">{author.displayName}</span>
            <span>·</span>
            <span>{formatDate(comment.createdAt)}</span>
          </div>
          {canDelete && (
            <button onClick={onDelete} className="btn btn-xs btn-ghost text-error shrink-0">
              Delete
            </button>
          )}
        </div>
        <p className="text-sm mt-1">{comment.body}</p>
      </div>
    </div>
  )
}

export default CommentItem
