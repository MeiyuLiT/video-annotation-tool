/** Format seconds as M:SS.mm (e.g. 12.53 → "0:12.53") */
export function formatTimestamp(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00.00';
  const mins = Math.floor(seconds / 60);
  const secs = (seconds % 60).toFixed(2).padStart(mins > 0 ? 5 : 4, '0');
  return `${mins}:${secs}`;
}

/** Round to 2 decimal places for storage and CSV */
export function roundTimestamp(seconds) {
  return Math.round(seconds * 100) / 100;
}
