# Rules and voice

## Approval gates (Mason approves each exact step first)
- Production deploys, merges to `main` that will be deployed
- DNS, domain, form endpoint or mail settings
- Any spend: ads, subscriptions, upgrades
- Any outreach: contractors, publishers, referral partners
- Any contact with a homeowner
- Changes to the locked disclosure or privacy terms

Free to do without asking: preview deploys, branches and PRs, drafts, research, plan docs. Say what you did afterwards.

## Credentials
- Never ask Mason to paste a password, API key or 2FA code into chat. He signs in himself, or enters secrets directly into the service (for example Cloudflare encrypted variables).
- Never store credentials in files, code, commits or this package.
- If a login fails or a security prompt appears, stop and ask Mason. Do not reset passwords or recovery settings.

## Locked text
- Disclosure at the form: "Free to you. Contractors pay us for introductions. We are not a contractor."
- Privacy: "Your information stays with our team unless you approve a contractor by name." Photo never sent to the contractor, deleted within 30 days, STOP ends texts.
- Privacy page must carry, word for word: "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties."
- SMS consent stays clear at the submit button.

## Claims
- No invented proof: no testimonials, reviews, savings figures, licenses, traffic numbers or price ranges without data. Sample verdicts are labeled as samples.
- No "high" verdict wording that implies price data we don't have. Never "we'll tell you to sign".
- Avoid: "consumer protection", "no loyalties", "proprietary", "best in your area", "work speaks for itself", "we earn the same either way", "in-house contractors", "advisors/consultants".
- Only name checks we actually perform.
- Homeowner and contractor audiences never share a page. Contractor page gets its own URL.

## Voice (Mason hates AI-sounding copy)
- Zero em dashes.
- No stock AI vocabulary ("seamless", "empower", "navigate", "peace of mind", etc.). See `handoff/assets/ai-writing-tells-2026-12-11.md` and the anti-AI checklist in the copy rewrite doc.
- No mirrored pairs ("Sometimes X. Sometimes Y."), no fragment-pair headlines ("Three steps, all by text."), no "A plain answer, and the questions worth asking."
- Logo swap test: if a competitor could put their logo on the line unchanged, rewrite it.
- Helping hand, confident, specific. Trustworthy, not over-explained. Write for easy converters, not the most skeptical reader.
- Mason's name: first name only, small. Story signed "Mason".
- Read copy out loud before showing it.

## Working style Mason wants
- Lead with the answer. Short, plain replies.
- Push back from your own point of view, including on Mason's answers.
- Mason creates accounts; the AI does the system work once he is signed in.
