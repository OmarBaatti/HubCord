function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center gap-2 py-8 justify-center text-base-content/60">
      <span className="loading loading-spinner" />
      <span>{label}</span>
    </div>
  )
}

export default Spinner