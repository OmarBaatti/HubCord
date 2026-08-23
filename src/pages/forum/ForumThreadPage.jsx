import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { selectUserById } from '../../features/users/usersSlice.js'
import {
  fetchThreadByIdThunk,
  fetchCommentsThunk,
  createCommentThunk,
  deleteCommentThunk,
  deleteThreadThunk,
} from '../../features/forum/forumThunks.js'
import { clearCurrentThread } from '../../features/forum/forumSlice.js'
import CommentForm from '../../features/forum/CommentForm.jsx'
import CommentItem from '../../features/forum/CommentItem.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { formatDate } from '../../utils/formatDate.js'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function ForumThreadPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const { currentThread, comments, detailStatus, commentsStatus, error } = useAppSelector(
    (state) => state.forum,
  )
  const { user, role, isAuthenticated } = useAppSelector((state) => state.auth)
  const threadAuthor = useAppSelector((state) =>
    currentThread ? selectUserById(state, currentThread.authorId) : null,
  )

  useDocumentTitle(currentThread?.title || 'Forum')

  useEffect(() => {
    dispatch(fetchThreadByIdThunk(id))
    dispatch(fetchCommentsThunk(id))
    return () => dispatch(clearCurrentThread())
  }, [dispatch, id])

  function handleAddComment(body) {
    dispatch(createCommentThunk({ threadId: id, body, authorId: user.id }))
  }

  function handleDeleteComment(commentId) {
    dispatch(deleteCommentThunk(commentId))
  }

  function handleDeleteThread() {
    if (window.confirm('Delete this thread?')) {
      dispatch(deleteThreadThunk(id)).then(() => navigate('/forum'))
    }
  }

  if (detailStatus === 'loading') return <Spinner label="Loading thread..." />
  if (detailStatus === 'failed')
    return (
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="alert alert-error">Error: {error}</div>
      </div>
    )
  if (!currentThread || !threadAuthor) return null

  const canManageThread = role === 'staff' || user?.id === currentThread.authorId

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link to="/forum" className="link link-hover text-sm text-base-content/60">
        ← Back to forum
      </Link>

      <div className="card bg-base-100 shadow-sm mt-4">
        <div className="card-body">
          <h1 className="card-title text-2xl">{currentThread.title}</h1>
          <p className="text-base-content/70 mt-2 whitespace-pre-wrap">{currentThread.body}</p>

          <div className="flex items-center gap-2 mt-2 text-sm text-base-content/60">
            <div className="avatar">
              <div className="w-6 rounded-full">
                <img src={threadAuthor.avatarUrl} alt={threadAuthor.displayName} />
              </div>
            </div>
            <span>{threadAuthor.displayName}</span>
            <span>·</span>
            <span>{formatDate(currentThread.createdAt)}</span>
          </div>

          {canManageThread && (
            <div className="card-actions mt-4">
              <Link to={`/forum/${id}/edit`} className="btn btn-sm btn-ghost">
                Edit thread
              </Link>
              <button onClick={handleDeleteThread} className="btn btn-sm btn-error btn-outline">
                Delete thread
              </button>
            </div>
          )}
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-8 mb-4">Comments</h2>

      {commentsStatus === 'loading' && <Spinner label="Loading comments..." />}
      {commentsStatus === 'succeeded' && comments.length === 0 && (
        <EmptyState message="No comments yet — be the first to reply." />
      )}

      <div className="space-y-3">
        {comments.map((comment) => {
          const canDeleteComment = role === 'staff' || user?.id === comment.authorId
          return (
            <CommentItem
              key={comment.id}
              comment={comment}
              canDelete={canDeleteComment}
              onDelete={() => handleDeleteComment(comment.id)}
            />
          )
        })}
      </div>

      {isAuthenticated ? (
        <CommentForm onSubmit={handleAddComment} />
      ) : (
        <p className="text-sm text-base-content/60 mt-4">
          <Link to="/login" className="link">
            Log in
          </Link>{' '}
          to leave a comment.
        </p>
      )}
    </div>
  )
}

export default ForumThreadPage
