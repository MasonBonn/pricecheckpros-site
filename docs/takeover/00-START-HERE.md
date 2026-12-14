# Price Check Pros: takeover package, start here

Prepared December 14, 2026, for whichever AI model or agent picks up this project from Claude.
Owner: Mason Bonn. Everything in this folder is current as of that date unless a line says otherwise.

## Read in this order

| # | File | What it gives you |
|---|------|-------------------|
| 0 | `00-START-HERE.md` (this file) | The start prompt and your first-session routine |
| 1 | `01-STATE-OF-PLAY.md` | What the business is, every decision Mason has made, what is built and where it stands |
| 2 | `02-ACCOUNTS-AND-SERVICES.md` | Every service, its sign-in URL, the account name, what to check once signed in |
| 3 | `03-OPEN-WORK-AND-QUESTIONS.md` | Open work in priority order, questions waiting on Mason, risks |
| 4 | `04-DOCS-AND-FILES-INDEX.md` | Every plan doc, file and code branch, with what each one is for |
| 5 | `05-RULES-AND-VOICE.md` | Hard rules, approval gates, copy voice rules |

Older material: `../handoff/` holds the original December 11 handoff (HANDOFF.md, ACCOUNTS-AND-ACCESS.md). It is partly out of date. Where it conflicts with this folder, this folder wins. `01-STATE-OF-PLAY.md` lists what changed.

No passwords, API keys or 2FA codes are in this package, and none should ever be added. Ask Mason to sign in.

---

## Start prompt (Mason pastes this to the new model)

> You are taking over Price Check Pros, a free "check your contractor quote" service for homeowners in the Hudson Valley, NY (Dutchess and Ulster counties pilot). Homeowners send a photo of a big home quote (HVAC, roofing, windows and siding, septic). We text back a plain verdict, and if a second quote makes sense we introduce one vetted local contractor, who pays us per introduction. I am Mason, the owner.
>
> The attached folder is your handoff package. Read the files in the order listed in 00-START-HERE.md before doing anything else.
>
> Then do this first session, in order:
> 1. Tell me in a short summary what you understood: the business, what is live, what is on preview, and the top 5 open items. Flag anything in the package that looks wrong or contradictory.
> 2. Walk the service list in 02-ACCOUNTS-AND-SERVICES.md one service at a time. For each: open the sign-in URL (or ask me to), ask me to sign in myself, then check the "verify once signed in" items and tell me what matches and what changed. Never ask me to paste a password into chat. Do not change any setting during this check.
> 3. Open the live site and the preview site and compare them against the package.
> 4. Write me one short "verified state" note: what is confirmed, what drifted, what you could not reach.
> 5. Then propose what to work on next from 03-OPEN-WORK-AND-QUESTIONS.md, with your own view. Push back on the plan where you disagree; I want that.
>
> Rules: no production deploy, DNS change, form change, mail change, spend, ad launch, contractor outreach or homeowner contact without my OK for that exact step. Preview deploys are fine. No invented proof (reviews, savings numbers, licenses). Follow the voice rules in 05-RULES-AND-VOICE.md for any copy.

---

## First-session checklist for the new model

- [ ] Read files 01 to 05.
- [ ] Open https://pricecheckpros.com (live, old V1 page) and https://preview-homeowner-v2.pricecheckpros.pages.dev (new page, not live).
- [ ] Open the GitHub repo https://github.com/MasonBonn/pricecheckpros-site, look at branches `main`, `preview/homeowner-v2`, and open PR #1.
- [ ] Cloudflare: ask Mason to sign in at https://dash.cloudflare.com, confirm production deployment is still `9c3acc72` and preview `4ee62193`.
- [ ] FormKeep: ask Mason to sign in at https://formkeep.com, confirm form endpoint `f2e9e1c1b687` exists and email is verified.
- [ ] Zoho Mail: ask Mason to sign in at https://mail.zoho.com as mason@pricecheckpros.com, confirm send and receive.
- [ ] Porkbun: ask Mason to sign in at https://porkbun.com, confirm domain, auto-renew, nameservers.
- [ ] Ask Mason which of the "waiting on Mason" items in file 03 he has done since December 11 (EIN, Quo account, story veto, budget pick).
- [ ] Post the verified state note and a proposed next step.
