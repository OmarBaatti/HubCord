import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchLibraryItemByIdThunk, updateLibraryItemThunk } from '../../features/library/libraryThunks.js'
import { clearCurrentItem } from '../../features/library/librarySlice.js'
import LibraryForm from '../../features/library/LibraryForm.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function DashboardLibraryEditPage() {
  useDocumentTitle('Edit library item')

  const { id } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { currentItem, detailStatus } = useAppSelector((state) => state.library)

  useEffect(() => {
    dispatch(fetchLibraryItemByIdThunk(id))
    return () => dispatch(clearCurrentItem())
  }, [dispatch, id])

  function handleSubmit(values) {
    dispatch(
      updateLibraryItemThunk({ id, item: { ...currentItem, ...values } }),
    ).then((result) => {
      if (updateLibraryItemThunk.fulfilled.match(result)) {
        navigate('/dashboard/library')
      }
    })
  }

  if (detailStatus === 'loading' || !currentItem) return <Spinner label="Loading item..." />

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit library item</h1>
      <LibraryForm
        initialValues={{
          title: currentItem.title,
          description: currentItem.description,
          resourceUrl: currentItem.resourceUrl,
          categoryId: String(currentItem.categoryId),
        }}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/dashboard/library')}
        submitLabel="Update"
      />
    </div>
  )
}

export default DashboardLibraryEditPage