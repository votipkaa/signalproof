# SignalProof MVP

Static MVP website for a proctored, high-rigor exam platform designed to signal subject mastery without a traditional undergraduate degree.

## What is implemented

- Bold single-page marketing + product layout
- Six exam tracks:
  - Computer Science
  - Accounting
  - Finance
  - Artificial Intelligence
  - Engineering (civil/mechanical/electrical emphasis)
  - Physics
- For each track:
  - Prerequisite skills and prep expectations
  - Free/open prerequisite prep resources
  - 4 free/open core textbooks
  - 12 supporting papers/resources
  - Exam blueprint and weighting
  - Difficulty, passing policy, prep hours, and launch fee
- Full assessment assets for each track:
  - full test form
  - practice test form
  - sample test form
- Dedicated practice/sample catalog section on the site
- Proctor network model section (local partner groups)
- Launch pricing section
- Waitlist form (currently stores submissions in browser `localStorage`)

## Files

- `index.html`: page structure and content sections
- `styles.css`: visual design, layout, responsive behavior, animation
- `app.js`: track data, tabbed rendering logic, practice catalog rendering, waitlist form handling
- `tests/`: full/practice/sample tests for each exam track

## Run locally

Open `index.html` in a browser.

If you prefer a local server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Next build steps

1. Add backend API for waitlist submissions.
2. Move `full-test-v1` links behind authenticated paid access.
3. Integrate payment processor for exam purchases and retakes.
4. Build user accounts and exam scheduling.
5. Build proctor portal (site onboarding, incident reports, payouts).
6. Add psychometric pipeline (item calibration, score normalization, fraud analytics).
