import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchThreadByIdThunk, updateThreadThunk } from '../../features/forum/forumThunks.js'
import { clearCurrentThread } from '../../features/forum/forumSlice.js'
import ThreadForm from '../../features/forum/ThreadForm.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function ForumEditThreadPage() {
  useDocumentTitle('Edit thread')

  const { id } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { currentThread, detailStatus } = useAppSelector((state) => state.forum)
  const { user, role } = useAppSelector((state) => state.auth)

  useEffect(() => {
    dispatch(fetchThreadByIdThunk(id))
    return () => dispatch(clearCurrentThread())
  }, [dispatch, id])

  useEffect(() => {
    if (currentThread && role !== 'staff' && currentThread.authorId !== user?.id) {
      navigate(`/forum/${id}`, { replace: true })
    }
  }, [currentThread, role, user, id, navigate])

  function handleSubmit(values) {
    dispatch(
      updateThreadThunk({ id, thread: { ...currentThread, ...values } }),
    ).then((result) => {
      if (updateThreadThunk.fulfilled.match(result)) {
        navigate(`/forum/${id}`)
      }
    })
  }

  if (detailStatus === 'loading' || !currentThread) return <Spinner label="Loading thread..." />

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Edit thread</h1>
      <ThreadForm
        initialValues={{
          title: currentThread.title,
          body: currentThread.body,
          categoryId: String(currentThread.categoryId),
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/forum/${id}`)}
        submitLabel="Update"
      />
    </div>
  )
}

export default ForumEditThreadPage