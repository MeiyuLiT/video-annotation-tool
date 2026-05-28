/** Escape a CSV field per RFC 4180 */
function escapeCsvField(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/** Build CSV string from annotations */
export function annotationsToCsv(annotations, videoFile = '') {
  const header = 'video_file,start_time,end_time,note,category';
  const rows = annotations.map((a) =>
    [videoFile, a.startTime, a.endTime, a.note, a.category]
      .map(escapeCsvField)
      .join(',')
  );
  return [header, ...rows].join('\n');
}

/** Trigger browser download of annotations as CSV */
export function downloadCsv(annotations, filename = 'annotations.csv', videoFile = '') {
  const csv = annotationsToCsv(annotations, videoFile);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
