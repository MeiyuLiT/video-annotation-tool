/** Pin-style flag icon for timeline start (green) / end (red) markers */
export default function TimelineFlag({ variant = 'start', className = '' }) {
  const isStart = variant === 'start';
  const flagColor = isStart ? 'var(--flag-start)' : 'var(--flag-end)';
  const poleColor = isStart ? 'var(--flag-start-pole)' : 'var(--flag-end-pole)';

  return (
    <svg
      className={`timeline-flag timeline-flag--${variant} ${className}`.trim()}
      viewBox="0 0 18 22"
      width="18"
      height="22"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="3"
        y1="2"
        x2="3"
        y2="20"
        stroke={poleColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path fill={flagColor} d="M4.5 3.5 L15.5 7 L4.5 10.5 Z" />
    </svg>
  );
}
