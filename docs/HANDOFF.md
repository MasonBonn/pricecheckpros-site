# Price Check Pros master handoff

Prepared December 11, 2026. Mason Bonn owns the business. Tally is the mastermind and keeps strategy, pricing, and go or no-go decisions with Mason. Claude executes website work: design, copy implementation, page builds, deploys Mason approves, and technical setup Mason approves.

Read this file first. Then read ACCOUNTS-AND-ACCESS.md before touching any account. Assets in this package: four homeowner layout mockups, one contractor mockup, matching privacy draft, review notes, comparable site research, build pack, deploy pack, live page copies, tracking sheet template, AI writing tells research.

## What the business is

Price Check Pros is a referral service for homeowners holding a septic replacement quote or an HVAC replacement quote. The homeowner sends a photo of the quote. Price Check Pros reads the scope and the price and texts back a plain verdict: fair, high, or worth a second quote, with questions to ask. If a second quote makes sense, Price Check Pros offers one introduction to one local firm, and only after the homeowner approves that firm by name.

Price Check Pros is not a contractor. It does not perform septic or HVAC work, does not diagnose soil, septic fields, or equipment from a photo, and is not a party to the homeowner contract.

Pilot: Dutchess County and Ulster County, New York. Trades: septic replacement and HVAC replacement. Demand first. Prove hot leads can be gotten at a price that works, then find contractors to sell introductions to. No contractor outreach has happened. No ads have run. No leads exist yet.

## Model and money

- Homeowner pays nothing for the price check.
- Contractor pays per qualified exclusive introduction: $200 septic, $125 HVAC. These are planning anchors from published small seller prices. They are the numbers printed on the mockups.
- Fee trigger is the introduction. The contractor pays whether or not the homeowner hires them. Copy must never say the contractor pays only if hired or only if they earn the job. That was an early draft error, corrected December 10, 2026.
- Exact disclosure line, locked: "Free to you. Contractors pay us for introductions. We are not a contractor."
- Footer disclosure: Price Check Pros is a referral service, not a contractor. We do not perform septic or HVAC work and we are not a party to your contract. Contractors pay us a referral fee for introductions. You pay us nothing for the price check.
- Optional $79 deep review after the free verdict was modeled and set aside for launch. Launch free first. Do not build a paid front door without Mason approval.
- Ad test budget prepared, not released: $500 total. Meta $280, Nextdoor $120, Craigslist $30, Google $50, partner posts $20. Kill lines: cost per qualified lead over $70 septic or $55 HVAC stops a channel. A channel stops after $150 with zero qualified leads.
- Vetting before a contractor gets an introduction: license where required, insurance, reviews, complaint check. Do not claim vetted, best, stars, or savings on the site without a real checklist behind the word and evidence on file.
- Contractor terms assumed on the contractor mockup, not yet approved as final: 8 hour claim window, invoice due within 72 hours of claim, introductions pause while past due, 72 hour returns for wrong contact, duplicate, outside area, or no real job. Mason confirms before these go live as binding terms.

## Goals

1. Prove demand. Get 2 or 3 hot qualified leads at an acquisition cost under the kill lines.
2. Convert proof into contractor sales. Mason makes sales calls if needed, with a real lead in hand.
3. Keep trust structural. Verdict first, contractor payment after, payment does not change the verdict, one firm at a time, named firm approval before anything moves.
4. Build a site that reads like a real local service. Polished, specific, calm. Fear in the message, restraint in the design.

## Homeowner funnel, step by step

