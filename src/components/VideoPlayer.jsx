import { useRef, useState, useEffect } from 'react';
import { formatTimestamp } from '../utils/formatTime';
import AnnotationTimeline from './AnnotationTimeline';

export default function VideoPlayer({
  videoUrl,
  currentTime,
  intervalStart,
  intervalEnd,
  onTimeUpdate,
  onSeek,
  onIntervalStartChange,
  onIntervalEndChange,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [displayTime, setDisplayTime] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || Math.abs(video.currentTime - currentTime) < 0.05) return;
    video.currentTime = currentTime;
  }, [currentTime]);

  const handleLoadedMetadata = () => {
    setDuration(videoRef.current?.duration ?? 0);
  };

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    setDisplayTime(t);
    onTimeUpdate(t);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
    setDisplayTime(time);
    onSeek(time);
  };

  const handleEnded = () => setIsPlaying(false);

  if (!videoUrl) return null;

  return (
    <section className="video-section">
      <video
        ref={videoRef}
        src={videoUrl}
        className="video-element"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="video-controls">
        <button type="button" className="btn btn-control" onClick={togglePlay}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <div className="progress-wrap">
          <AnnotationTimeline
            duration={duration}
            currentTime={displayTime}
            intervalStart={intervalStart}
            intervalEnd={intervalEnd}
            onSeek={handleSeek}
            onIntervalStartChange={onIntervalStartChange}
            onIntervalEndChange={onIntervalEndChange}
          />
        </div>

        <span className="timestamp-display" aria-live="polite">
          {formatTimestamp(displayTime)}
          {duration > 0 && (
            <span className="timestamp-duration"> / {formatTimestamp(duration)}</span>
          )}
        </span>
      </div>
    </section>
  );
}
