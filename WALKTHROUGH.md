# ✈️ Flight Lookup App — Walkthrough

## What Was Built

A premium dark-mode **Next.js 15** flight lookup app deployed locally at `http://localhost:3000`.

| Layer | Details |
|---|---|
| Framework | Next.js 15 · App Router · TypeScript |
| Styling | Vanilla CSS Modules · Google Inter font |
| API | Mock `GET /api/flights?q=` route (10 flights) |
| Components | `FlightSearchForm`, `FlightCard` |

### Mock Flights Available
`AA101`, `AA202`, `UA100`, `UA305`, `BA287`, `BA490`, `EK215`, `EK501`, `DL402`, `SQ321`

---

## Key Files

- `src/app/api/flights/route.ts` — Mock API with 10 flights, filtered by query
- `src/app/page.tsx` — Main page with hero, search, recent searches & results
- `src/components/FlightCard.tsx` — Flight result card with route path visual
- `src/components/FlightSearchForm.tsx` — Search input with loading state
- `src/app/globals.css` — Design tokens and dark theme
- `README.md` — Full project documentation

---

## Verification Results

All 3 test scenarios passed with **zero console errors**.

| Test | Expected | Result |
|---|---|---|
| Search `AA` | 2 flight cards (AA101, AA202) | ✅ Pass |
| Search `UA100` | 1 flight card (UA100) | ✅ Pass |
| Search `XXXXXX` | Empty state message | ✅ Pass |

---

## Recent Updates (Feb 2026)

Three new features were added:

### 1. 📄 README.md
Full project documentation added to the repo root, covering features, tech stack, getting started guide, and project structure.

### 2. 🕓 Recent Searches
- Last 5 searches are saved to **localStorage** and shown as chips below the search bar
- Click a chip to re-run that search instantly
- Each chip has an **×** button to remove it individually
- Persists across page reloads

### 3. 🔗 Shareable Links
- Every search syncs the query to the URL: `http://localhost:3000/?q=EK215`
- Visiting a URL with `?q=` triggers the search automatically
- A **"🔗 Share this search"** hint is displayed after results load

---

## Commits

| Hash | Message |
|---|---|
| `09e7c50` | Initial commit: Flight Lookup project |
| `96ce1c2` | Adding walkthrough File |
| `8475aba` | Add README, recent searches, and shareable links |
