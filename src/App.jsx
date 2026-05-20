import { useState, useEffect, useCallback } from 'react';
import VideoPlayer from './components/VideoPlayer';
import AnnotationForm from './components/AnnotationForm';
import AnnotationList from './components/AnnotationList';
import SaveCsvDialog from './components/SaveCsvDialog';
import { roundTimestamp } from './utils/formatTime';
import { downloadCsv } from './utils/csvExport';
import { loadAnnotations, saveAnnotations } from './utils/storage';
import './App.css';

function createId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function App() {
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoName, setVideoName] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [annotations, setAnnotations] = useState(() => loadAnnotations());
  const [editingAnnotation, setEditingAnnotation] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  useEffect(() => {
    saveAnnotations(annotations);
  }, [annotations]);

  const handleVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (videoUrl) URL.revokeObjectURL(videoUrl);

    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setVideoName(file.name);
    setCurrentTime(0);
    setEditingAnnotation(null);
    e.target.value = '';
  };

  const handleTimeUpdate = useCallback((time) => {
    setCurrentTime(time);
  }, []);

  const handleSeek = useCallback((time) => {
    setCurrentTime(time);
  }, []);

  const handleJumpTo = useCallback((timestamp) => {
    setCurrentTime(timestamp);
  }, []);

  const handleSaveAnnotation = ({ id, note, category }) => {
    if (id) {
      setAnnotations((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, note, category } : a
        )
      );
      setEditingAnnotation(null);
      return;
    }

    const newAnnotation = {
      id: createId(),
      timestamp: roundTimestamp(currentTime),
      note,
      category,
    };

    setAnnotations((prev) => [...prev, newAnnotation]);
  };

  const handleEdit = (annotation) => {
    setEditingAnnotation(annotation);
  };

  const handleCancelEdit = () => {
    setEditingAnnotation(null);
  };

  const handleDelete = (id) => {
    setAnnotations((prev) => prev.filter((a) => a.id !== id));
    if (editingAnnotation?.id === id) setEditingAnnotation(null);
  };

  const handleDownloadCsv = () => {
    if (annotations.length === 0) return;
    setShowSaveDialog(true);
  };

  const handleConfirmDownload = (filename) => {
    const sorted = [...annotations].sort((a, b) => a.timestamp - b.timestamp);
    downloadCsv(sorted, filename);
    setShowSaveDialog(false);
  };

  const handleClearAnnotations = () => {
    if (annotations.length === 0) return;
    if (window.confirm('Delete all annotations? This cannot be undone.')) {
      setAnnotations([]);
      setEditingAnnotation(null);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Video Annotation Tool</h1>
        <p className="subtitle">
          Qualitative research and behavioral coding — annotate videos with timestamped notes.
        </p>
      </header>

      <main className="app-main">
        <section className="upload-section card">
          <label className="upload-label">
            <span className="upload-title">Upload video</span>
            <input
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="file-input"
            />
            <span className="btn btn-primary">Choose video file</span>
          </label>
          {videoName && (
            <p className="video-filename">
              Loaded: <strong>{videoName}</strong>
            </p>
          )}
        </section>

        {!videoUrl ? (
          <section className="placeholder card">
            <p>Upload a video to begin annotating.</p>
          </section>
        ) : (
          <>
            <VideoPlayer
              videoUrl={videoUrl}
              currentTime={currentTime}
              onTimeUpdate={handleTimeUpdate}
              onSeek={handleSeek}
            />

            <div className="workspace-grid">
              <div className="card">
                <AnnotationForm
                  key={editingAnnotation?.id ?? 'new'}
                  currentTime={currentTime}
                  onSave={handleSaveAnnotation}
                  editingAnnotation={editingAnnotation}
                  onCancelEdit={handleCancelEdit}
                />
              </div>

              <div className="card toolbar-card">
                <h2>Export</h2>
                <p className="form-hint">
                  {annotations.length} annotation{annotations.length !== 1 ? 's' : ''} saved
                  {annotations.length > 0 && ' (auto-saved to browser storage)'}
                </p>
                <div className="toolbar-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleDownloadCsv}
                    disabled={annotations.length === 0}
                  >
                    Download CSV
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleClearAnnotations}
                    disabled={annotations.length === 0}
                  >
                    Clear all
                  </button>
                </div>
              </div>
            </div>

            <AnnotationList
              annotations={annotations}
              filterCategory={filterCategory}
              onFilterChange={setFilterCategory}
              onJumpTo={handleJumpTo}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Frontend-only · Annotations stored in browser localStorage</p>
      </footer>

      {showSaveDialog && (
        <SaveCsvDialog
          videoName={videoName}
          onSave={handleConfirmDownload}
          onCancel={() => setShowSaveDialog(false)}
        />
      )}
    </div>
  );
}
