# NACOSS Queens – Full Curriculum / Learning Trail

This folder is a **standalone e-learning curriculum** for the 12-week journey. It’s built to be:

- **Visual-first** – Icons and flow, minimal long text  
- **Clear** – One path, 12 nodes, “at a glance” per week  
- **Timeless** – Dark theme, gold accent, no trend-dependent gimmicks  
- **Linked** – Uses the same data as the main app (`../growth-journey.js`) and progress (`localStorage`)

## Contents

| File | Purpose |
|------|--------|
| `index.html` | Trail overview: 12-week path by month, click to open week |
| `week.html?w=1..12` | Single week: hero, 5-step flow, key points, video slot, takeaway, CTAs |
| `curriculum.css` | Design system (dark theme, path nodes, flow, key grid, video, CTAs) |
| `curriculum.js` | Renders trail path and week page from `getWeekData()` and progress |

## How to open

- From **Dashboard**: use the **“Full Curriculum – Learning Trail”** button (quick actions).  
- Direct: `public/curriculum/index.html` or `https://your-site.github.io/curriculum/` (if deployed).

## Flow per week

Each week page shows:

1. **Hero** – Week number, icon, title, one-liner (core idea).  
2. **Flow diagram** – Study → Watch → Activity → Reflect → Challenge (with icons).  
3. **At a glance** – 4 key items (study, movie, activity, badge) in a grid.  
4. **Miss Jennifer Explains** – Video block if `explainerVideoUrl` is set for that week in `../growth-journey.js`.  
5. **One takeaway** – Single line (emotional hook or core idea).  
6. **CTAs** – Do this week’s challenge, Full module, Prev/Next week.

## Data and progress

- **Content**: All titles, study, movie, activity, badge, core idea, emotional hook, and video URL come from `../growth-journey.js` via `getWeekData(w)`.  
- **Progress**: “Done” and “Next” on the trail use `localStorage` key `queensProgress` (same as the main app). No separate backend.

## Design notes

- Dark background (`#0a0e17`), gold accent (`#e8b923`), blue and mint for states.  
- Path nodes: current week = gold border; completed = green tint.  
- Mobile-first: path grid 2→3→4 columns; flow stacks on small screens.  
- No textbook-style long paragraphs; icons and short labels only where possible.

This curriculum is the **full learning trail** that replaces a long document or scattered videos with one clear, visual path.
