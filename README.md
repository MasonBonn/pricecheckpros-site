# Price Check Pros website

Static site for pricecheckpros.com, hosted on Cloudflare Pages (project `pricecheckpros`).

- `site/` is what gets deployed. It matches the live production deploy of December 11, 2026 (9c3acc72).
- `reference/mockups/` holds the V1 layout explorations (A to D, plus the contractor page) and the matching privacy draft.
- `functions/api/submit.js` is the form handler (Cloudflare Pages Function). It saves each entry to FormKeep, then sends the instant receipt text through Quo. Deploy from the repo root (`npx wrangler pages deploy site --project-name pricecheckpros`) so the function ships with the site. Settings it reads are listed at the top of the file. Tests: `node --test tests/submit.test.mjs`.
- `docs/` holds the original handoff notes, research and the lead tracking template.

Production deploys need Mason's approval. Preview deploys are fine.
