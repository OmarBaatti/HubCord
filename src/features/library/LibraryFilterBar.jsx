function LibraryFilterBar({
  categories,
  categoryId,
  onCategoryChange,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search by title...',
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <input
        type="text"
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        className="input input-bordered w-full sm:max-w-xs"
      />
      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="select select-bordered w-full sm:max-w-xs"
      >
        <option value="">All categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LibraryFilterBar