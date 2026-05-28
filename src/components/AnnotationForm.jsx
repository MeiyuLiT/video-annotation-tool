import { useState } from 'react';
import { PREDEFINED_CATEGORIES } from '../constants/categories';
import { formatTimestamp } from '../utils/formatTime';

export default function AnnotationForm({
  intervalStart,
  intervalEnd,
  intervalSelectionComplete,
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

  const formEnabled = isEditing || intervalSelectionComplete;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formEnabled) return;

    const trimmedNote = note.trim();
    if (!trimmedNote) return;

    onSave({
      id: editingAnnotation?.id,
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

  const renderTimeHint = () => {
    if (isEditing) {
      return (
        <>
          Editing interval:{' '}
          <strong>
            {formatTimestamp(editingAnnotation.startTime)} –{' '}
            {formatTimestamp(editingAnnotation.endTime)}
          </strong>
        </>
      );
    }

    if (intervalSelectionComplete) {
      return (
        <>
          Current time interval:{' '}
          <strong>
            {formatTimestamp(intervalStart)} – {formatTimestamp(intervalEnd)}
          </strong>
        </>
      );
    }

    if (intervalStart != null) {
      return (
        <>
          Select an <strong>end</strong> point on the timeline (start:{' '}
          <strong>{formatTimestamp(intervalStart)}</strong>)
        </>
      );
    }

    return (
      <>
        Select <strong>start</strong> and <strong>end</strong> points on the timeline to
        annotate an interval
      </>
    );
  };

  return (
    <form
      className={`annotation-form${formEnabled ? '' : ' annotation-form--disabled'}`}
      onSubmit={handleSubmit}
    >
      <h2>{isEditing ? 'Edit annotation' : 'New annotation'}</h2>

      <p className="form-hint">{renderTimeHint()}</p>

      <fieldset className="annotation-fields" disabled={!formEnabled}>
        <label className="field">
          <span>Note</span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Describe what happened during this interval..."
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
      </fieldset>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={!formEnabled}>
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
