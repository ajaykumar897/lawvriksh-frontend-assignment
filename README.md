# Promage Dashboard — React (plain CSS)

## How to run

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5173`

## Tech
- React + Vite (v4 for Node16 compatibility)
- Plain CSS (responsive with media queries)
- Static mock data in `src/data/mock.js`

## UX laws applied
- **Fitts's Law** — primary actions (sidebar CTA, nav items) visually large and spaced.
- **Gestalt (proximity & similarity)** — cards group related info; consistent padding/rounded corners.
- **Hick's Law** — collapsed filters & minimal visible options.
- **Progressive disclosure** — overview cards first, details below.

## Notes
- Replace mocks with real API easily (fetch in a useEffect).
- Improve accessibility by adding ARIA labels and keyboard focus styles.
