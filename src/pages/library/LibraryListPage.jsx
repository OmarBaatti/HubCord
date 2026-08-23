import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks.js'
import { fetchLibraryItemsThunk, fetchCategoriesThunk } from '../../features/library/libraryThunks.js'
import { usePagination } from '../../hooks/usePagination.js'
import { useDebounce } from '../../hooks/useDebounce.js'
import LibraryFilterBar from '../../features/library/LibraryFilterBar.jsx'
import LibraryCard from '../../features/library/LibraryCard.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js'

const PAGE_SIZE = 6

function LibraryListPage() {
  useDocumentTitle('Library')

  const dispatch = useAppDispatch()
  const { items, totalCount, categories, listStatus, error } = useAppSelector(
    (state) => state.library,
  )

  const [categoryId, setCategoryId] = useState('')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 400)
  const { page, setPage, totalPages, resetPage } = usePagination(totalCount, PAGE_SIZE)

  useEffect(() => {
    dispatch(fetchCategoriesThunk())
  }, [dispatch])

  useEffect(() => {
    dispatch(
      fetchLibraryItemsThunk({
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

  function categoryNameFor(id) {
    return categories.find((c) => c.id === id)?.name
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Library</h1>

      <LibraryFilterBar
        categories={categories}
        categoryId={categoryId}
        onCategoryChange={handleCategoryChange}
        searchValue={search}
        onSearchChange={handleSearchChange}
      />

      {listStatus === 'loading' && <Spinner label="Loading library items..." />}
      {listStatus === 'failed' && (
        <div className="alert alert-error">Error: {error}</div>
      )}
      {listStatus === 'succeeded' && items.length === 0 && (
        <EmptyState message="No library items match your filters." />
      )}

      {items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <LibraryCard
              key={item.id}
              item={item}
              categoryName={categoryNameFor(item.categoryId)}
            />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  )
}

export default LibraryListPage