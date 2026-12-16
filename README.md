# Biogen Diagnostic Center — frontend

React 19 / Vite / Tailwind CSS 4 / React Router / Lucide / Framer Motion. A presentation-ready, responsive multi-page frontend, with a centralized proposed catalog and REST API adapter for a future Laravel + Filament admin.

## Run

Install Node.js 20+ (22 LTS recommended), then:
```sh
npm install
npm run dev
```
Open the URL shown in the terminal. For a production build:
```sh
npm run build
npm run preview
```
Deploy the contents of dist/ with SPA fallback to index.html (not the source files). For verification, copy .env.example to .env and set values before building. A sample Apache rewrite file is included.

## Preview vs publication

The default is presentation mode. Proposed laboratory services, tests and packages are explicitly unverified; no fictitious prices, discounts, doctor names, statistics, accreditations or testimonials have been included. Contact information is transcribed from supplied promotional screenshots and requires confirmation. Original logo, official photos, staff details and business hours have not been supplied. A temporary text brand is used; set site.logo in src/data.js to an approved asset path. Photos are illustrative licensed stock, not photos of Biogen. Actual facilities, approved educational articles and official announcements must be supplied before launch. Set VITE_PREVIEW_MODE=false to suppress unverified catalog records. Set isVerified and isPublished only after approval. Review draft educational posts with a medical reviewer.

## Forms and data

Without a real API, forms validate but do not send or persist any user details; they offer a phone fallback and never imply an appointment is confirmed. No report portal is implemented. Use secure authentication, authorization, private files and consent for any patient-report feature, not public ID lookup.

Set VITE_API_BASE_URL after deploying an HTTPS Laravel API configured with CORS. src/api.js contains a fetch adapter; connect listing endpoints to the centralized catalogs as the next backend phase.
- POST /api/appointments
- POST /api/home-collection
- POST /api/contact
- planned reads: /api/services, /api/tests, /api/packages, /api/blogs and slug detail routes

Backend must validate all payloads, confirm actual availability, handle errors and rate limit requests; client-side checks are not security enforcement. Update privacy and terms with client-approved policies.

## Structure

- src/App.jsx: layout, reusable cards, home, catalog/detail and request pages
- src/data.js: editable business metadata and catalogs
- src/api.js: API helper
- src/style.css: responsive design system
- public/images: optimized bundled WebP stock images
- tests/smoke.py: optional Playwright browser smoke checks (install Python playwright and set BASE_URL to your running preview)

## Photography

Illustrative stock images downloaded from Unsplash and Pexels, converted to WebP and served locally. Pexels IDs:
- 8443069 (technician), 8442095 (work), 3908179 (sample), 8442033 (equipment), 4149040 (analysis)
Unsplash IDs:
- 1579154204601-01588f351e67 (hero)
- 1584515933487-779824d29309 (home)
- 1505751172876-fa1923c5c528 (health)
- 1612277795421-9bc7706a4a34 (blood, unused)
- 1532094349884-543bc11b234d (microscope, unused)
Do not represent these people or spaces as Biogen employees or facilities.

No official domain supplied; configure canonical URLs, sitemap hostname, and search indexing when the domain and verified details are confirmed.

## V2 agency design refinement

Refined shared header/footer, hero and searchable test bar, compact section spacing, clinical photography, differentiated service/package cards, responsive single-column mobile layout, grouped appointment form with suggestions, and subtle scroll-enter motion respecting reduced-motion preferences. All existing routes and business data preserved. See docs/TEST-RESULTS.md for verification and docs/ASSETS.md for photo provenance. Run the additional browser check with `python tests/agency_smoke.py` and `BASE_URL` pointing to the built local preview.

## V3 extended content and contact improvements

- Team directory with six fictional, explicitly labeled sample profiles, department filters and individual profile routes.
- Gallery with 12 illustrative images, category filters, counts and keyboard-accessible image viewer.
- Extended service, test, package and article details, related content, proposed test compositions and enquiry navigation.
- Contact panel with locally loaded imagery, optional interactive locality map, external map link and support cards.
- New content lives in `src/extendedData.js`; demo catalog visibility follows the existing preview configuration. Replace demo data and photographs with approved content before publishing. Do not assume an exact business map pin: only the locality was available.
- React/Vite frontend retained. No Laravel migration or actual booking/report backend in this release.
- Run `python tests/content_smoke.py` against the local production preview to verify the extended pages.
