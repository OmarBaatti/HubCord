import { useState } from 'react'
import { isRequired } from '../../utils/validators.js'

function CommentForm({ onSubmit }) {
  const [body, setBody] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!isRequired(body)) {
      setError('Comment cannot be empty.')
      return
    }
    onSubmit(body.trim())
    setBody('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write a comment..."
        className={`textarea textarea-bordered w-full ${error ? 'textarea-error' : ''}`}
      />
      {error && <p className="text-error text-sm mt-1">{error}</p>}
      <button type="submit" className="btn btn-primary btn-sm mt-2">
        Comment
      </button>
    </form>
  )
}

export default CommentForm