# State of play, December 14, 2026

## The business in one paragraph

Price Check Pros (pricecheckpros.com) is a lead-generation middleman for big home-service jobs. A homeowner holding a contractor quote sends a photo of it. Mason (and later a quote-analysis system) texts back a plain verdict: looks fair, or worth a second quote, plus questions to ask. If a second quote makes sense, we offer one introduction to one local contractor, only after the homeowner approves that firm by name. The contractor pays us per exclusive introduction. The homeowner pays nothing. Pilot market: Dutchess and Ulster counties, NY (Hudson Valley).

Project goal, two halves:
1. Build a really good funnel and capture system: a landing page that converts qualified homeowners with money to spend who are open to a second opinion.
2. Then a marketing plan that brings leads in at a cost that leaves margin in the middle.

**Where we are:** half 1 is mostly built on a preview site, waiting on Mason's sign-off and on the texting setup. Half 2 has a written plan but nothing spent. No ads have run. No leads exist. No contractor has been contacted.

## Decisions Mason has made (all December 11, 2026 unless noted)

**Scope and market**
- Offer is "big home quotes" across four trades: HVAC / heat pumps (lead trade, especially in winter), roofing, windows and siding, septic as a side door. This replaced the original septic + HVAC only scope after a niche analysis.
- Hudson Valley pilot, Dutchess and Ulster. Exact customer profile still open; page speaks equally to newer arrivals, long-time owners, and sellers/buyers.
- Multi-market expansion: team recommended staying in one market until proof; the form has a ZIP gate with an out-of-area email waitlist. Mason has not ruled on going wider.
- Name "Price Check Pros" is settled (pushback welcome).

**Model and money**
- Free to homeowners. Contractors pay per introduction.
- Locked disclosure near the form: "Free to you. Contractors pay us for introductions. We are not a contractor."
- Contractor prices are NOT set. Proposal on the table: HVAC $175, roofing $225, windows and siding $200, septic $200 per accepted exclusive intro; first 2 intros free per founding contractor; credit for bad contact within 48h. (Original V1 numbers were $200 septic / $125 HVAC.)
- Never claim "we earn the same either way". A "fair" verdict usually means no intro and no fee.

**Tone and positioning**
- It is a lead-gen business. Target easy converters, not the most skeptical reader. Feel trustworthy; keep disclosures short and low-key but never false.
- Positioning: a helping hand, "we know our stuff, we make sure you're covered". Claims should be technically defensible, not modest.
- "Consumer protection" wording was dropped (legal risk). Also avoid "no loyalties", "proprietary", "best in your area".
- Mason appears by first name only, small and professional ("real person" reassurance). Founder story is signed "Mason". It is based on true family events (dad's septic installed wrong, mom pressured on a water heater, aunt's roof), dramatized; Mason must approve the invented details.
- Experience is framed as "our team" with input from working contractors Mason knows (HVAC, GC, plumbing, roofing). Never "in-house contractors" and no "advisors/consultants" talk. Those contacts inform expertise only; no intros from his network.
- No hometown on the site (Mason lives in Ithaca). Local 845 number and a Hudson Valley mailing address come later.

**Operations**
- Mason writes verdicts and texts homeowners himself for now. A quote-analysis system comes later.
- Reply promise, kept light: confirmation text right away, an answer the same day, often within the hour. Mason reads quotes roughly 8 AM to 8 PM.
- Privacy line: "Your information stays with our team unless you approve a contractor by name." Quote photo never sent to the contractor, deleted within 30 days, STOP ends texts.
- Texting plan approved: Quo (formerly OpenPhone) with one 845 number, A2P 10DLC registration, instant receipt text sent by our own form handler.

**Ways of working**
- Mason approves every production deploy, DNS, form, mail change, spend and outreach. Previews: anything goes.
- GitHub private repo is the source of truth for site code.
- Standing rule: every agent should pressure-test the plan, including Mason's own answers, and push back.
- "Tally" in the original handoff was an earlier AI agent. Ignore Tally's role entirely.

## What is built

| Thing | Where | Status |
|-------|-------|--------|
| Live site (V1 placeholder) | https://pricecheckpros.com and www, Cloudflare Pages production deployment `9c3acc72` | Old septic + HVAC page from Dec 10/11. Its privacy page is outdated. Still holding the domain. |
| New homeowner page | https://preview-homeowner-v2.pricecheckpros.pages.dev (deployment `4ee62193`, Dec 11 18:45 UTC) | Copy v3 built in: H1 "Don't sign a five-figure quote alone.", founder story, second-quote section, FAQ, four-trade checklists, ZIP gate + waitlist, "Check my quote" button. Form tested. Waiting on Mason's OK on story details before production. |
| Site source | github.com/MasonBonn/pricecheckpros-site, branch `preview/homeowner-v2` (files in `site/`) | Not merged to `main`. `main` matches the live V1. |
| Form-to-text handler | PR #1, branch `claude/project-thread-jjgnrc`, `functions/api/submit.js` | Saves entry to FormKeep, then sends the instant receipt text via Quo API. 8 tests pass with mocks. Not merged, not deployed. Needs Quo account and settings first. |
| Homeowner copy | `/mnt/project-files/copy/homeowner-copy-v3.md` | Source copy for the preview. Story parts still draft. |
| Contractor page | `../handoff/assets/layout-d-contractor.html` (mockup only) | Not built, not live. Apply form posts nowhere. Waits until there are leads to sell. |
| Plans and research | Claude artifacts, see file 04 | Niche analysis, examples study, story directions, texting plan, contractor pricing, ad test plan, positioning review, copy rewrite. |

Deploy method used so far: Cloudflare API direct upload (no Git integration on the Pages project). Once PR #1 merges, deploy from the repo root with `npx wrangler pages deploy site --project-name pricecheckpros` so the `functions/` folder ships too. Preview deploys use a branch name like `preview-homeowner-v2`.

## What changed since the original December 11 handoff (`../handoff/HANDOFF.md`)

- Tally's role: removed. Mason decides; the AI leads execution and pushes back.
- Scope: septic + HVAC became four trades (HVAC, roofing, windows and siding, septic).
- Layouts A to D: no longer the plan. The new homeowner page on preview replaces them. Mockups stay as reference.
- Reply promise: "text within 15 minutes, 7 AM to 7 PM" is gone. Now "same day, often within the hour".
- Contractor prices: V1 anchors ($200/$125) are replaced by an unapproved four-trade proposal.
- Ad budget: original $500 split is replaced by a proposed $500 or $1,000 test (Mason to pick).
- Phone: Quo chosen over Google Voice / Twilio.
- FormKeep email verification: done. Redirect to our own thanks page is paid-only, so the page uses an on-page confirmation instead.
- GitHub repo now exists.
