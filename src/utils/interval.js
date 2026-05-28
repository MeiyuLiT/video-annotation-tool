/** Normalize start/end so start <= end */
export function normalizeInterval(start, end) {
  if (start == null || end == null) return { startTime: start, endTime: end };
  return {
    startTime: Math.min(start, end),
    endTime: Math.max(start, end),
  };
}

export function isIntervalComplete(start, end) {
  return start != null && end != null;
}
