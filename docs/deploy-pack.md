# Price Check Pros deploy pack, Dec 10, 2026

Domain: pricecheckpros.com, Porkbun invoice 12960453, paid $11.81, expires 2027-12-10, auto-renew enrolled.
Status: no purchases, no account creation, no DNS changes in this pack. Mason login step required for Porkbun, Cloudflare or Netlify, form provider, and email provider.

## Recommended stack, pilot

1. Hosting: Cloudflare Pages, $0.
2. Form endpoint: FormKeep Free, $0, 100 submissions per month, file uploads included, 100 MB total file storage, 10 MB per file, 30 days history. Source: formkeep.com pricing, updated Nov 30, 2026.
3. Email: Zoho Mail Forever Free for mason@pricecheckpros.com, up to 5 users, 5 GB per user, web and mobile apps only, no IMAP or POP. Fallback: Porkbun free forwarding to existing inbox, receive only. Paid upgrade path: Zoho Mail Lite about $12 per year, Porkbun Email $36 per year, Google Workspace $84 per year.
4. Phone: Google Voice free for pilot, or business number about $15 per month class. Texting at scale needs A2P registration if using Twilio style numbers.
5. Tracking: tracking.csv in this folder, plus UTM fields captured in the form.

Total new spend to launch on recommended stack: $0 beyond domain already paid. Ad test budget separate.

## Landing page final copy status

File: index.html. Disclosure corrected and locked:
- Hero line: Free to you. Contractors pay us for introductions. We are not a contractor.
- Footer: Price Check Pros is a referral service, not a contractor. We do not perform septic or HVAC work and we are not a party to your contract. Contractors pay us a referral fee for introductions. You pay us nothing for the price check.
Do not use: pays only if hired, pays if they earn the job, vetted, best, guaranteed savings. Fee trigger is pay per qualified lead introduction, planning anchors $200 septic and $125 HVAC.

Form fields final: ZIP, trade, quote amount range, signed or deposit, photo or PDF upload, name, mobile, timing, unchecked consent checkbox, honeypot field, hidden UTM fields filled from URL parameters.
Before ads: replace REPLACE_WITH_FORM_ENDPOINT with the FormKeep endpoint URL, set redirect to thanks.html if provider supports it, send test submission with a real phone photo, confirm email notification lands and file opens.

Files added: thanks.html, privacy.html. Footer links to privacy.html.

## Form endpoint options, checked Dec 10, 2026

1. FormKeep Free: $0, 100 submissions per month, unlimited forms, file uploads 100 MB total, 10 MB per file, 30 days history, spam filtering, CSV export. Paid Starter $15 per month, 2,000 submissions, 5 GB files. Best fit: keeps custom landing page, upload works free.
2. Tally Free: $0, unlimited forms and submissions under fair use, file uploads 10 MB per file, Tally branding on free, custom domain needs Pro $29 per month. Best fit: backup if FormKeep account creation stalls. Form lives on Tally page or embed, weaker brand control.
3. Netlify Forms: $0 on credit based plans, submissions free and unlimited, file upload 8 MB per request, one file per field. Requires hosting the site on Netlify. Best fit: if Mason prefers Netlify over Cloudflare Pages, one account covers hosting and forms.
4. Formspree: Free $0, 50 submissions, no file uploads. Uploads start Personal $15 per month. Reject for pilot, upload is the product.
5. Web3Forms: Free $0, 250 submissions, no file uploads. Uploads start Pro $15 per month or $149 per year. Reject for pilot on same ground.

Privacy note for any endpoint: quote photos can carry names, addresses, and account numbers. Tell homeowners to cross out personal details. Download files to controlled storage, delete from provider dashboard after triage where provider allows, never forward raw photo to contractor without removing personal details and getting homeowner approval for the named introduction.

## Email setup, mason@pricecheckpros.com

Option A, recommended: Zoho Mail Forever Free.
Steps after Mason creates account: add domain, verify ownership with TXT record Zoho gives, create mason@pricecheckpros.com, add MX, SPF, DKIM, DMARC records below, send and receive test mail, set signature: Mason, Price Check Pros, pricecheckpros.com.
Limits: web and mobile apps only, no IMAP or POP, one domain, up to 5 users, 5 GB per user. Confirm free plan availability in Zoho data center at signup.

Option B, fastest: Porkbun email forwarding, free, up to 20 forwards. mason@pricecheckpros.com forwards to existing inbox. Receive only, cannot send as mason@pricecheckpros.com from that setup. Good for day one, weak for contractor outreach credibility.

Option C, paid clean: Google Workspace Business Starter $7 per user per month annual, $84 per year. Gmail interface, best deliverability. Buy after first lead revenue, not before.

## DNS records

Important: records go where nameservers point. If nameservers move to Cloudflare, all records below live in Cloudflare DNS. If nameservers stay at Porkbun, records live in Porkbun DNS. Do not split.

### Path 1, Cloudflare Pages, recommended

