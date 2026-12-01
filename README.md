# GRAND-V-HUB

**Standalone Grand-V-Mobile GTA V Legacy Community & Optimization Portal (`discord.gg/cshwsKpP5`).**

> **Live Demo:** https://harmfuldz-netizen.github.io/grand-v-hub/

GRAND-V-HUB is a lightweight, zero-dependency product and community portal for mobile GTA V Legacy performance tuning — bringing together curated Mesa Turnip & Vulkan GPU driver builds, an interactive `settings.xml` FPS preset generator, live Discord community telemetry, and a filterable release changelog timeline.

## Features

- **Live Discord Community Header:** Fetches real-time member and online counts from the Discord Invite API (`discord.gg/cshwsKpP5`) with graceful offline fallback and one-click invite copying.
- **Filterable Driver & Build Matrix:** Filter curated packages across `ALL`, `ADRENO`, `MALI`, and `UNIVERSAL` tiers or search live by driver version, chipset, or optimization notes.
- **Interactive FPS Config Preset Builder:** Choose between Flagship (`60 FPS`), Balanced (`45 FPS`), and Low-End (`30 FPS`) profiles, toggle `DXVK Async Cache`, `Strip Heavy Grass`, and `Thermal Frame Lock`, then copy or download a ready-to-use `settings.xml` file.
- **Release Changelog Timeline:** Filterable milestone timeline (`ALL`, `DRIVERS`, `CONFIGS`, `CORE`) with version badges, release dates, and semantic `NEW` / `PERF` / `FIX` change highlights.

## Architecture

```text
grand-v-hub/
├── index.html   # Flagship hero, KPI telemetry strip, driver matrix, XML builder & timeline
├── styles.css   # Emerald/obsidian tactical theme, timeline rail & responsive layout
├── app.js       # Live Discord stats fetcher, driver filter, XML generator & changelog UI
├── README.md    # Project overview & local run guide
└── LICENSE      # MIT License
```

Pure HTML5, CSS3, and ES6 JavaScript — zero build steps, ready for instant GitHub Pages deployment.

## Run Locally

```bash
git clone https://github.com/harmfuldz-netizen/grand-v-hub.git
cd grand-v-hub

python -m http.server 8080
# or: npx serve .
```

Open `http://localhost:8080` in your browser.

## License

MIT © 2026 POSTYZX (`harmfuldz-netizen`) — see [LICENSE](./LICENSE).
