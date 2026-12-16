# Self-Test Report

App: WW — Weather (Vite + React 19 + TS strict). Date: 2026-12-16.
Verification was done against a real Chromium browser (Playwright) served from `npm run preview` (production build) at `http://localhost:4173`, with live Open-Meteo API calls.

## Build & typecheck

| Check | Result |
| --- | --- |
| `npm run typecheck` (tsc --noEmit) | **pass** — 0 errors |
| `npm run build` (vite build) | **pass** — 2256 modules, no errors/warnings |

## PLAN.md §Self-test checklist

| Item | Result | Notes |
| --- | --- | --- |
| Every menu item opens its screen | **pass** | Home, Forecast, Cities, Settings all navigate via top bar at all three widths |
| Search finds/selects a city, updating Home | **pass** | Typing "Paris"/"Tokyo"/"Berlin" produced geocoding results; selecting one updated Home heading, temp, details, background |
| Add city | **pass** | Search on Cities screen added Tokyo/Berlin to saved list |
| Remove city | **pass** | Remove buttons delete cities; removing all shows "No cities yet" empty state |
| °C/°F toggle changes values everywhere | **pass** | Switching to °F changed Home temp/details and forecast values |
| All wind units (km/h, m/s, mph) change values | **pass** | Switching to mph changed wind display on Home (e.g. `5.9 mph`) |
| Reload persists cities, selection and settings | **pass** | After reload Berlin was selected and °F/mph persisted; `localStorage` keys `ww:cities`, `ww:selectedCity`, `ww:settings` verified |
| Blocking weather request shows error + Retry | **pass** | Aborting `api.open-meteo.com` via Playwright request interception showed "Could not load the weather…" with a Retry button |
| Retry recovers | **pass** | Unblocking the API and clicking Retry restored full weather data |
| Phone width (<600px): no overlap, no horizontal scroll | **pass** | 375px and 390px viewports; all 4 screens: no horizontal scroll, layout stacked per design |
| Tablet width (600–1023px): no overlap, no horizontal scroll | **pass** | 768px viewport; all 4 screens clean |
| Desktop width (≥1024px): no overlap, no horizontal scroll | **pass** | 1440px viewport; all 4 screens clean; layout matches `design/desktop.png` |
| No console errors | **pass** | 0 console errors / 0 page errors across all tested screens and viewports (favicon 404 fixed — see below) |

## Decisions & deviations (per PLAN.md "note in REPORT.md")

- **"Humadity" typo**: design mock spells it "Humadity"; per PLAN.md the app uses "Humidity". Implemented as "Humidity".
- **Favicon**: initial load produced a `favicon.ico` 404 in the console; fixed with an inline SVG data-URI icon (lightning bolt) in `index.html`. Console is now clean.
- **Background images**: the 8 Unsplash JPEGs under `public/backgrounds/` were verified as real images with `file`; no CSS-gradient fallback was needed, but `backgroundFor()` still maps every weather code to one of them.
- **Unspecified choices**: default city is London (geocoding id 2643743); settings persist in `localStorage` under `ww:` keys; wind units offered are km/h, m/s, mph; forecast shows 7 days; no new dependencies were added beyond the existing scaffold (react, react-dom, lucide-react, vite, typescript).
- **Test artifacts**: `shot-*.png` / `test-*.png` screenshots taken during verification are excluded via `.gitignore` (not committed).

## How to run

```bash
npm ci
npm run dev      # or: npm run build && npm run preview
```