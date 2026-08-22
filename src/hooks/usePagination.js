import { useState, useMemo } from 'react'

export function usePagination(totalCount, pageSize = 6) {
  const [page, setPage] = useState(1)

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalCount / pageSize)),
    [totalCount, pageSize],
  )

  function resetPage() {
    setPage(1)
  }

  return { page, setPage, totalPages, resetPage }
}