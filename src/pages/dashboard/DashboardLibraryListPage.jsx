import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchLibraryItemsThunk, deleteLibraryItemThunk } from '../../features/library/libraryThunks.js'
import LibraryCard from '../../features/library/LibraryCard.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

function DashboardLibraryListPage() {
  useDocumentTitle('Manage library')

  const dispatch = useAppDispatch()
  const { items, categories, listStatus, error } = useAppSelector((state) => state.library)

  useEffect(() => {
    dispatch(fetchLibraryItemsThunk({ page: 1, limit: 50 }))
  }, [dispatch])

  function handleDelete(id) {
    if (window.confirm('Delete this library item?')) {
      dispatch(deleteLibraryItemThunk(id))
    }
  }

  function categoryNameFor(id) {
    return categories.find((c) => c.id === id)?.name
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Manage library</h1>
        <Link to="/dashboard/library/new" className="btn btn-primary btn-sm">
          + New item
        </Link>
      </div>

      {listStatus === 'loading' && <Spinner label="Loading library items..." />}
      {listStatus === 'failed' && <div className="alert alert-error">Error: {error}</div>}
      {listStatus === 'succeeded' && items.length === 0 && (
        <EmptyState message="No library items yet." />
      )}

      {items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => (
            <LibraryCard
              key={item.id}
              item={item}
              categoryName={categoryNameFor(item.categoryId)}
              actions={
                <>
                  <Link to={`/dashboard/library/${item.id}/edit`} className="btn btn-sm btn-ghost">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-sm btn-error btn-outline"
                  >
                    Delete
                  </button>
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default DashboardLibraryListPage