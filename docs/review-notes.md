# Price Check Pros mockups, review notes, 2026-12-11

Team: four designer/builder agents, two homeowner reviewers, coordinator as executive. One full revision round after homeowner review. All files standalone HTML, inline CSS, no external assets, mobile responsive, no em dashes, grep clean for banned AI vocabulary.

## Layout A, verdict/sample led
File: layout-a.html
Story: homeowner holding a five-figure quote sends a photo, reads a labeled sample of the verdict before submitting, Mason Bonn texts back in 15 minutes, verdict same day.
Funnel: hero form, sample verdicts (hold-off and fair), four timed steps, fee disclosure with $0-if-you-sign row, trade checklists, FAQ, final CTA, sticky mobile CTA that hides over the form.
Steals: HomeQuoteWise sample verdict, Canyon exact fee disclosure, Wildflower named human and fair-quote honesty, FairQuoteFinder verdict before contractor.
Homeowner verdict round 1: Maybe. Objections: money not in first screen, only hold-off sample shown so incentive looked rigged, no privacy terms or retention, Mason a first name ghost, sub-scores fake precision, photo-first friction with no text-a-number alternative.
Fixes applied: fees and $0-if-you-sign in hero fact box, second fair sample verdict, privacy terms under upload and footer with 30-day deletion and photo never sent to contractor, Mason Bonn full name and email with plain limits, sub-scores replaced by checklist counts, shorter hero lede, first-person rhythm pass, sticky CTA hides over form.

## Layout B, checklist/authority led
File: layout-b.html
Story: vague scope is where change orders live, here is what a complete septic quote and complete HVAC quote put in writing in Dutchess and Ulster, check yours, then send the photo.
Funnel: hero form with sample verdict, septic checklist 7 items, HVAC checklist 6 items, trade toggle, five red flags with exact questions, timed steps, dark disclosure, FAQ, final form.
Steals: Vinco seven items with local detail, FairQuoteFinder red flag plus exact question, Abraham complete-quote list, Canyon fee disclosure.
Homeowner verdict round 1: No. Objections: headline was a slogan with no offer, no sample product, checklists taught him to skip the form, unsourced repair percentages, Mason unidentified, page too long with other trade as dead weight.
Fixes applied: offer-led headline with old line as subhead, sample verdict box with fair and hold-off examples replacing quick answer, fees and named-firm approval in hero facts, identity and limits, privacy terms, septic/HVAC toggle, repair percentages removed, Not sure trade option, rhythm pass.

## Layout C, local guide led
File: layout-c.html
Story: Hudson Valley specificity, county health department review, engineered plans, rock and groundwater for septic, model numbers and warranty terms for HVAC, guides below the fold feeding one form.
Funnel: hero form, fee disclosure strip under hero, timed steps, sample verdicts, methodology and limits, four-guide index, FAQ, final CTA, towns footer.
Steals: FairQuoteFinder guide index, Septic 2030 county pages, HVACFIND methodology, Canyon fee placement, HomeQuoteWise sample before contact, Vinco response clock.
Homeowner verdict round 1: Maybe. Objections: six guides smelled like SEO funnel, sample dodged price and was septic only, Mason unidentified with letter avatar, no retention policy, mobile form buried, polished AI cadence.
Fixes applied: avatar removed, Mason Bonn and email and limits, HVAC sample with total and price call plus fair example, guides cut six to four with funnel sentences deleted, privacy block under form, sticky mobile CTA, slogans cut and contractions in, vetting line added.

## Layout D, homeowner page plus separate contractor page
Files: layout-d-home.html, layout-d-contractor.html
Story home: named human reads the quote, plain verdict fair, high, or worth a second quote, arithmetic of who pays shown in hero.
Story contractor: one homeowner who got a verdict and approved your firm by name, stated price, valid-lead definition, returns, vetting printed before application.
Funnel home: hero form, timed steps, sample verdicts septic and HVAC, scope checklists, disclosure table, FAQ, closing CTA. Only bridge is one footer link, For contractors.
Funnel contractor: price card in hero, valid introduction table, masked sample lead, 72-hour returns, vetting checklist, onboarding, FAQ, apply form. No homeowner copy beyond contract definitions.
Steals: WhenLeads price card, valid lead, returns, masked sample, invoice per claim. Canyon fee disclosure. HomeQuoteWise sample output. Vinco and FairQuoteFinder checklist copy. Wildflower named human.
Homeowner verdict round 1: Maybe, closer to yes than C. Objections: fee buried below sample, sharing terms muddy and contradictory, Woodstock missing, septic-only sample, fake stamp, contractor claim window meant job could be offered around without homeowner knowing, approval was not of a named firm.
Fixes applied: fee in hero, exact sharing terms consistent in consent, microcopy, disclosure, FAQ, named-firm approval everywhere on both pages, Woodstock added, HVAC fair sample added, stamp removed, identity and vetting on homeowner page, contractor mechanics rewritten so homeowner approves firm by name before offer and decline returns to homeowner before any other offer, masked sample now summary only with photo not sent and first contractor name not shared.

## Executive gut check
All four pass funnel clarity: who it is for, what to send, what comes back, when, cost, who pays, next step, answerable in the first screen after revision. Disclosure exact on every page. No invented testimonials, reviews, savings, licenses, volumes, or credentials. Logo swap breaks on towns, county review, rock and groundwater, Mason Bonn, hours, and fees.

Open decisions for Mason before any version goes live:
1. Identity depth: photo, town, background line, and a textable phone number on the page. Both reviewers named this the largest remaining hole. Nothing was invented to fill it.
2. Privacy policy page must match the printed terms: 30-day photo deletion, photo never sent to contractor, summary only after named-firm approval, STOP ends texts.
3. Contractor terms assumed on D contractor page: 8-hour claim window, invoice due within 72 hours of claim, introductions pause while past due.
4. Named-firm approval sequencing: Mason needs a vetted named firm in hand before the ask, a decline restarts homeowner approval. Copy on D matches that order on both pages, and A, B, C now promise the same.
5. FormKeep endpoint in forms is the existing placeholder from the live build, verify before deploy. Test submission still owed.

## Revision Dec 11, Mason feedback round 2

Direction: brand service voice, Mason Bonn once per page max, fear restored in hero, funnel and CTA strengthened, privacy photo itself never sent, deleted 30 days, job summary after named-firm approval.

Verified: Mason count 1 on all five files, em dashes 0.
Headlines: A five-figure quote, one opinion, discount expires tonight. B same with And. C quote can get expensive after you sign it. D home quote might be fair, might be thousands too high. D contractor stop racing four other firms.

Homeowner re-review: Rhinebeck septic A Yes, B Yes, C Maybe, D Maybe leaning yes. Woodstock HVAC D Yes strongest, C Yes, B Maybe, A Maybe leaning no.
Worst AI lines flagged by both reviewers were cut or rewritten after review.
Open hole both reviewers: identity depth, photo, town, background, callable number. Nothing invented. Contractor apply form posts to # in mockup, needs endpoint before live.
