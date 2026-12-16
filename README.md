# qwen4-weather-benchmark

A weather app built **and tested by a local AI model**, with no cloud model and no API keys.

I gave [Qwen4-35B-A3B](https://lmstudio.ai/) (running fully locally in LM Studio on a MacBook with an M3 chip and 36 GB of RAM) a plan file, three design screenshots and one line: *"Read PLAN.md and build the app."* The model wrote the code, opened the app in a real browser, tested it and wrote a report. I did not edit anything or step in while it worked.

| Snow (Anchorage) | Rain (Hadera) |
|---|---|
| ![Home screen, snow in Anchorage](docs/screenshots/home-snow-anchorage.jpg) | ![Home screen, rain in Hadera](docs/screenshots/home-rain-hadera.jpg) |

*Home screen on desktop, live data from 16 Dec 2026. The background photo is chosen by the current weather code and time of day.*

## The run

| | |
|---|---|
| Time, prompt to last commit | **20 min 22 s** |
| Tool calls | **79**, none failed |
| Tokens generated | about 31k (about 25k output plus about 6k reasoning) |
| Generation speed | about 31 tokens/s |
| Times I stepped in | **0** (one prompt, no follow-ups) |

Numbers come from the OpenCode session export and the LM Studio server log.

**Setup:** LM Studio, Q4_K_M build, 64k context, one request at a time, reasoning effort low. [OpenCode](https://opencode.ai/) was the agent, and Playwright MCP gave it a real, visible Chromium.

**What the model did on its own:**
- read `PLAN.md` and the screenshots in `design/`
- wrote a Vite, React and TypeScript app with four screens
- ran `npm run typecheck` and `npm run build`
- opened the app in Chromium, clicked through the screens, blocked its own weather request to check the error and Retry state, found one bug (a dropdown covered the Add buttons) and fixed it
- committed the work and wrote [`REPORT.md`](REPORT.md)

**Limits, stated plainly:**
- The model's self-test in `REPORT.md` is its own report (8 of 8 checks marked pass). It is not an independent test.
- It shortened some condition labels from the design (for example "Thunderstorm" instead of "THUNDERSTORM WITH LIGHT DRIZZLE").
- Playwright was used as the model's hands in the browser. The repository has no automated test suite.

## The model

Qwen4-35B-A3B is a mixture-of-experts model: 35B parameters in total, 256 experts, 8 of them active for each token (about 3B active parameters). That is why it is fast enough on a laptop. Every fourth layer uses full attention and the rest are recurrent. The native context window is 1M tokens (this run used 64k). It accepts images, so it read the design screenshots directly, and it is trained for tool use. The Q4_K_M build is a 37 GB download including the vision projector.

## The app

- **Home:** current weather, details for the selected city and the next 24 hours.
- **Forecast:** 7 days with day name, icon, condition, max and min temperature.
- **Cities:** search by name, add, remove and select cities.
- **Settings:** temperature in °C or °F, wind in km/h, m/s or mph.
- Selected city, city list and settings are saved in `localStorage`. Loading, error with Retry, no results and empty city list are handled.
- Responsive: phone (under 600 px), tablet (600 to 1023 px) and desktop (1024 px and up).

**Stack:** Vite, React 18, TypeScript (strict), plain CSS modules, [lucide-react](https://lucide.dev/) icons, npm only.

### Run it

```bash
npm ci
npm run dev        # http://localhost:5173
npm run typecheck
npm run build && npm run preview
```

## Repository layout

| Path | What it is |
|---|---|
| `PLAN.md` | The only instruction the model received |
| `design/` | The three design screenshots (desktop, tablet, phone) |
| `public/backgrounds/` | The 8 weather photos |
| `src/` | The app, written by the model |
| `REPORT.md` | The model's own test report |
| `docs/screenshots/` | Screenshots of the result |
| `opencode.json` | Agent and model configuration |

## Data and credits

- Weather and city search: [Open-Meteo](https://open-meteo.com/), no API key.
- Design: "Weather Web" by Muhammad Aditya, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Photos from [Unsplash](https://unsplash.com/license): Jimmy Liu, Wes Hicks, Francesco Ungaro, Hombre, Johannes Plenio, Thom Milkovic, Anne Nygård and Justin Wolff.
- Icons: [lucide-react](https://lucide.dev/) (ISC). Font: Roboto via Google Fonts.
