import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { createThreadThunk } from '../../features/forum/forumThunks.js'
import ThreadForm from '../../features/forum/ThreadForm.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function ForumNewThreadPage() {
  useDocumentTitle('New thread')

  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { user } = useAppSelector((state) => state.auth)

  function handleSubmit(values) {
    dispatch(createThreadThunk({ ...values, authorId: user.id })).then((result) => {
      if (createThreadThunk.fulfilled.match(result)) {
        navigate(`/forum/${result.payload.id}`)
      }
    })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">New thread</h1>
      <ThreadForm onSubmit={handleSubmit} onCancel={() => navigate('/forum')} />
    </div>
  )
}

export default ForumNewThreadPage