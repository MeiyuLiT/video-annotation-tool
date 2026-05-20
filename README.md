# Video Annotation Tool

A lightweight, frontend-only web app for qualitative research and behavioral coding. Upload a video, annotate moments with timestamped notes and categories, then export your coding sheet as CSV.

## Features

- **Video upload** — load any local video file in the browser
- **Playback controls** — play, pause, seek via draggable progress bar, live timestamp display
- **Annotations** — save notes tied to the current timestamp with a category label
- **Annotation list** — sortable table; click a row to jump the video to that moment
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
    AnnotationForm.jsx    # Note + category input
    AnnotationList.jsx    # Table with filter, edit, delete
  utils/
    formatTime.js         # Timestamp formatting
    csvExport.js          # CSV generation and download
    storage.js            # localStorage helpers
  constants/
    categories.js         # Predefined category options
```

## CSV format

Exported files use three columns: `timestamp`, `note`, `category`. Timestamps are stored as seconds with two decimal places (e.g. `12.53`). Notes containing commas or quotes are quoted per RFC 4180.

## Tech stack

- React 19
- Vite 8
- No backend — all processing runs in the browser
