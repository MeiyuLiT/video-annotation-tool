/** Default export name: video_file_name-annotations.csv */
export function defaultCsvFilename(videoName) {
  const base = videoName
    ? videoName.replace(/\.[^.]+$/, '')
    : 'annotations';
  return `${base}-annotations.csv`;
}

/** Ensure filename ends with .csv and strip unsafe characters */
export function sanitizeCsvFilename(name) {
  let cleaned = (name ?? '').trim().replace(/[/\\?%*:|"<>]/g, '-');
  if (!cleaned) cleaned = 'annotations.csv';
  if (!cleaned.toLowerCase().endsWith('.csv')) {
    cleaned = `${cleaned}.csv`;
  }
  return cleaned;
}
