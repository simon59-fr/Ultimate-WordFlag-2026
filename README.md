# WorldFlag — 195 (UN members + Holy See + State of Palestine), Style C

This build loads the **authoritative country dataset** at runtime and filters to **193 UN members** plus the two observers **Holy See (VA)** and **State of Palestine (PS)** — total **195**. It excludes dependent territories.

- Dataset source: *mledoze/countries* (contains `unMember` and names) → filtered client-side. 
- Flags served via FlagCDN (fast CDN of ISO 3166-1 alpha-2 paths).

## Files
- `index.html` — UI
- `style.css` — Dynamic Gradient Pro theme (colorful, clean)
- `i18n.js` — EN/FR/DE strings
- `utils.js` — helpers + lightweight confetti
- `app.js` — logic, fetches dataset, applies rules
- `aliases.json` — extra accepted names/abbreviations (USA, UK, EAU/UAE, CH, DRC, CAR, etc.)

## Deploy
GitHub Pages → Settings → Pages → Deploy from a branch → **main** → **/(root)**.