1. Ad, post, or search result lands on the homeowner page. Homeowner and contractor audiences never mix on one page. The contractor page lives at a separate URL. The only bridge is one footer link, "For contractors".
2. First screen answers, without scrolling: who it is for, what to send, what comes back, when, what it costs, who pays, and the next step. Hero carries the form or a CTA that goes straight to the form.
3. Form fields, short on purpose: quote photo or PDF, ZIP code, trade, name, mobile phone, unchecked consent checkbox. No quote amount field. The uploaded quote carries the amount. Hidden UTM fields capture source, medium, and campaign. Honeypot field for spam.
4. Thanks page repeats the promise: text within 15 minutes during posted hours, 7 AM to 7 PM, 7 days a week. Verdict same day.
5. Triage: in area, homeowner, replacement job, unsigned or still deciding, timeline inside about 30 days, reachable. Code every lead in tracking.csv the same day.
6. Verdict by text: fair, high, or worth a second quote, plus the questions to ask the first contractor. A fair verdict gets said plainly. Fair sample verdicts appear on the mockups for this reason: only hold-off samples make the incentive look rigged.
7. Introduction offer: one named firm, homeowner approves or declines in the text thread. A decline returns to the homeowner before another firm is approached. Approval restarts for each new firm.
8. After approval, that one firm gets the homeowner name, number, and a job summary. Outcome codes at 24 hours, 7 days, 30 days: contacted, quoted, hired, lost, dispute.

## Contractor funnel, step by step

1. Separate page, separate URL. No homeowner funnel copy on it beyond contract definitions.
2. Price card in the hero: $200 septic introduction, $125 HVAC introduction, exclusive, one firm.
3. Valid introduction definition printed before application: in area, homeowner, replacement, reachable, approved the firm by name.
4. Masked sample lead shows what a contractor receives. Photo is not part of it. First contractor name is not part of it.
5. Return rules, claim window, invoice timing, vetting checklist, onboarding steps, FAQ, apply form.
6. The apply form in the mockup posts to "#" as a placeholder. It needs a real endpoint before the contractor page goes live. Mason approves the endpoint choice.

## Privacy terms, approved by Mason December 11, 2026

These terms stand. Ship the matching privacy page, assets/privacy-draft.html, with whichever layout Mason picks. The live privacy.html is out of date: it lists old form fields and implies a contractor may see the quote. Replace it in the same deploy as the picked layout.

- Cover your address or account numbers in the photo before uploading, if you want.
- The photo itself is never sent to a contractor.
- The photo is deleted within 30 days.
- The name of the contractor who wrote the quote is never shared.
- Nothing goes to another firm until the homeowner approves that firm by name in the text thread.
- After approval, that one firm gets the homeowner name, number, and a job summary.
- Information is not sold to lead marketplaces and is not sent to multiple contractors.
- Reply STOP and the texts end.

One operating detail stays off the page: quote details are pulled into the job summary in the background. Page language stays explicit that the photo itself will not be sent. Page language must not claim the details will not be sent, and must not cap the summary with only, whole list, or full package wording. Do not explain the extraction on the page.

## Message: fear, with facts

Mason rejected literal, weak second-quote messaging. The message is fear and broken process, claims pushed as far as they legally hold:

- A five-figure quote. One opinion. A discount that expires tonight.
- Tonight-only pricing is a sales tactic.
- Repair never priced before replacement was sold.
- Half down before county approval.
- Vague scope is where change orders live. One line and a total is not a quote.
- Paid placement platforms sell the homeowner to several firms at once. Ordering there follows payment. Price Check Pros is the opposite: one contractor, no auction, no phone spam, verdict before introduction. Name the contrast as a category. Do not name Angi or any platform in ad or page copy without a legal check.
- Do not sign a five-figure quote on one opinion.

Ad hooks prepared December 10: "Told the whole system has to go?", "Failed septic inspection? Selling the house?", "Does the discount expire tonight?", "One line and a total? Send a photo of the quote.", "Do not sign a five-figure quote on one opinion. Dutchess and Ulster homeowners, send the quote photo."

## Design direction, Mason feedback December 11, 2026

This feedback overrules earlier drafts. Follow it exactly.

