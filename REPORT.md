# Self-test report

All checks below were performed in a real browser (Playwright-controlled Chromium) against the production build served with `vite preview` (`npm run build` output on port 4173), against the live Open-Meteo API.

## Self-test checklist

- [x] **Every menu item opens its screen** — pass. Home, Forecast, Cities and Settings all navigate via the top text menu; active item is underlined.
- [x] **Search finds a city; selecting it updates Home** — pass. Typed "Paris", got results (Paris, France + US entries), picked "Paris, France"; Home headline, current temperature and details panel updated. The "No results" state also shows for a nonsense query.
- [x] **Add and remove a city** — pass. Selecting a search result adds it to the saved list (dedupe by id); remove buttons (X icon) delete rows; the empty-list state ("No cities yet") and the Home empty state ("No city selected") both render correctly.
- [x] **Switch °C/°F and every wind unit; values change everywhere** — pass. °C→°F changed max/min temperatures everywhere (13° → 55°); km/h→m/s changed the wind value (22.7 km/h → 6.3 m/s). Units are applied by refetching with `temperature_unit`/`wind_speed_unit`, so hourly list, details and Forecast screen all update.
- [x] **Reload keeps city, list and settings** — pass. After reload, selected city, saved city list and unit settings restored from localStorage (`ww:cities`, `ww:selectedCity`, `ww:settings`).
- [x] **Block the weather request: error and Retry appear, Retry recovers** — pass. Simulated a blocked forecast request (fetch override rejecting open-meteo forecast calls): error message with a Retry button appeared on Home; after unblocking, clicking Retry loaded data again.
- [x] **Phone, tablet and desktop widths have no overlap or horizontal scroll** — pass. Checked at 390×844, 768×1024 and 1440×900: `scrollWidth === innerWidth` at all three; layouts match the design images (desktop: two-column with full-height frosted panel; tablet/phone: single column, search moves into the header row).
- [x] **No console errors** — pass. Console clean (the only error was a favicon 404, fixed by adding an inline SVG favicon; final run shows 0 errors).

## Notes

- Nothing was skipped. All eight checklist items were browser-verified.
- `npm run typecheck` (tsc --noEmit, strict) and `npm run build` (vite build) both pass.
- Deviations from the letter of PLAN.md: none functional. The wind-unit values sent to Open-Meteo are its native `kmh|ms|mph`; time strings from the API are parsed manually (no browser-timezone shift) in `src/format.ts`.