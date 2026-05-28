import { useRef, useState, useCallback, useEffect } from 'react';
import { formatTimestamp, roundTimestamp } from '../utils/formatTime';
import TimelineFlag from './TimelineFlag';

function timeToPercent(time, duration) {
  if (!duration || duration <= 0) return 0;
  return Math.max(0, Math.min(100, (time / duration) * 100));
}

export default function AnnotationTimeline({
  duration,
  currentTime,
  intervalStart,
  intervalEnd,
  onSeek,
  onIntervalStartChange,
  onIntervalEndChange,
}) {
  const trackRef = useRef(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const pointerSessionRef = useRef(null);

  const getTimeFromClientX = useCallback(
    (clientX) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || !duration) return 0;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      return ratio * duration;
    },
    [duration]
  );

  const selectionPhase =
    intervalStart == null ? 'start' : intervalEnd == null ? 'end' : null;
  const canSelectInterval = selectionPhase != null;
  const showFloatingLabel = isSelecting && canSelectInterval && duration > 0;
  const labelTime = showFloatingLabel ? currentTime : null;

  const highlightStart =
    intervalStart != null && intervalEnd != null
      ? Math.min(intervalStart, intervalEnd)
      : null;
  const highlightEnd =
    intervalStart != null && intervalEnd != null
      ? Math.max(intervalStart, intervalEnd)
      : null;

  const endPointerSession = useCallback(() => {
    const session = pointerSessionRef.current;
    if (!session) return;
    document.removeEventListener('mousemove', session.onMove);
    document.removeEventListener('mouseup', session.onUp);
    pointerSessionRef.current = null;
  }, []);

  useEffect(() => () => endPointerSession(), [endPointerSession]);

  const handleTrackMouseDown = (e) => {
    if (duration <= 0 || e.button !== 0) return;
    if (
      e.target.closest('.timeline-marker') ||
      e.target.closest('.timeline-floating-dialog')
    ) {
      return;
    }

    e.preventDefault();

    const updatePosition = (clientX) => {
      const time = getTimeFromClientX(clientX);
      if (canSelectInterval) {
        setIsSelecting(true);
      }
      onSeek(time);
    };

    updatePosition(e.clientX);

    const onMove = (ev) => {
      updatePosition(ev.clientX);
    };

    const onUp = (ev) => {
      const finalTime = getTimeFromClientX(ev.clientX);
      if (canSelectInterval) {
        setIsSelecting(true);
      }
      onSeek(finalTime);
      endPointerSession();
    };

    endPointerSession();
    pointerSessionRef.current = { onMove, onUp };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  const handleFloatingLabelClick = (e) => {
    e.stopPropagation();
    if (labelTime == null) return;
    const t = roundTimestamp(labelTime);
    if (intervalStart == null) {
      onIntervalStartChange(t);
    } else if (intervalEnd == null) {
      onIntervalEndChange(t);
    }
    setIsSelecting(false);
  };

  const handleMarkerClick = (type, e) => {
    e.stopPropagation();
    if (type === 'start') {
      onIntervalStartChange(null);
    } else {
      onIntervalEndChange(null);
    }
    setIsSelecting(false);
  };

  const disabled = duration <= 0;

  return (
    <div
      className={`annotation-timeline${disabled ? ' annotation-timeline--disabled' : ''}`}
    >
      <div
        ref={trackRef}
        className="timeline-track"
        onMouseDown={handleTrackMouseDown}
        role="slider"
        aria-label="Video timeline"
        aria-valuemin={0}
        aria-valuemax={duration || 0}
        aria-valuenow={currentTime}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (disabled) return;
          const step = e.shiftKey ? 5 : 1;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            onSeek(Math.min(duration, currentTime + step));
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            onSeek(Math.max(0, currentTime - step));
          }
        }}
      >
        {highlightStart != null && highlightEnd != null && (
          <div
            className="timeline-interval-highlight"
            style={{
              left: `${timeToPercent(highlightStart, duration)}%`,
              width: `${timeToPercent(highlightEnd, duration) - timeToPercent(highlightStart, duration)}%`,
            }}
          />
        )}

        <div
          className="timeline-playhead"
          style={{ left: `${timeToPercent(currentTime, duration)}%` }}
          aria-hidden
        />

        {intervalStart != null && (
          <button
            type="button"
            className="timeline-marker timeline-marker--start"
            style={{ left: `${timeToPercent(intervalStart, duration)}%` }}
            onClick={(e) => handleMarkerClick('start', e)}
            title="Click to remove start"
            aria-label={`Start at ${formatTimestamp(intervalStart)}. Click to remove.`}
          >
            <TimelineFlag variant="start" />
          </button>
        )}

        {intervalEnd != null && (
          <button
            type="button"
            className="timeline-marker timeline-marker--end"
            style={{ left: `${timeToPercent(intervalEnd, duration)}%` }}
            onClick={(e) => handleMarkerClick('end', e)}
            title="Click to remove end"
            aria-label={`End at ${formatTimestamp(intervalEnd)}. Click to remove.`}
          >
            <TimelineFlag variant="end" />
          </button>
        )}

        {showFloatingLabel && labelTime != null && selectionPhase && (
          <button
            type="button"
            className={`timeline-floating-dialog timeline-floating-dialog--${selectionPhase}`}
            style={{ left: `${timeToPercent(labelTime, duration)}%` }}
            onClick={handleFloatingLabelClick}
            title={`Set ${selectionPhase} at ${formatTimestamp(labelTime)}`}
          >
            <span className="timeline-floating-dialog__label">
              {selectionPhase === 'start' ? 'Start' : 'End'}
            </span>
            <span className="timeline-floating-dialog__time">
              {formatTimestamp(labelTime)}
            </span>
            <span className="timeline-floating-dialog__hint">Click to set</span>
          </button>
        )}
      </div>
    </div>
  );
}