- Brand service voice. Price Check Pros is a service with a process. Copy reads that way throughout.
- Mason name appears at most once per page, in an accountability or operator context. The revised mockups hold the count at 1 on all five files. Keep it there.
- No single-dude vibe. No first-person narration about one guy reading photos. That read unpolished and unconvincing, and Mason killed it.
- Polished and pretty. Design elements, spacing, typography, and hierarchy at production quality. Pages are built as if going live, with no option labels, concept labels, or meta commentary inside the page.
- No flashy lead-capture look. No popups, countdown timers, fake urgency widgets, stock-photo smiles, or star walls. Fear lives in the words and the facts. The design stays calm.
- Funnel and CTA stay obvious. Hero form, repeated CTAs into the form, sticky CTA on mobile that hides over the form where the layout uses one. Every section earns the next click or the submit.
- Sample output on the page, labeled illustrative. Homeowners see what a verdict looks like before sending a quote. Include a fair verdict sample.
- Checklists over claims. Septic seven items, HVAC six items, red flags paired with the exact question to ask.
- Local specificity. Dutchess and Ulster towns, county health department review, engineered plans, rock and groundwater for septic, model numbers and warranty terms for HVAC.
- No invented proof. No testimonials, reviews, savings figures, licenses, volumes, or credentials that do not exist. Sample verdicts stay labeled as samples.

Open identity decision, Mason call, nothing invented to fill it: photo, town, background line, and a textable phone number on the page. Two homeowner reviewers named this the largest remaining hole. Claude asks Mason. Claude does not invent a bio.

## Copy rules

Full research: assets/ai-writing-tells-2026-12-11.md. Mason said earlier copy sounded AI-written. These rules are the fix.

- Logo swap test: swap in a competitor name and another county. The page must break in at least three places on facts only this business can state: towns, county review, rock and groundwater, hours, fees, operator name.
- Fix order: facts first, structure second, word swaps last. Every claim tied to a number, hour, fee, town, name, or document.
- Say what happens after submit. Say what we do not do. Sample output over promises. Disclosure exact where money changes hands. FAQ in homeowner words.
- No em dashes. Anywhere. Use commas, periods, colons, parentheses.
- No stock AI vocabulary as defaults: delve, tapestry, testament, underscore, landscape, realm, intricate, meticulous, pivotal, crucial, vibrant, foster, enhance, bolster, garner, showcase, robust, seamless, comprehensive, holistic, leverage, utilize, facilitate, streamline, unlock, harness, empower, groundbreaking, cutting-edge, ever-evolving.
- No stock phrases: it is important to note, at its core, when it comes to, plays a key role, deep dive, let us unpack, in the realm of.
- No negative parallelism as a construction. No rule of three by habit. No participial tails. No summary closers. No hedge stacks. No vague attribution.
- Rhythm: uneven sentence lengths, a short punch next to a longer run, contractions where natural. One claim per sentence in uniform lengths reads as AI even when the words are clean. Read copy out loud before shipping.
- Bold at most the single most important item in a section. Headings in sentence case. Lists only where content is genuinely list shaped.
- Detector scores are never a copy target. Never fake typos or contractions to look human.
- Before publish: rhythm pass out loud and a self-check against this list. Any fix item blocks publish.

## Sites to emulate, and what to steal

Full research with URLs: assets/comparable-sites-research-2026-12-11.md, ten comparables checked on live pages December 11, 2026.

1. Canyon Comfort, canyoncomfort.com/hvac-second-opinion. Steal exact fee disclosure: they print $250 or $500 referral fees and a homeowner rebate. Price Check Pros prints $200 and $125 in the hero. Also steal: fair quote gets called fair, recommend getting more quotes anyway.
2. WhenLeads plus Septic 2030, whenleads.com/industries/septic/pricing. Operating model template. Steal public contractor price card, valid lead definition, 72 hour return rules, claim window, masked sample leads, one professional not three companies. Their septic prices: $300 repair or replacement, $120 upgrade, $85 inspection, exclusive.
3. HomeQuoteWise, app.contractornerds.com/quote-checker. Steal sample verdict preview, red flag paired with exact question, deletion promise with a number of days. Sub-scores read as fake precision to reviewers here, so checklist counts replaced them.
4. FairQuoteFinder, fairquotefinder.com. Steal upload-verdict funnel, verdict written before any contractor sees the lead, guide roadmap: red flags, how to read a quote, compare quotes, normal deposit, 3 day cancel rights, license lookup, septic and HVAC versions.
5. HVACFIND, hvacfind.com. Steal named methodology with sources, privacy line at the upload point, checklist counts. Do not publish local price ranges before real quote data supports them.
6. Wildflower Climate, wildflowerclimate.com/second-opinion. Steal ballpark before contact info, published ranges in the open, even-if-fair honesty, answers library by homeowner question.
7. Vinco Mechanical, vincomechanical.com/second-opinion. Steal seven items checklist format with local detail, response cutoff stated in hours, introduction only if approved.
8. SwiftPro, goswiftpro.com/secondopinion. Steal two path funnel, five field form, worst case line: worst case, you find out your quote was fair.
9. Abraham AC, abrahamac.com/free-second-opinion. Steal quick answer box, complete quote includes list.
10. Angi, contrast only. Shared leads, speed race, paid ordering. Price Check Pros pitch is the opposite. Category contrast, no named attack without legal check.

