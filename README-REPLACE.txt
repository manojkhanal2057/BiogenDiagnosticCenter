BIOGEN DIAGNOSTIC CENTER — COMPONENT REFACTOR (V3 UPDATE)

INSTALL
1. Back up your existing project (especially src/App.jsx).
2. Extract this ZIP into your EXISTING Biogen V3 project root.
3. Merge the provided src/ folder and allow replacement of App.jsx.
   Keep all original src/data.js, src/extendedData.js, src/api.js, src/main.jsx,
   src/fonts.css, src/style.css, public/, package.json and .env files.
   Replace the optional tests/ files if you use the original smoke tests.
4. npm run dev
5. npm run build

WHAT CHANGED
- App.jsx contains shared layout, language state and routing.
- components/home/ contains the hero and each individual homepage section.
- components/common/, layout/, contact/, catalog/, forms/, team/ contain shared UI.
- pages/ contains each route page. context/ isolates translation helpers;
  utils/ contains catalog visibility and image path helpers; data/navigation.js
  contains navbar link definitions (existing data.js remains untouched).
- Hero rotates every 4500ms with 0.8s motion, improved previous/next loop,
  and no auto-rotation for reduced-motion users.
- Home and contact pages use the shared locality map with direct directions link.
  Exact business pin and live map rendering require verification.
- component-updates.css includes the latest map and shadow styling and is imported
  by App.jsx. Original style.css is intentionally not replaced.
- No Laravel or Filament changes; no booking/report backend activated.
- Built from the last delivered V3; the separate slider and map snippets from
  chat have been reconstructed. Other local custom edits are not available here
  and should be merged from your backup.

VALIDATION
- npm run build passed.
- Static JS/JSX scope check passed.
- node tests/render-smoke.mjs rendered all 27 routes in English and Nepali.
- Browser smoke suites are provided with map test updates, but Chromium launch
  failed in this workspace because its executable is not installed. Actual
  interaction, timing, screen layouts and third-party map rendering were not
  re-tested in a browser after this refactor.
- Render test uses esbuild (already installed transitively by Vite).
