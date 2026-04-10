import { useMemo, useState } from 'react'
import { formatPhone, validateField } from '../utils/validation'

export default function EntityForm({ fields, initialValues, onSubmit, submitLabel = 'Save' }) {
  const startingValues = useMemo(() => {
    const base = {}
    fields.forEach((field) => {
      base[field.name] = initialValues?.[field.name] ?? field.defaultValue ?? (field.type === 'checkbox' ? false : '')
    })
    return base
  }, [fields, initialValues])

  const [form, setForm] = useState(startingValues)
  const [errors, setErrors] = useState({})

  const handleChange = (field, rawValue) => {
    const nextValue = field.type === 'checkbox'
      ? rawValue
      : field.name.toLowerCase().includes('phone')
        ? formatPhone(rawValue)
        : rawValue

    setForm((prev) => ({ ...prev, [field.name]: nextValue }))
    setErrors((prev) => ({ ...prev, [field.name]: validateField(field.name, nextValue) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    fields.forEach((field) => {
      nextErrors[field.name] = validateField(field.name, form[field.name])
    })
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return
    onSubmit(form)
  }

  return (
    <form className="entity-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div>
          <span className="section-kicker">Record editor</span>
          <h3>{submitLabel === 'Update' ? 'Update existing record' : 'Create a new record'}</h3>
        </div>
        <p>Every form is responsive, validated, and ready for quick ops work on mobile or desktop.</p>
      </div>

      <div className="form-grid">
        {fields.map((field) => (
          <label key={field.name} className={field.type === 'textarea' ? 'field field-wide' : 'field'}>
            {field.type === 'checkbox' ? (
              <div className="checkbox-row">
                <input
                  type="checkbox"
                  checked={Boolean(form[field.name])}
                  onChange={(e) => handleChange(field, e.target.checked)}
                />
                <span>{field.label}</span>
              </div>
            ) : (
              <>
                <span>{field.label}</span>
                {field.type === 'textarea' ? (
                  <textarea
                    value={form[field.name]}
                    placeholder={field.placeholder || ''}
                    onChange={(e) => handleChange(field, e.target.value)}
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={form[field.name]}
                    placeholder={field.placeholder || ''}
                    onChange={(e) => handleChange(field, e.target.value)}
                  />
                )}
              </>
            )}
            {errors[field.name] ? <small className="error">{errors[field.name]}</small> : null}
          </label>
        ))}
      </div>

      <div className="form-actions">
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  )
}
