# Accounts and services

No passwords, API keys or 2FA codes are recorded here, and none should be added. For each service: open the sign-in URL, ask Mason to sign in himself (in a browser you can see, or he signs in and shares the screen or result), then check the "verify" items. Do not change settings during the check.

Account email for most services: Mason's personal Gmail (Mason will confirm which). Business mailbox: mason@pricecheckpros.com.

## Live and in use

### 1. Porkbun (domain registrar)
- Sign in: https://porkbun.com/account/login
- Account: username `masonbonn`
- Controls: registration of pricecheckpros.com, renewal, WHOIS privacy, nameservers.
- Known state: registered Dec 10, 2026 (invoice 12960453, $11.81), expires Dec 10, 2027, auto-renew on, free WHOIS privacy. Nameservers point to Cloudflare: `lou.ns.cloudflare.com`, `poppy.ns.cloudflare.com`.
- Verify: auto-renew still on, nameservers unchanged, payment method valid before Dec 2027.
- Never: change nameservers without Mason's OK.

### 2. Cloudflare (DNS and hosting)
- Sign in: https://dash.cloudflare.com/login
- Account: Mason's, Free plan.
- Controls: DNS zone pricecheckpros.com; Pages project `pricecheckpros` (hosting); SSL.
- Known state (checked by API Dec 14, 2026):
  - Pages project `pricecheckpros`, domains `pricecheckpros.pages.dev`, `pricecheckpros.com`, `www.pricecheckpros.com`.
  - Production deployment `9c3acc72` (Dec 11) serves apex and www. This is the old V1 page.
  - Latest preview `4ee62193` on branch alias `preview-homeowner-v2` → https://preview-homeowner-v2.pricecheckpros.pages.dev
  - No Git integration; deploys are direct uploads.
  - DNS: Pages records for apex and www, Zoho MX (mx.zoho.com 10, mx2 20, mx3 50), SPF TXT, DKIM TXT selector `zoho`. Read the actual values in the dashboard; do not rebuild them from notes.
- Verify: Workers & Pages → pricecheckpros → Deployments matches the above; DNS records present.
- Tooling note: Claude used a Cloudflare API connector (MCP) on Mason's account. A new model needs either the dashboard or an API token Mason creates (scoped to Pages edit + DNS read).
- Later: once PR #1 merges, the Pages project needs environment variables `QUO_API_KEY`, `QUO_FROM` (the 845 number), optional `FORMKEEP_URL`, `OPEN_HOUR` (default 8), `CLOSE_HOUR` (default 20), and optional KV binding `TEXT_LOG` (stops duplicate texts). Set them as encrypted secrets in Settings → Variables. Mason enters the API key himself.

### 3. FormKeep (form submissions)
- Sign in: https://formkeep.com/login
- Form: "Price Check Pros quote uploads", endpoint `https://formkeep.com/f/f2e9e1c1b687`.
- Plan: Free. File uploads on, 100 submissions/month, 100 MB, 30-day retention. Redirect to a custom thanks page is paid-only (we show an on-page confirmation instead).
- Known state: email verified (Dec 11). Test submissions from preview landed.
- Verify: endpoint exists, notification email goes where Mason wants, recent test entries, attachment opens.
- Connector: FormKeep offers a remote MCP at https://formkeep.com/mcp. Mason was going to add it as a custom connector; confirm whether he did.
- Watch: 100/month cap and 30-day retention matter once ads run. Export leads into the tracker regularly.

### 4. Zoho Mail (business email)
- Sign in: https://mail.zoho.com (mailbox) and https://mailadmin.zoho.com (admin, domain, DKIM)
- Mailbox: mason@pricecheckpros.com, Super Admin. Display name "mason".
- Plan: Mail Free. No IMAP/POP (Mail Lite, about $1/month, adds it; not approved).
- Known state: domain verified, MX/SPF/DKIM verified Dec 10. 2FA was off on Dec 11. A Zoho Mail API connector worked for Claude.
- Verify: send and receive test to Gmail and Outlook, check spam folders.
- Suggest: turning on 2FA (ask Mason first).

### 5. GitHub (site code)
- Sign in: https://github.com/login
- Account: `MasonBonn`. Repo: https://github.com/MasonBonn/pricecheckpros-site (private).
- Branches: `main` (= live V1), `preview/homeowner-v2` (new page), `claude/project-thread-jjgnrc` (PR #1, texting handler), `claude/project-thread-z1nkcr` (this handoff package copy).
- Verify: PR #1 still open, branches as listed.

### 6. Claude (where the earlier work lives)
- Sign in: https://claude.ai
- The project "Price Check Pros" holds the threads, project memory and the plan docs (artifacts) listed in file 04. Artifact links open only for Mason's signed-in account. If the new model cannot open them, ask Mason to open each and download or print to PDF.
- Shared project folder (this package lives there): `takeover/`, `handoff/`, `copy/`, `site-review/`.

## Chosen, not yet created

### 7. Quo, formerly OpenPhone (business number and texting)
- Sign up: https://www.quo.com (Mason creates the account)
- Plan chosen: Starter, about $15/month billed annually, one 845 (Hudson Valley) number.
- Carrier registration: A2P 10DLC "Low Volume Standard", about $19.50 once + $1.50/month. Needs a free EIN (https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online). Registration wording is in the texting plan doc.
- API: Mason creates an API key in Quo settings and adds prepaid credit; texts cost about $0.01 per segment.
- Risk: carriers reject "lead generation" campaigns. Describe the use as replies to the homeowner about their own quote; share their number with a contractor only after they text YES.

## Not created yet (Mason approves before any of these)
- Analytics / ad pixel: none installed. Decision pending.
- Ad accounts (Meta, Nextdoor, Google Ads, Craigslist): none. No spend.
- Contractor CRM: none. Tracker is `../handoff/assets/tracking.csv`.
- Hudson Valley virtual mailbox / address: later.
- Legal entity / business name for the privacy page: open question.
