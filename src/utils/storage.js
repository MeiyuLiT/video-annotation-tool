const STORAGE_KEY = 'video-annotation-tool-data';

function migrateAnnotation(annotation) {
  if (annotation.startTime != null && annotation.endTime != null) {
    return annotation;
  }
  if (annotation.timestamp != null) {
    const { timestamp, ...rest } = annotation;
    return { ...rest, startTime: timestamp, endTime: timestamp };
  }
  return annotation;
}

export function loadAnnotations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(migrateAnnotation);
  } catch {
    return [];
  }
}

export function saveAnnotations(annotations) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(annotations));
  } catch {
    // quota exceeded or private mode — fail silently
  }
}
