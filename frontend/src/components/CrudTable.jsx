const formatCellValue = (value) => {
  if (typeof value === 'boolean') {
    return <span className={value ? 'status-pill success' : 'status-pill muted'}>{value ? 'Yes' : 'No'}</span>
  }

  if (typeof value === 'string' && ['new', 'contacted', 'quoted', 'booked', 'closed', 'sample_sent', 'active'].includes(value)) {
    return <span className="status-pill">{value.replace(/_/g, ' ')}</span>
  }

  if (value === null || value === undefined || value === '') return '—'
  return value
}

export default function CrudTable({ columns, rows, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="crud-table">
        <thead>
          <tr>
            {columns.map((column) => <th key={column.key}>{column.label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} data-label={column.label}>
                  {formatCellValue(row[column.key])}
                </td>
              ))}
              <td data-label="Actions">
                <div className="table-actions">
                  <button className="ghost-button" onClick={() => onEdit(row)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(row.id)}>Delete</button>
                </div>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length + 1}>
                <div className="empty-state">No records yet. Add the first one using the form above.</div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
