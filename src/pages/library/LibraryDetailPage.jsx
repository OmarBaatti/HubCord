import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchLibraryItemByIdThunk } from '../../features/library/libraryThunks.js'
import { clearCurrentItem } from '../../features/library/librarySlice.js'
import Spinner from '../../components/ui/Spinner.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function LibraryDetailPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const { currentItem, categories, detailStatus, error } = useAppSelector((state) => state.library)
  useDocumentTitle(currentItem?.title || 'Library')

  useEffect(() => {
    dispatch(fetchLibraryItemByIdThunk(id))
    return () => dispatch(clearCurrentItem())
  }, [dispatch, id])

  if (detailStatus === 'loading') return <Spinner label="Loading item..." />
  if (detailStatus === 'failed')
    return (
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="alert alert-error">Error: {error}</div>
      </div>
    )
  if (!currentItem) return null

  const categoryName = categories.find((c) => c.id === currentItem.categoryId)?.name

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link to="/library" className="link link-hover text-sm text-base-content/60">
        ← Back to library
      </Link>

      <div className="card bg-base-100 shadow-sm mt-4">
        <div className="card-body">
          <div className="flex items-start justify-between gap-2">
            <h1 className="card-title text-2xl">{currentItem.title}</h1>
            {categoryName && <span className="badge badge-outline">{categoryName}</span>}
          </div>
          <p className="text-base-content/70 mt-2">{currentItem.description}</p>
          <div className="card-actions mt-4">
            <a
              href={currentItem.resourceUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Open resource
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LibraryDetailPage