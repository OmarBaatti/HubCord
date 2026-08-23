import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { createLibraryItemThunk } from '../../features/library/libraryThunks.js'
import LibraryForm from '../../features/library/LibraryForm.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function DashboardLibraryCreatePage() {
  useDocumentTitle('New library item')

  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { user } = useAppSelector((state) => state.auth)

  function handleSubmit(values) {
    dispatch(createLibraryItemThunk({ ...values, authorId: user.id })).then((result) => {
      if (createLibraryItemThunk.fulfilled.match(result)) {
        navigate('/dashboard/library')
      }
    })
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">New library item</h1>
      <LibraryForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/dashboard/library')}
        submitLabel="Create"
      />
    </div>
  )
}

export default DashboardLibraryCreatePage