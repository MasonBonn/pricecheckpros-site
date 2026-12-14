# Open work, questions for Mason, risks

Status as of December 14, 2026. Nothing below has been started since December 11. Ask Mason what he has done since then before assuming any of it is still open.

## A. Open work in priority order

1. **Get the new homeowner page to production.**
   - Blocked on Mason: approve or cut the invented story details (veto list in the copy rewrite doc: the kitchen table, the "septic repair" search, his mom signing that afternoon), and approve the page overall.
   - Then: merge `preview/homeowner-v2` into `main`, deploy to production with Mason's OK, check apex and www, run a test submission with a photo.
   - The new privacy page ships in the same deploy (old live privacy page contradicts the approved terms). Needs legal business name and an effective date.
2. **Texting system live.** Mason's steps: (a) free EIN, (b) create Quo account and pick an 845 number, (c) let the AI fill in the A2P 10DLC registration with him, (d) create a Quo API key and add prepaid credit, (e) merge PR #1. Then the AI: set Cloudflare env vars, switch the form action to `/api/submit` and drop `mode:'no-cors'`, deploy from repo root, end-to-end test.
3. **Line up one contractor per advertised trade before ads.** Otherwise a "worth a second quote" verdict has nowhere to go. Needs approved contractor pricing first and Mason's OK for any outreach.
4. **Approve contractor pricing.** Proposal: HVAC $175, roofing $225, windows and siding $200, septic $200 per accepted exclusive intro; first 2 free per founding contractor. Not approved.
5. **Ad test.** Mason picks $500 or $1,000. Proposed $1,000 / 3 weeks: Meta $400, Nextdoor $200, Google long-tail only $200, display retargeting $75, local publisher slot $100 (held), Craigslist $25. Judge on cost per qualified lead: cut above $80, scale below $40. Lead with HVAC in winter; roofing and windows framed as "getting quotes for spring".
6. **Analytics decision.** No tracking installed. Recommend at least privacy-light analytics plus UTM capture before any spend (form already has hidden UTM fields in V1; confirm on the new page).
7. **Make "checklists built with people who install this" literally true.** Mason texts one HVAC contact and one roofer to review the checklists. No intros from them.
8. **Contractor page.** Build later at its own URL, when there are leads to sell. Mockup exists.
9. **Quote-analysis system.** Later, after the core site works. Mason writes verdicts by hand for now.

## B. Questions waiting on Mason

- Story details: keep, change or cut each dramatized detail?
- Legal business name and effective date for the privacy page. Is there an LLC?
- Which contractors (or which kind) would cover roofing, windows/siding, septic?
- How should we answer "Are you local?" (Mason lives in Ithaca; no town on site.)
- Offer a "text a photo" option in addition to the form, once the 845 number exists?
- Ad test budget: $500 or $1,000?
- OK to ask Chronogram (35k newsletter subscribers) and similar local publishers for rates?
- Any home inspectors, realtors or septic pumpers for referrals? (No referral payments until a legal check.)
- Approve contractor pricing proposal, or change it?
- Analytics or pixel: yes or no, which one?
- Multi-market: stay Dutchess + Ulster only, or open more areas?
- Did he add the FormKeep MCP connector?
- Exact target customer profile, still to define together.

## C. Risks and pushback already raised (keep pressure-testing these)

- **Unit economics.** Broad Google trade keywords cost $128 to $228 per lead. Intro fees can fund roughly $30 to $40 per submission at 50% margin (assuming ~35% of submissions become paid intros). Cheap channels and referrals are the path, or a later success fee ($300 to $750 per signed job).
- **Meta housing category.** Home-repair ads likely fall under Meta's Housing special category: 15-mile minimum radius, no ZIP or age targeting.
- **Google Business Profile** bars lead-gen companies. Don't plan on a GBP listing.
- **Carrier rejection.** A2P campaigns described as lead generation get rejected. Word the registration around replying to the homeowner's own quote.
- **Claims risk (FTC, NY GBL 349).** Only claim checks we actually do. No "vetted" without a checklist and evidence on file. No invented reviews, savings or credentials.
- **FormKeep free limits.** 100 submissions/month, 30-day retention.
- **Single operator.** Mason replies by hand; the same-day promise breaks if volume jumps. Watch reply times during the ad test.