Apex domain on Pages requires the domain as a Cloudflare zone. Steps:
1. Mason creates Cloudflare account, adds pricecheckpros.com as zone, Cloudflare assigns two nameservers.
2. In Porkbun, change nameservers to the two Cloudflare nameservers. This is the Mason login step. Registration stays at Porkbun, only DNS moves.
3. Create Pages project, upload index.html, thanks.html, privacy.html, or connect repo later. Project gets a pages.dev hostname, for example pricecheckpros.pages.dev. Exact hostname comes from Cloudflare at creation.
4. Pages project, Custom domains, add pricecheckpros.com and www.pricecheckpros.com. Cloudflare creates records when zone is on same account.
5. Verify records exist:
- Type CNAME, Name @, Target YOUR_PROJECT.pages.dev, Proxy on. Cloudflare flattens apex CNAME.
- Type CNAME, Name www, Target YOUR_PROJECT.pages.dev, Proxy on. Or redirect www to apex with Bulk Redirect and proxied placeholder A record 192.0.2.1. Simpler pilot: both hostnames serve site.
6. SSL: Cloudflare provisions certificate. Force HTTPS in Cloudflare settings after certificate active.
7. Email records in Cloudflare DNS, proxy off for mail records:
- MX @ mx.zoho.com priority 10
- MX @ mx2.zoho.com priority 20
- MX @ mx3.zoho.com priority 50
- TXT @ v=spf1 include:zohomail.com ~all
- TXT zoho verification value from Zoho console, name @
- TXT DKIM selector record from Zoho console, name SELECTOR._domainkey, value from console
- TXT _dmarc v=DMARC1; p=none; rua=mailto:mason@pricecheckpros.com
Copy MX, SPF, DKIM values from Zoho Admin Console for the account data center. Values above are Zoho US defaults, console wins if different. One SPF record only. Delete any leftover MX records from forwarding setup before Zoho goes live, lower priority number wins delivery.

### Path 2, stay on Porkbun DNS

Use if Mason does not want nameserver move. Porkbun supports ALIAS records at apex.
Hosting choices on Porkbun DNS:
- Netlify: add custom domain in Netlify, Netlify gives target hostname. Records: ALIAS @ to Netlify target if Netlify instructs apex ALIAS, CNAME www to YOUR_SITE.netlify.app. Follow exact values Netlify shows at setup, they vary by site.
- Carrd: $19 per year, custom domain and forms included. Records per Carrd instructions at setup, typically A or CNAME values Carrd provides. Confirm file upload support in Carrd form before paying, upload requirement may kill this path.
- Porkbun static or web hosting: check current product and price inside Porkbun account at setup. No price verified in this pack, do not buy blind.
Email records same Zoho set above, entered in Porkbun DNS instead. Porkbun forwarding and Zoho MX cannot both own delivery. Pick one.

## Ad launch checklist

Pre launch gates, all must pass:
1. Site loads on pricecheckpros.com and www, HTTPS valid, mobile form usable one handed.
2. Test submission end to end: photo upload, notification email, file opens, lead coded in tracking.csv, consent checkbox unchecked by default.
3. mason@pricecheckpros.com sends and receives. Test to Gmail and Outlook addresses, check spam folder.
4. Phone number live, voicemail greeting names Price Check Pros, text reply template ready.
5. Privacy page live, disclosure lines match footer and hero, no vetted or savings claims anywhere.
6. Service area set: Dutchess and Ulster County pilot. ZIP list loaded for triage, out of area leads get polite decline template.
7. Contractor call list ready before spend: verified Hudson Valley septic and HVAC firms, owner or manager names, phone numbers. No outreach until hot lead in hand, per demand first decision.
8. Response SLA posted internally: text within 15 minutes in posted hours, verdict same day.

Test budget $500 split: Meta $280, Nextdoor $120, Craigslist $30, Google capped $50, partner posts $20.
Kill lines: channel stops after $150 with zero qualified leads. Cost per qualified lead over $70 septic or $55 HVAC stops channel.
UTM convention: utm_source, utm_medium, utm_campaign with trade and county, for example utm_source=meta, utm_medium=cpc, utm_campaign=septic_dutchess. Form captures UTM fields into submission.
Ad copy set: six ads in build-pack.md. Every ad carries: Free second-quote referral. Not a contractor. Landing page carries full disclosure.

Daily during test: check form notifications morning and evening, code every lead in tracking.csv same day, log spend by channel, compute cost per qualified lead, stop channels at kill lines without debate.

## Tracking

tracking.csv fields cover source, campaign, trade, ZIP, town, amount range, signed status, timeline, photo received, qualified, disqualify reason, verdict, intro approved, contractor sent to, lead price, acquisition cost allocated, contacted 24h, quoted, hired, dispute, paid review fields, notes.
Add UTM columns at first real lead if provider export needs mapping. Weekly rollup: submissions, qualified rate, cost per qualified by channel and trade, intro rate, contractor acceptance, dispute rate, revenue per qualified lead.

## Exact next approvals from Mason

1. Hosting path: Cloudflare Pages with nameserver move to Cloudflare, recommended, or stay on Porkbun DNS with Netlify.
2. Account creation logins: Cloudflare, FormKeep, Zoho. Mason creates accounts or enters passwords in secure cards. No passwords in chat.
3. Nameserver change at Porkbun if Cloudflare path picked. Registration and auto-renew stay at Porkbun.
4. Email choice: Zoho free mailbox, recommended, or Porkbun forwarding day one.
5. Phone choice: Google Voice free or paid business number.
6. Ad budget release: $500 test split above, separate approval after pre launch gates pass.
7. Optional paid review: launch free only, add $79 deep review after free verdict later. No approval needed now.
