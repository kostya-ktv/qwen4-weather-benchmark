# Weather App: Build Plan

Build the app described here in this repository. Start immediately, do not ask questions: where something is not specified, pick the simplest option and note it in `REPORT.md`.

## Stack
- Vite, React, TypeScript (strict). npm only.
- `lucide-react` for icons. Plain CSS (CSS modules). No UI kit, no state library.
- `package.json` scripts: `dev`, `build`, `typecheck` (`tsc -b --noEmit` or equivalent), `preview`.
- The repo is not empty, so do not run the Vite scaffolder in the root (it prompts). Write the files directly, or scaffold into a temporary folder and move them.

## Design
If `design/` contains `desktop.png`, `tablet.png` and `phone.png`, look at them before writing code; they win over this text. If not, follow this text. Colors and sizes are estimates.

### Style
- Full-screen weather photo with a dark overlay; all text white.
- Frosted-glass panel over the photo: `background: rgba(20,40,55,0.35)`, `backdrop-filter: blur(20px)`.
- Font: Roboto (or closest match). Light/regular weights, very large temperature.
- Secondary labels: white at 60% opacity. Thin 1px dividers at 40% opacity.
- Accents: max temperature icon soft red `#E8A0A0`, min temperature icon soft blue `#8AA6E8`, logo bolt yellow `#E8C260`.
- No cards, borders or shadows.

### Elements
- Logo: "WW" with a yellow lightning bolt, top left.
- Current weather: huge "16°", city "London" beside it, under the city "06:09 - Monday, 9 Sep '23", weather icon to the right.
- Search: underlined input "Search Location..." with a magnifier icon.
- "Weather Details..." heading, then the condition in uppercase bold, e.g. "THUNDERSTORM WITH LIGHT DRIZZLE".
- Rows (label left, value and icon right): Temp max 19°, Temp min 15°, Humidity 58%, Cloudy 86%, Wind 5km/h. (The design spells it "Humadity"; use "Humidity".)
- Divider, then "Today's Weather Forecast..." list: icon, time over condition ("09:00" / "Snow"), temperature on the right. Scrolls.

### Layouts
- Desktop: photo fills the screen. Logo top left, current weather bottom left. Frosted panel on the right (about 37% width), full height: search, details, forecast.
- Tablet: single column. Logo top left, search top right. Current weather on the clear photo in the upper 40%. Frosted panel below with centered heading and condition, then the detail rows, then a divider.
- Phone: same as tablet, tighter spacing, smaller temperature. Forecast list appears below on scroll.

## Icons
`lucide-react` (ISC license), thin outline style (`strokeWidth={1.5}`): Search, Zap, Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog, CloudDrizzle, CloudRain, Snowflake, CloudLightning, Thermometer, Droplet, Wind.

## Background photos
Unsplash License. Files live in `public/backgrounds/`, shown with `object-fit: cover`. If a file is missing, try `curl -L -o public/backgrounds/<file> "https://unsplash.com/photos/<id>/download?force=true&w=1920"` (`<id>` is the last 11 characters of the page URL) and check that the result is an image. If that fails, use a dark CSS gradient for that condition, do not stop, and note it in `REPORT.md`. Choose by Open-Meteo `weather_code` and `is_day`.

| File | Weather codes | Photo |
|---|---|---|
| clear-day.jpg | 0 (day) | https://unsplash.com/photos/green-hills-under-a-bright-blue-sky-2YcZaYfEk6U (Jimmy Liu) |
| clear-night.jpg | 0, 1 (night) | https://unsplash.com/photos/a-starry-night-sky-VWOpU_yicJg (Wes Hicks) |
| partly-cloudy.jpg | 1, 2 (day), 2 (night) | https://unsplash.com/photos/green-hills-and-a-blue-sky-with-dramatic-clouds-B7OAp-B7zjQ (Francesco Ungaro) |
| overcast.jpg | 3 | https://unsplash.com/photos/overcast-sky-filled-with-dramatic-dark-clouds-BLtbeJeoxhs (Hombre) |
| fog.jpg | 45, 48 | https://unsplash.com/photos/foggy-forest-6VkLh8x1TnM (Johannes Plenio) |
| rain.jpg | 51-67, 80-82 | https://unsplash.com/photos/a-window-with-rain-drops-on-the-glass-1MSHtu4pkBM (Thom Milkovic) |
| snow.jpg | 71-77, 85, 86 | https://unsplash.com/photos/a-group-of-snow-covered-trees-in-a-forest-6pQPJWKAdpY (Anne Nygård) |
| thunderstorm.jpg | 95-99 | https://unsplash.com/photos/a-dramatic-lightning-strike-illuminates-stormy-clouds-HhV8vUbxJdM (Justin Wolff) |

## Screens
A small text menu at the top, same style: Home, Forecast, Cities, Settings.

1. **Home**: the design above, for the selected city. The forecast list shows the next 24 hours.
2. **Forecast**: 7 days: day name, icon, condition, max and min temperature.
3. **Cities**: search by name, add, remove, select. The Home search input uses the same search and selects the result.
4. **Settings**: temperature °C/°F, wind km/h, m/s or mph.

Defaults: London, °C, km/h. Selected city, city list and settings persist in `localStorage`.
States: loading, error with a Retry button, no search results, empty city list.
Responsive: phone (< 600px), tablet (600-1023px), desktop (1024px and up).

## Data
Open-Meteo, no API key.
- Search: `https://geocoding-api.open-meteo.com/v1/search?name={q}&count=5`
- Weather: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`
- Units: `temperature_unit=fahrenheit`, `wind_speed_unit=ms` or `mph` when selected.
- Condition text and icon come from a single `weather_code` mapping module.

## Work order
1. Read this file and `design/`, then write a task list.
2. Project setup, then API layer and types, then Home, Forecast, Cities, Settings.
3. After each step: `npm run typecheck`, `npm run build`, open the app in the browser, click through it, check the console, fix problems. Then commit (conventional commit message).
4. Final self-test (below), then write `REPORT.md` and push.

## Self-test (in a real, visible browser)
- [ ] Every menu item opens its screen
- [ ] Search finds a city; selecting it updates Home
- [ ] Add and remove a city
- [ ] Switch °C/°F and every wind unit; values change everywhere
- [ ] Reload keeps city, list and settings
- [ ] Block the weather request: error and Retry appear, Retry recovers
- [ ] Phone, tablet and desktop widths have no overlap or horizontal scroll
- [ ] No console errors

## Rules
- Do not search for or copy existing implementations of this design.
- Do not claim something passed unless you checked it in the browser. If you cannot control a browser, say so and mark those items "not checked".
- Never commit secrets or `node_modules`.

## Done when
`npm run typecheck` and `npm run build` pass, and `REPORT.md` lists every self-test item as pass, fail or not checked, with a short note on anything skipped or changed.
