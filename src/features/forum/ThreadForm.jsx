import { useState, useEffect } from 'react'
import { useAppSelector } from '../../app/hooks.js'
import { isRequired, hasMinLength } from '../../utils/validators.js'

const emptyForm = { title: '', body: '', categoryId: '' }

function ThreadForm({ initialValues, onSubmit, onCancel, submitLabel = 'Post thread' }) {
  const { categories } = useAppSelector((state) => state.library)
  const [formValues, setFormValues] = useState(initialValues || emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setFormValues(initialValues || emptyForm)
    setErrors({})
  }, [initialValues])

  function handleChange(e) {
    const { name, value } = e.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const newErrors = {}
    if (!isRequired(formValues.title)) newErrors.title = 'Title is required.'
    else if (!hasMinLength(formValues.title, 5))
      newErrors.title = 'Title must be at least 5 characters.'

    if (!isRequired(formValues.body)) newErrors.body = 'Message body is required.'
    else if (!hasMinLength(formValues.body, 10))
      newErrors.body = 'Body must be at least 10 characters.'

    if (!formValues.categoryId) newErrors.categoryId = 'Please select a category.'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...formValues, categoryId: Number(formValues.categoryId) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <div className="form-control">
        <label htmlFor="title" className="label">
          <span className="label-text">Title</span>
        </label>
        <input
          id="title"
          name="title"
          value={formValues.title}
          onChange={handleChange}
          className={`input input-bordered ${errors.title ? 'input-error' : ''}`}
        />
        {errors.title && <p className="text-error text-sm mt-1">{errors.title}</p>}
      </div>

      <div className="form-control">
        <label htmlFor="body" className="label">
          <span className="label-text">Message</span>
        </label>
        <textarea
          id="body"
          name="body"
          value={formValues.body}
          onChange={handleChange}
          className={`textarea textarea-bordered ${errors.body ? 'textarea-error' : ''}`}
        />
        {errors.body && <p className="text-error text-sm mt-1">{errors.body}</p>}
      </div>

      <div className="form-control">
        <label htmlFor="categoryId" className="label">
          <span className="label-text">Category</span>
        </label>
        <select
          id="categoryId"
          name="categoryId"
          value={formValues.categoryId}
          onChange={handleChange}
          className={`select select-bordered ${errors.categoryId ? 'select-error' : ''}`}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p className="text-error text-sm mt-1">{errors.categoryId}</p>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-ghost">
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default ThreadForm