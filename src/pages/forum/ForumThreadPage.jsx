import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import {
  fetchThreadByIdThunk,
  fetchCommentsThunk,
  createCommentThunk,
  deleteCommentThunk,
  deleteThreadThunk,
} from '../../features/forum/forumThunks.js'
import { clearCurrentThread } from '../../features/forum/forumSlice.js'
import CommentForm from '../../features/forum/CommentForm.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'

function ForumThreadPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const { currentThread, comments, detailStatus, commentsStatus, error } = useAppSelector(
    (state) => state.forum,
  )
  const { user, role, isAuthenticated } = useAppSelector((state) => state.auth)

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
  if (!currentThread) return null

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
            <div key={comment.id} className="card bg-base-100 shadow-sm">
              <div className="card-body py-3 flex-row items-start justify-between">
                <p className="text-sm">{comment.body}</p>
                {canDeleteComment && (
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className="btn btn-xs btn-ghost text-error shrink-0"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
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