import { useState } from 'react';
import { PREDEFINED_CATEGORIES } from '../constants/categories';
import { formatTimestamp } from '../utils/formatTime';

export default function AnnotationForm({
  currentTime,
  onSave,
  editingAnnotation,
  onCancelEdit,
}) {
  const isEditing = Boolean(editingAnnotation);
  const isPredefined =
    !editingAnnotation ||
    PREDEFINED_CATEGORIES.includes(editingAnnotation.category);

  const [note, setNote] = useState(editingAnnotation?.note ?? '');
  const [category, setCategory] = useState(
    isPredefined && editingAnnotation
      ? editingAnnotation.category
      : PREDEFINED_CATEGORIES[0]
  );
  const [customCategory, setCustomCategory] = useState(
    isEditing && !isPredefined ? editingAnnotation.category : ''
  );
  const [useCustom, setUseCustom] = useState(isEditing && !isPredefined);

  const resolvedCategory = useCustom
    ? customCategory.trim() || 'other'
    : category;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedNote = note.trim();
    if (!trimmedNote) return;

    onSave({
      id: editingAnnotation?.id,
      timestamp: editingAnnotation?.timestamp ?? currentTime,
      note: trimmedNote,
      category: resolvedCategory,
    });

    if (!isEditing) {
      setNote('');
      setCustomCategory('');
    }
  };

  const handleCancel = () => {
    setNote('');
    setCategory(PREDEFINED_CATEGORIES[0]);
    setCustomCategory('');
    setUseCustom(false);
    onCancelEdit?.();
  };

  return (
    <form className="annotation-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit annotation' : 'New annotation'}</h2>

      <p className="form-hint">
        {isEditing ? (
          <>Editing at <strong>{formatTimestamp(editingAnnotation.timestamp)}</strong></>
        ) : (
          <>Current time: <strong>{formatTimestamp(currentTime)}</strong></>
        )}
      </p>

      <label className="field">
        <span>Note</span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="(Optional) Describe what happened at this moment..."
          rows={3}
          required
        />
      </label>

      <label className="field">
        <span>Category</span>
        {!useCustom ? (
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {PREDEFINED_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            placeholder="Custom category"
          />
        )}
      </label>

      <label className="checkbox-field">
        <input
          type="checkbox"
          checked={useCustom}
          onChange={(e) => setUseCustom(e.target.checked)}
        />
        Use custom category
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update annotation' : 'Save annotation'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
