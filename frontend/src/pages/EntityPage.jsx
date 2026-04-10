import { useEffect, useState } from 'react'
import CrudTable from '../components/CrudTable'
import EntityForm from '../components/EntityForm'
import { api } from '../api/client'

export default function EntityPage({ title, endpoint, description, columns, fields }) {
  const [rows, setRows] = useState([])
  const [editing, setEditing] = useState(null)

  const loadRows = async () => {
    const { data } = await api.get(`/${endpoint}/`)
    setRows(data)
  }

  useEffect(() => {
    loadRows()
  }, [endpoint])

  const handleSubmit = async (payload) => {
    if (editing?.id) {
      await api.put(`/${endpoint}/${editing.id}/`, payload)
    } else {
      await api.post(`/${endpoint}/`, payload)
    }
    setEditing(null)
    loadRows()
  }

  const handleDelete = async (id) => {
    await api.delete(`/${endpoint}/${id}/`)
    loadRows()
  }

  return (
    <section className="entity-page">
      <div className="section-header entity-page-header">
        <div>
          <span className="section-kicker">Operations module</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="entity-header-side">
          <span className="status-pill muted">{rows.length} records</span>
          {editing ? <button className="secondary-button" onClick={() => setEditing(null)}>Cancel edit</button> : null}
        </div>
      </div>
      <EntityForm key={editing?.id || 'new'} fields={fields} initialValues={editing} submitLabel={editing ? 'Update' : 'Create'} onSubmit={handleSubmit} />
      <CrudTable columns={columns} rows={rows} onEdit={setEditing} onDelete={handleDelete} />
    </section>
  )
}
