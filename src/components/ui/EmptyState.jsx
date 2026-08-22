function EmptyState({ message = 'Nothing here yet.', action }) {
  return (
    <div className="text-center py-12 text-base-content/60">
      <p>{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState