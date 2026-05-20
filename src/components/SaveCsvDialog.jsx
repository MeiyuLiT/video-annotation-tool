import { useState, useEffect, useRef } from 'react';
import { defaultCsvFilename, sanitizeCsvFilename } from '../utils/filename';

export default function SaveCsvDialog({ videoName, onSave, onCancel }) {
  const inputRef = useRef(null);
  const [filename, setFilename] = useState(() => defaultCsvFilename(videoName));

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(sanitizeCsvFilename(filename));
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onCancel();
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={handleBackdropClick}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-labelledby="save-csv-title"
        aria-modal="true"
      >
        <h2 id="save-csv-title">Save annotations as CSV</h2>
        <p className="modal-description">
          Save as <strong>{defaultCsvFilename(videoName)}</strong> — edit the
          file name below before downloading.
        </p>

        <form onSubmit={handleSubmit}>
          <label className="field">
            <span>File name</span>
            <input
              ref={inputRef}
              type="text"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              placeholder="video_name-annotations.csv"
              autoComplete="off"
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