Patterns that hold across the set: trust is structural in one sentence. Free pairs with speed, writing, no sign-up, or even-if-fair. Sample output sells the check. Checklists beat claims. SEO is guides plus local pages ending in the same funnel, never blog filler. Best disclosure goes exact dollars.

## Layouts: status

Four homeowner layouts plus one contractor page, revised December 11 after Mason feedback, homeowner re-reviewed. Files in assets/. Standalone HTML, inline CSS, mobile responsive, no external assets, no em dashes, name count 1 per file.

- Layout A, verdict and sample led. Headline: "A five-figure quote. One opinion. A discount that expires tonight." Fear panel in hero, hero form, sample verdicts including fair at $0, four timed steps, fee table, checklists, FAQ, sticky mobile CTA. Reviewer split: Rhinebeck septic, 54, yes. Woodstock HVAC, 61, maybe leaning no, reads septic first.
- Layout B, checklist and authority led. Headline: "A five-figure quote. One opinion. And the discount expires tonight." Septic seven and HVAC six checklists behind a trade toggle, five red flags with exact questions, hero form plus final form. Rhinebeck yes, strongest voice. Woodstock maybe, checklist can leak the funnel.
- Layout C, local guide led. Headline: "That quote can get expensive after you sign it." County and soil specificity, sample verdicts with price calls, methodology and limits, four-guide index below the fold, towns footer. Rhinebeck maybe. Woodstock yes.
- Layout D homeowner, calmest funnel. Headline: "That quote might be fair. It might be thousands too high." Fee arithmetic in hero, septic and HVAC samples, disclosure table, FAQ, one footer link to the contractor page. Rhinebeck maybe leaning yes. Woodstock yes, strongest.
- Layout D contractor, separate page. Headline: "Stop racing four other firms to the same homeowner." Price card in hero, valid lead definition, masked sample, returns, vetting checklist, apply form with placeholder endpoint.

Mason has not picked a layout or a combination yet. Claude does not pick for him. When Mason picks, build that version for production, ship the matching privacy page in the same deploy, and keep the other layouts in the package as reference.

## Live site versus mockups

Live at pricecheckpros.com since December 10, 2026, redesigned and redeployed December 11, 2026. Cloudflare Pages production deployment 9c3acc72. Live form fields: photo or PDF, ZIP, trade, name, mobile phone, consent. Live page carries the 7 AM to 7 PM promise and the corrected disclosure. Live privacy.html is the old version and contradicts the approved terms. The mockups are the design direction. The live site is the placeholder that holds the domain until Mason picks a layout.

Known live gaps, held on purpose December 11: no analytics or ad pixel, phone only with no email fallback, photo upload optional, ZIP has no validation, FormKeep redirect to thanks page unconfirmed. Mason held these fixes for the holistic design pass. Claude raises them again when the picked layout is built, and fixes what Mason approves.

## Stack, platforms, accounts

Account details and access instructions: ACCOUNTS-AND-ACCESS.md. Summary here.

