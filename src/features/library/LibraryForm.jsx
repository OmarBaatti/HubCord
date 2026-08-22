import { useState, useEffect } from 'react'
import { useAppSelector } from '../../app/hooks.js'
import { isRequired, hasMinLength, isValidUrl } from '../../utils/validators.js'

const emptyForm = { title: '', description: '', resourceUrl: '', categoryId: '' }

function LibraryForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save' }) {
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
    else if (!hasMinLength(formValues.title, 3))
      newErrors.title = 'Title must be at least 3 characters.'

    if (!isRequired(formValues.description))
      newErrors.description = 'Description is required.'

    if (!isRequired(formValues.resourceUrl))
      newErrors.resourceUrl = 'Resource URL is required.'
    else if (!isValidUrl(formValues.resourceUrl.trim()))
      newErrors.resourceUrl = 'Must be a valid URL (e.g. https://example.com).'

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
          type="text"
          value={formValues.title}
          onChange={handleChange}
          className={`input input-bordered ${errors.title ? 'input-error' : ''}`}
        />
        {errors.title && <p className="text-error text-sm mt-1">{errors.title}</p>}
      </div>

      <div className="form-control">
        <label htmlFor="description" className="label">
          <span className="label-text">Description</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formValues.description}
          onChange={handleChange}
          className={`textarea textarea-bordered ${errors.description ? 'textarea-error' : ''}`}
        />
        {errors.description && (
          <p className="text-error text-sm mt-1">{errors.description}</p>
        )}
      </div>

      <div className="form-control">
        <label htmlFor="resourceUrl" className="label">
          <span className="label-text">Resource URL</span>
        </label>
        <input
          id="resourceUrl"
          name="resourceUrl"
          type="text"
          value={formValues.resourceUrl}
          onChange={handleChange}
          className={`input input-bordered ${errors.resourceUrl ? 'input-error' : ''}`}
        />
        {errors.resourceUrl && (
          <p className="text-error text-sm mt-1">{errors.resourceUrl}</p>
        )}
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

export default LibraryForm