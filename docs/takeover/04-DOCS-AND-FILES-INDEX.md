# Docs and files index

## Plan docs (Claude artifacts, open with Mason's claude.ai sign-in)

If you cannot open these, ask Mason to open each one and save it as PDF into this folder. The key decisions from each are already summarized in 01 and 03.

| Doc | Link | Status |
|-----|------|--------|
| Project read, team and site plan | https://claude.ai/artifact/LqJ566csRvxqdrGSALRT4c | Reference, Dec 11 |
| Homeowner page brief | https://claude.ai/artifact/XJjmdcojsR99LWBUrVKtUF | Mason aligned |
| Which home services to start with (niche analysis) | https://claude.ai/artifact/NUoMSpzpiqcKT9jxD4nbA3 | Mason chose the four-trade "big home quote" scope |
| Examples study (19 comparable pages) | https://claude.ai/artifact/TSZ5fj7L8xXuNMFv5Fdz2u | Reference |
| Three story directions | https://claude.ai/artifact/QgmqPWgyvHx5SNFQr3Grv4 | Mason chose "Before you sign" structure |
| Lead texting system plan (Quo, A2P wording, text templates) | https://claude.ai/artifact/Cf8SkQcerEVtWdN6Y5xP6U | Approved, waiting on Mason's setup steps |
| Contractor pricing per introduction | https://claude.ai/artifact/S3gXBuZteGhFDves6zZV1H | Proposal, not approved |
| Launch ad test plan: cheaper lead channels | https://claude.ai/artifact/AtMbJfaiTnkH1qDjvhcNHr | Proposal, not approved |
| Consumer protection repositioning review | https://claude.ai/artifact/Nqc2ZYxH5suLCpY2B88aJo | Decided: phrase dropped, helping-hand positioning |
| Homeowner page rewrite: story, copy, anti-AI voice rules | https://claude.ai/artifact/NvD7odkWh5dwjXjyJxbQcP | Built into preview; story details await Mason |

## Project folder files

| Path | What it is |
|------|-----------|
| `takeover/` | This package |
| `copy/homeowner-copy-v3.md` | Build copy for the new homeowner page (source of truth for page text) |
| `handoff/HANDOFF.md` | Original Dec 11 handoff. Partly superseded, see 01 |
| `handoff/ACCOUNTS-AND-ACCESS.md` | Original account list. Superseded by 02 |
| `handoff/CLAUDE-START-PROMPT.md` | Original start prompt. Superseded by 00 |
| `handoff/assets/layout-*.html` | V1 layout mockups A to D and contractor page. Reference only |
| `handoff/assets/comparable-sites-research-2026-12-11.md` | Competitor and comparable site research |
| `handoff/assets/ai-writing-tells-2026-12-11.md` | Research on AI-sounding writing to avoid |
| `handoff/assets/build-pack.md`, `deploy-pack.md` | V1 build and deploy notes |
| `handoff/assets/review-notes.md` | V1 persona review notes |
| `handoff/assets/tracking.csv` | Lead tracking template with UTM columns |
| `site-review/d1280.png`, `m390.png` | Desktop and mobile screenshots from a site review |

## Code (GitHub: MasonBonn/pricecheckpros-site, private)

| Branch / PR | Contents |
|-------------|----------|
| `main` | Live V1 site in `site/`, mockups in `reference/mockups/`, original docs in `docs/` |
| `preview/homeowner-v2` | New homeowner page (`site/index.html`, `privacy.html`, `thanks.html`), copy v3 |
| PR #1, `claude/project-thread-jjgnrc` | `functions/api/submit.js` form handler (FormKeep + Quo receipt text), `tests/submit.test.mjs` (run `node --test tests/submit.test.mjs`) |
| `claude/project-thread-z1nkcr` | A copy of this takeover package in `docs/takeover/` |

## Live URLs

- Production: https://pricecheckpros.com and https://www.pricecheckpros.com (also https://pricecheckpros.pages.dev)
- Preview of new page: https://preview-homeowner-v2.pricecheckpros.pages.dev
- Form endpoint: https://formkeep.com/f/f2e9e1c1b687
