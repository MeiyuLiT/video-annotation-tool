import { formatTimestamp } from '../utils/formatTime';

export default function AnnotationList({
  annotations,
  filterCategory,
  onFilterChange,
  onJumpTo,
  onEdit,
  onDelete,
}) {
  const sorted = [...annotations].sort((a, b) => a.startTime - b.startTime);

  const filtered =
    filterCategory === 'all'
      ? sorted
      : sorted.filter((a) => a.category === filterCategory);

  const categoriesInUse = [
    'all',
    ...new Set(annotations.map((a) => a.category)),
  ];

  if (annotations.length === 0) {
    return (
      <section className="annotation-list-section">
        <h2>Annotations</h2>
        <p className="empty-state">
          No annotations yet. Select a start and end on the timeline, then add a note.
        </p>
      </section>
    );
  }

  return (
    <section className="annotation-list-section">
      <div className="list-header">
        <h2>Annotations ({filtered.length})</h2>
        <label className="filter-field">
          <span>Filter by category</span>
          <select
            value={filterCategory}
            onChange={(e) => onFilterChange(e.target.value)}
          >
            {categoriesInUse.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All categories' : cat}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No annotations match this filter.</p>
      ) : (
        <div className="table-wrap">
          <table className="annotation-table">
            <thead>
              <tr>
                <th>Interval</th>
                <th>Note</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((annotation) => (
                <tr
                  key={annotation.id}
                  className="annotation-row"
                  onClick={() => onJumpTo(annotation.startTime)}
                  title="Click to jump to the start of this interval"
                >
                  <td className="col-timestamp">
                    {formatTimestamp(annotation.startTime)} –{' '}
                    {formatTimestamp(annotation.endTime)}
                  </td>
                  <td className="col-note">{annotation.note}</td>
                  <td className="col-category">
                    <span className={`category-badge category-${annotation.category}`}>
                      {annotation.category}
                    </span>
                  </td>
                  <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="btn btn-small btn-secondary"
                      onClick={() => onEdit(annotation)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-small btn-danger"
                      onClick={() => onDelete(annotation.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
