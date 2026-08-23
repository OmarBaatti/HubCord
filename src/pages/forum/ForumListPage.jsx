import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchThreadsThunk, deleteThreadThunk } from '../../features/forum/forumThunks.js'
import { fetchCategoriesThunk } from '../../features/library/libraryThunks.js'
import { usePagination } from '../../hooks/usePagination.js'
import { useDebounce } from '../../hooks/useDebounce.js'
import LibraryFilterBar from '../../features/library/LibraryFilterBar.jsx'
import ThreadCard from '../../features/forum/ThreadCard.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

const PAGE_SIZE = 6

function ForumListPage() {
  useDocumentTitle('Forum')

  const dispatch = useAppDispatch()
  const { threads, totalCount, listStatus, error } = useAppSelector((state) => state.forum)
  const { categories } = useAppSelector((state) => state.library)
  const { isAuthenticated, user, role } = useAppSelector((state) => state.auth)

  const [categoryId, setCategoryId] = useState('')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 400)
  const { page, setPage, totalPages, resetPage } = usePagination(totalCount, PAGE_SIZE)

  useEffect(() => {
    dispatch(fetchCategoriesThunk())
  }, [dispatch])

  useEffect(() => {
    dispatch(
      fetchThreadsThunk({
        categoryId: categoryId || undefined,
        search: debouncedSearch || undefined,
        page,
      }),
    )
  }, [dispatch, categoryId, debouncedSearch, page])

  function handleCategoryChange(value) {
    setCategoryId(value)
    resetPage()
  }

  function handleSearchChange(value) {
    setSearch(value)
    resetPage()
  }

  function handleDelete(id) {
    if (window.confirm('Delete this thread?')) {
      dispatch(deleteThreadThunk(id))
    }
  }

  function categoryNameFor(id) {
    return categories.find((c) => c.id === id)?.name
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Forum</h1>
        {isAuthenticated && (
          <Link to="/forum/new" className="btn btn-primary btn-sm">
            + New thread
          </Link>
        )}
      </div>

      <LibraryFilterBar
        categories={categories}
        categoryId={categoryId}
        onCategoryChange={handleCategoryChange}
        searchValue={search}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search threads..."
      />

      {listStatus === 'loading' && <Spinner label="Loading threads..." />}
      {listStatus === 'failed' && <div className="alert alert-error">Error: {error}</div>}
      {listStatus === 'succeeded' && threads.length === 0 && (
        <EmptyState message="No threads match your filters." />
      )}

      {threads.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {threads.map((thread) => {
            const canManage = role === 'staff' || user?.id === thread.authorId
            return (
              <ThreadCard
                key={thread.id}
                thread={thread}
                categoryName={categoryNameFor(thread.categoryId)}
                actions={
                  canManage && (
                    <>
                      <Link to={`/forum/${thread.id}/edit`} className="btn btn-sm btn-ghost">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(thread.id)}
                        className="btn btn-sm btn-error btn-outline"
                      >
                        Delete
                      </button>
                    </>
                  )
                }
              />
            )
          })}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  )
}

export default ForumListPage