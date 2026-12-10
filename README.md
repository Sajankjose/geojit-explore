# Geojit Explorer — Stage 1

Discover. Learn. Grow.

## Run

Use Node 22 and npm. Run `npm install` then `npm run dev` from this folder. Vite prints the local address. Run `npm run build` to type-check and build the static app in dist. Run `npm run preview` to serve the build. Hash-based routes and relative build assets support a GitHub Pages repository subpath.

## Try the employee journey

Choose Start my journey and enter fictitious details. Work location and department offer searchable suggestions and accept other entries. Complete a Day 1 knowledge check, refresh, and open My profile to see progress. Leaving a profile preserves learning on this browser. Returning employee access reopens the matching profile by email. This is a local demonstration on a trusted device. Clearing browser storage removes profiles and progress.

Every module outline is browsable. Learning units open in sequence. Day 2 onwards requires the preceding modules and the corresponding calendar day in the device’s local time zone. Each question awards XP for a correct first submission. A missed question stays at zero on retry, and a correct retry completes the unit. Completing a module earns its badge. Existing completed units retain credit because earlier versions did not record failed attempts. The curriculum contains 25 sample activities and one final-assessment overview. The last badge, final score and certificate depend on the assessment stage. Content, location suggestions and badges are demonstration material. HR must supply approved messages, documents, directories and archival photography.

## Source map

- src/curriculum.ts defines Journey, Module, Unit, Block, Challenge and Achievement data.
- src/store.ts implements local employee records, progress, module availability and structured events.
- src/integration.ts defines the future publisher contract and disabled Microsoft 365 adapter state. Stage 1 performs no outbound event delivery. An authenticated backend will own workflow access and delivery.
- src/Registration.tsx, src/Learning.tsx and src/main.tsx implement the employee screens and hash navigation.
- public/art contains the welcome illustration, five module illustrations and achievement badges. public/geojit.webp is the original transparent brand asset.

Production authentication, HR administration, final assessment, certificate issuance, Microsoft integrations belong to later stages.

## GitHub Pages

The live demo uses the root of the main branch. After editing the application, run `npm run build:pages` and commit the generated root index.html, assets, art and logo together. The development HTML is app/index.html.
