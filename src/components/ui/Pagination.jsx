function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <div className="join flex justify-center mt-6">
      <button
        className="join-item btn"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        «
      </button>
      <button className="join-item btn pointer-events-none">
        Page {page} of {totalPages}
      </button>
      <button
        className="join-item btn"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        »
      </button>
    </div>
  )
}

export default Pagination