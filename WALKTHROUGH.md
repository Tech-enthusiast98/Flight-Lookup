# Flight Lookup App — Walkthrough

## What Was Built

A premium dark-mode **Next.js 16** flight lookup app deployed locally at `http://localhost:3000`.

| Layer | Details |
|---|---|
| Framework | Next.js 16 · App Router · TypeScript |
| Styling | Vanilla CSS Modules · Google Inter font |
| API | Mock `GET /api/flights?q=` route (10 flights) |
| Components | `FlightSearchForm`, `FlightCard` |

### Mock Flights Available
`AA101`, `AA202`, `UA100`, `UA305`, `BA287`, `BA490`, `EK215`, `EK501`, `DL402`, `SQ321`

---

## Key Files

- [route.ts](file:///c:/Users/AkshayakumarKM/.gemini/antigravity/playground/ionic-zenith/src/app/api/flights/route.ts) — Mock API with 10 flights, filtered by query
- [page.tsx](file:///c:/Users/AkshayakumarKM/.gemini/antigravity/playground/ionic-zenith/src/app/page.tsx) — Main page with hero, search & results
- [FlightCard.tsx](file:///c:/Users/AkshayakumarKM/.gemini/antigravity/playground/ionic-zenith/src/components/FlightCard.tsx) — Flight result card with route path visual
- [FlightSearchForm.tsx](file:///c:/Users/AkshayakumarKM/.gemini/antigravity/playground/ionic-zenith/src/components/FlightSearchForm.tsx) — Search input with loading state
- [globals.css](file:///c:/Users/AkshayakumarKM/.gemini/antigravity/playground/ionic-zenith/src/app/globals.css) — Design tokens and dark theme

---

## Verification Results

All 3 test scenarios passed with **zero console errors**.

| Test | Expected | Result |
|---|---|---|
| Search `AA` | 2 flight cards (AA101, AA202) | ✅ Pass |
| Search `UA100` | 1 flight card (UA100) | ✅ Pass |
| Search `XXXXXX` | Empty state message | ✅ Pass |

---

## Screenshots

````carousel
![Initial page load — hero and search form](C:\Users\AkshayakumarKM\.gemini\antigravity\brain\6edc8693-8a01-4464-8580-77e5d5c7b7ed\initial_page_load_1771832890526.png)
<!-- slide -->
![Search "AA" — 2 results shown](C:\Users\AkshayakumarKM\.gemini\antigravity\brain\6edc8693-8a01-4464-8580-77e5d5c7b7ed\aa_results_search_1771832940730.png)
<!-- slide -->
![Search "UA100" — 1 precise result](C:\Users\AkshayakumarKM\.gemini\antigravity\brain\6edc8693-8a01-4464-8580-77e5d5c7b7ed\ua100_results_search_1771832986898.png)
<!-- slide -->
![Search "XXXXXX" — clean empty state](C:\Users\AkshayakumarKM\.gemini\antigravity\brain\6edc8693-8a01-4464-8580-77e5d5c7b7ed\xxxxxx_results_final_1771833090802.png)
````

## Browser Recording

![Full session recording](C:\Users\AkshayakumarKM\.gemini\antigravity\brain\6edc8693-8a01-4464-8580-77e5d5c7b7ed\flight_lookup_test_1771832866733.webp)
