# Video Annotation Tool

A lightweight, frontend-only web app for qualitative research and behavioral coding. Upload a video, select time intervals on the timeline, annotate them with notes and categories, then export your coding sheet as CSV.

## Features

- **Video upload** — load any local video file in the browser
- **Interval timeline** — hover to place Start/End markers, highlighted segment between them, click markers to remove
- **Playback controls** — play, pause, seek on the timeline, live timestamp display
- **Annotations** — save notes tied to a start–end interval with a category label (form unlocks after both markers are set)
- **Annotation list** — sortable table; click a row to jump the video to the interval start
- **CSV export** — download annotations with proper escaping for commas and quotes
- **Edit & delete** — update or remove individual annotations
- **Predefined categories** — dropdown with common coding labels (or custom category)
- **Auto-save** — annotations persist in `localStorage` across page reloads
- **Filter** — narrow the list by category

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                 # Main state and layout
  components/
    VideoPlayer.jsx       # Video element and controls
    AnnotationTimeline.jsx # Interval selection on the timeline
    AnnotationForm.jsx    # Note + category input
    AnnotationList.jsx    # Table with filter, edit, delete
  utils/
    formatTime.js         # Timestamp formatting
    interval.js           # Interval normalization helpers
    csvExport.js          # CSV generation and download
    storage.js            # localStorage helpers
  constants/
    categories.js         # Predefined category options
```

## CSV format

Exported files use five columns: `video_file`, `start_time`, `end_time`, `note`, `category`. `video_file` is the uploaded video’s filename. Times are stored as seconds with two decimal places (e.g. `12.53`). Notes containing commas or quotes are quoted per RFC 4180.

## Tech stack

- React 19
- Vite 8
- No backend — all processing runs in the browser
