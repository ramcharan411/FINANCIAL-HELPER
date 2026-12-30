# Finance Helper

An educational Indian credit-card and money-planning toolkit, with a responsive 3D card experience, bank-first card exploration and comparison, profile-based eligibility screening, purchase reward estimates, and a contextual money planner.

## Quick start

Requires Node.js 24 or later to build and run the backend tests. No npm dependencies are needed.

```bash
npm run check
npm test
npm run build
```

For a static local preview (requires Python 3):

```bash
python -m http.server 8000 --directory web
```

Open http://localhost:8000. This preview supports the card catalogue, eligibility screening, comparisons, wallet tools, the rule-based planner, and browser-local accounts. Cloud sync and live AI require configured server hosting.

## Project layout

| Path | Purpose |
| --- | --- |
| `web/index.html`, `web/style.css`, `web/app.js` | Responsive interface, animated cards, and client-side engines |
| `web/cards.json` | 541 total entries: 534 catalogue records (including 51 FD-backed records) plus 7 supplementary records |
| `research/catalogue.csv` | Source catalogue, dated 30 Dec 2026 |
| `web/assets/` | Finance Helper logo assets |
| `worker/index.js` | Server-side profile synchronization and optional public-finance AI research endpoint |
| `drizzle/` | Database schema migrations |
| `vercel.json`, `scripts/build-vercel.mjs` | Vercel-specific static deployment (produces `public/`) |
| `scripts/build.mjs` | Deterministic Worker build (produces `dist/`) |
| `tests/worker.mjs` | Tests using local SQLite for the Worker API and catalogue validation |
| `.openai/hosting.json` | Hosting manifest template; replace the placeholder with your own Sites project ID |
| `.env.example` | Optional environment variable names only, never actual secrets |

## Hosting

### Vercel

Import this repository into Vercel with the root directory set to the repository root (not `web` or `dist`). The included `vercel.json` configures Framework Preset **Other**, build command `npm run build:vercel`, and output directory `public`. Node.js 24.x is pinned. Keep these settings when deploying manually. The static build copies the complete browser application and catalogue, validates the output, and does not package the Cloudflare Worker or private account database.

```bash
npm run build:vercel
python -m http.server 8000 --directory public
```

The Vercel deployment supports the animated site, card library, eligibility and rewards tools, planner and browser-local accounts. Cloud profile sync and live AI require a separately configured, authenticated backend; they are deliberately disabled in the Vercel static build. The ChatGPT Sites Worker build is unchanged.

### Static hosting (including GitHub Pages)

Publish the contents of `web/` using any static host. For GitHub Pages, configure an Actions workflow to upload `web/` as the Pages artifact. This repository does not automatically enable Pages or deploy anything. Browser-local accounts and the planner work without a backend; cloud sync and live AI are unavailable on static hosting.

### ChatGPT Sites backend

The Worker is designed for the ChatGPT Sites environment, which authenticates visitors and supplies the trusted request identity. Use your own site project ID in the hosting manifest, provision the D1 binding named `DB`, apply the ordered migrations, build, and publish with Sites. Do **not** expose the Worker directly on a generic public endpoint that trusts caller-supplied identity headers; a different hosting provider must implement verified authentication first.

For optional AI-assisted public financial research, securely configure `OPENAI_API_KEY` and `OPENAI_MODEL` using server runtime secrets. AI is intentionally disabled until a provider is connected; API calls may incur costs. The user's saved profile is not sent by the AI research tool. Never include credentials or private financial account identifiers in prompts or commit secret values.

Cloud synchronization is opt-in. Users can retain browser-local profiles, load cloud profiles on other devices, and delete a saved cloud profile.

## Data and model limitations

For the public repository export, source URL query strings were stripped to avoid publishing token-like or tracking parameters; a few links may therefore require navigation to the appropriate issuer product page. All catalogue records and card data are retained.

The catalogue is a dated research snapshot, not a verified complete market census. Some records are historical or grouped, and unknown values must not be interpreted as zero. Only sufficiently structured data is used for numerical estimates; all issuer eligibility and reward terms should be rechecked. No bank approval is guaranteed. The planner shows educational scenarios, not forecasts or SEBI-registered financial advice. Market returns can be negative.

The exported source intentionally excludes generated build output, live hosting identifiers, runtime secrets, and all user account data. The build regenerates the complete deployable artifact.