- Domain: pricecheckpros.com at Porkbun. Invoice 12960453, paid $11.81 December 10, 2026, one year, expires December 10, 2027, free WHOIS privacy, no add-ons, auto-renew enrolled. Porkbun username masonbonn, account email Masontbonn@gmail.com.
- DNS and hosting: Cloudflare, account email Masontbonn@gmail.com, Free plan. Nameservers lou.ns.cloudflare.com and poppy.ns.cloudflare.com, set at Porkbun. Pages project pricecheckpros, production at pricecheckpros.pages.dev, apex and www attached and serving. Static HTML deploy, no build step in the current setup.
- Form: FormKeep, form name "Price Check Pros quote uploads", endpoint https://formkeep.com/f/f2e9e1c1b687, wired into the live page and the homeowner mockups. Free plan: file uploads included, 100 submissions per month, 100 MB storage, 30 days data retention. FormKeep showed an email verification notice December 10. Verification completion is unconfirmed. Confirm it before ads.
- Email: Zoho Mail Free. Mailbox mason@pricecheckpros.com, Super Admin, active. DNS verified in Zoho December 10: MX @ priority 10 mx.zoho.com, 20 mx2.zoho.com, 50 mx3.zoho.com. SPF TXT @: v=spf1 include:zohomail.com include:_spf.porkbun.com ~all. DKIM selector zoho, verified. Exact DKIM value lives in the Zoho admin console and Cloudflare DNS. Read it there before reuse, do not reconstruct it from memory. Free plan has no IMAP or POP, so Apple Mail cannot connect. Access is the Zoho Mail app signed in as mason@pricecheckpros.com, or mail.zoho.com on the web. Mail Lite at about $1 per month billed annually adds IMAP. Not approved, skip unless Mason says otherwise.
- Analytics: none installed. No ad pixel. Mason approves before any tracker goes on the page.
- Phone: no business number chosen yet. Options priced December 10: Google Voice free, business number about $15 per month class, Twilio about $1.15 per month plus usage with A2P registration required for business texting. Mason picks.
- Tracking: tracking.csv template in assets/. UTM convention: utm_source, utm_medium, utm_campaign with trade and county, for example utm_source=meta, utm_medium=cpc, utm_campaign=septic_dutchess.

## Remaining gates before ads

All must pass, in this order, with Mason approval at each spend or identity step:

1. Mason picks layout or combination. Identity depth decided: photo, town, background line, textable number.
2. Picked layout built for production. Matching privacy page ships in the same deploy. Contractor page at its own URL if Mason wants it live, with a real apply endpoint.
3. Test submission end to end with a photo: form posts, notification email lands, file opens, lead codes into tracking, consent checkbox unchecked by default, thanks redirect confirmed.
4. FormKeep email verification confirmed complete.
5. Phone number chosen and live. Voicemail greeting names Price Check Pros. Text reply template ready.
6. mason@pricecheckpros.com sends and receives, checked against Gmail and Outlook, spam folder included.
7. Analytics or pixel decision made by Mason, installed only if he approves.
8. Mason releases the $500 ad budget. Separate approval. No ads before this.
9. Contractor call list prepared before spend: verified Hudson Valley septic and HVAC firms, owner or manager names, phone numbers. No outreach until a hot lead is in hand.

## Hard rules for Claude

- Ask Mason directly for every password, login, and 2FA code at the time of use. Details in ACCOUNTS-AND-ACCESS.md. No secret values exist in this package.
- No deploy, DNS change, form change, or mail change without Mason approval for that change.
- No spend. No ads. No contractor outreach. No homeowner contact. Mason approves each, separately.
- No invented proof, testimonials, reviews, savings, licenses, credentials, traffic numbers, or price ranges without data.
- Homeowner and contractor audiences never mix on one page.
- Disclosure and privacy language exactly as locked above. Any change goes back to Mason and Tally first.
- Strategy, pricing, and model changes return to Mason and Tally. Claude executes website work inside the decisions in this file.
- When a decision in this file conflicts with something Mason says in session, Mason in session wins, and Claude notes the change for Tally.
