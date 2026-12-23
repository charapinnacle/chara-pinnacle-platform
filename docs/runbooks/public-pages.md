# Runbook: public pages

FR-H1. The SOP (Public Website Publication, quarterly review, owner Marketing / Platform) has six steps, one output (the published pages), one KPI (accessibility violations, target 0 serious), one risk (outdated or non-compliant content) and two controls (the review workflow and the automated checks). The pages store nothing.

## 1. What is published

| Page | Address | Text |
|---|---|---|
| Home, For employers, How Chara Pinnacle works, Trust & Safety, About, Pricing | `/en`, `/en/employers`, `/en/how-it-works`, `/en/trust-safety`, `/en/about`, `/en/pricing` | in the code, `apps/web/app/[lang]/(public)/`; the For employers pricing teaser reads the plan records |
| Contact, Imprint | `/en/contact`, `/en/imprint` | text in the code, details from the settings of section 2 |
| Find Jobs, Vacancy | `/en/jobs`, `/en/jobs/<id>` | the open and visible vacancies (FR-C3, FR-C4) |
| Ten legal pages | `/en/legal/<slug>` | the published version in `public.legal_documents`; a page exists exactly when a published version of its lower-case slug exists; publishing, the draft banner and the change log are `legal-documents.md` (FR-H3) |

The header links, the menu and the footer links are in `apps/web/lib/public/navigation.ts`. Since U73 (OPEN_QUESTIONS.md D90, which replaces the header lists of P18 and P22) the header holds Find Jobs and For employers (For job seekers instead of both on the For employers page), Post a Job (where `getPostJobHref` leads), Sign in (or Go to my area and Log out), and from 1024 px How it works; the desktop has no Menu (owner, 15 October 2026, D90). Below 768 px only the logo, Post a Job, Sign in and the Menu button, and below 420 px Post a Job moves into the menu. The menu (`components/layout/site-menu.tsx`), a phone's only, is a modal side panel with Explore (Find Jobs, For employers, For job seekers, How Chara Pinnacle works), "Coming in a later phase" (the seven later items of the client's navigation as text with "Not yet available", never links) and Sign in / Sign up (FR-H1 AC12 and FR-H2 AC10 apply to the page content; the later-phase items of the menu are a recorded departure, D90); without JavaScript Menu is a link to `#site-menu` and the panel shows by `:target`. The footer is three quiet columns under the logo (U66, D83): Platform (Find Jobs, For employers, How Chara Pinnacle works, Pricing), Company (About, Trust & Safety, Contact) and Legal (Imprint, Privacy Policy, Terms of Service, Cookie Policy and All legal documents, which opens the index `/legal` with the version and date of each document; a signed-in person who is not an employer is not shown the Subscription and Billing Terms, FR-G6 AC5); Pricing, Trust & Safety, About and Contact are footer-only (P18). This replaces the header order of FR-H1 AC3. Every route renders per request (ADR-0004), so a change of a setting, of a legal text or of a plan record is on the page at the next request, without a release. The texts in the code are drafts until CHARA approves them (section 4); the Pricing page reads its plans from the database (FR-H2, `docs/runbooks/pricing.md`).

The Home page (U73, D90) is for the person looking for work, on the light page with hairlines between the sections and no photograph: the centred hero (the client's headline and line, the What and Where search, "Hiring? Post a job" to For employers), How it works (three steps of a candidate and one button to the candidate sign-up), the CHARA Passport ("One professional profile. Multiple opportunities." and four enforced facts), one employer band (Post a Job, For employers), the live figures from 100 when there are any (FR-H4, `CREDIBLE_MINIMUM` in `apps/web/lib/statistics/tiles.ts`) and the closing call on near-black (Join Chara Pinnacle, Start hiring). It lists no vacancy and asks no FAQ: the search leads to the vacancies. The For employers page (`/en/employers`, in the sitemap and the metadata list `apps/web/lib/seo/pages.ts`) holds the hero with Post a Job, From vacancy to hire in three steps, four enforced facts, the pricing teaser (the lowest public plan with a price from `public.v_plans`, its name and trial terms from its trial days, and a link to Pricing; without one, or when the read fails, only the link) and "Ready to hire?". The components are `apps/web/components/home/` and `apps/web/components/public/` and `docs/runbooks/design-system.md` section 12 holds the rules. The facts these pages state are checked against the product at each quarterly review of section 5: workers never pay (FR-G6), documents private and shared per application (FR-B3, FR-D1), the access log (FR-B5), invitations as administrator or member up to the team size of the plan (FR-A5, FR-G1), two-step verification for owners and administrators before applicants, the team, the company profile and billing (FR-A4; vacancy pages are not gated, FR-A4 AC3), time-limited document links, reports and moderation with a written statement of reasons (FR-F4, FR-C7). The removed claims of U71 stay removed (`docs/phase-1/client/audit/HOME_AUDIT_U71.md`, not in git).

## 2. Settings: legal entity and contacts

Seven keys of `private.settings`, seeded empty by `20261104120000_public_settings.sql`, are read through `public.get_public_settings()`, the only way a visitor can read the table (no other key is returned):

| Key | Shown on |
|---|---|
| `legal_entity_name`, `legal_entity_address`, `legal_entity_registration_number`, `legal_entity_vat_id` | Imprint |
| `legal_entity_email` | Imprint, Contact |
| `privacy_contact`, `data_protection_contact` | Contact, Privacy Policy (below the text) |

Set a value as the database owner (SQL editor of the project), with a ticket; the value is a JSON text:

```sql
update private.settings set value = to_jsonb('Example GmbH'::text) where key = 'legal_entity_name';
```

An empty value, a missing key and a value of white space leave the row out of the page. An address that is the whole value and looks like an email address becomes a `mailto:` link; anything else is shown as escaped text (a line break in an address is kept). A page whose read of the settings fails answers 500 with the error page and a retry, and shows no detail.

`privacy_contact` is the contact shown to visitors. `private.settings.privacy_contact_email` (FR-B6) is the address the erasure job tells about a legal hold; set both, to the same address if CHARA has one privacy mailbox.

## 3. Release checklist (control: review workflow)

Before every release that changes a page or a text, and before go-live:

1. CHARA has approved the text of Home, For employers, How Chara Pinnacle works, Trust & Safety, About, Contact and Imprint, and legal review has cleared them. Record the approver, the date and the release in the go-live checklist.
2. `legal_entity_name`, `legal_entity_address`, `privacy_contact` and `data_protection_contact` are set in production. The gate fails while one is empty:
   ```sh
   npm run go-live:check -- settings.json plans.json release.json
   ```
   (`settings.json` is the export of `private.settings` of `docs/runbooks/plan-limits.md`, `release.json` that of `docs/runbooks/security-checklist.md` section 2; the same gate checks the plan limits, the sold plans, the administrators and the legal texts.)
3. The Trust & Safety page still says that paying for a plan does not make an organisation verified or move its vacancies up in search results (a Vitest test, `public-pages.test.tsx`, fails when the sentence goes).
4. The published Cookie Policy matches the cookie inventory of section 6 (no analytics, no advertising; opening a page sets no cookie for a visitor without a session, a browser test checks it; without a session, cookies come only after the visitor switches language, signs up, starts Google sign-in or asks for a password reset), and no page promises a feature of a later phase. Both are read by the reviewer; the legal texts are FR-H3.
5. The CI job `e2e` is green: `public-pages.spec.ts` (all pages server-rendered, locale redirect and unknown pages, shared layout, keyboard, 360 px, no cookie, open vacancies only), `public-pages-content.spec.ts` (settings on the pages, axe on the 19 pages and For employers), `public-header.spec.ts` (the header by role, the menu panel), `home-product.spec.ts`, `home-layout.spec.ts`, `employers-page.spec.ts` and `public-pages-failure.spec.ts` (failed read of the settings).

## 4. KPI: accessibility violations

Target: 0 violations of impact serious or critical on the 19 public pages (Home, Find Jobs, one Vacancy, Pricing, How Chara Pinnacle works, Trust & Safety, About, Contact, Imprint, the ten legal pages) and For employers, with the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa`. The test `public-pages-content.spec.ts` ("axe finds no serious or critical violation on any of the 19 public pages") fails the CI `e2e` job on one. The measure is that test's result per run, and, per release, the count of failing runs of it; there is nothing else to export. Moderate and minor findings are not gated: run axe by hand on the pages once a quarter.

## 5. Quarterly content review (step Maintain)

Owner: Marketing / Platform, as named in the SOP; CHARA writes the name of the person into the go-live checklist and into the calendar entry of the review. Each quarter the owner reads the seven pages of section 3 item 1 and the Pricing page against the product (no text may describe a feature that does not exist), checks the seven settings of section 2, checks that the "Coming in a later phase" items of the header Menu are still text tagged "Not yet available" and removes an item once it is built (D90), and records the date and the result. A change of text is a normal release (section 3). This review is a calendar task, not something the platform can enforce.

## 6. Cookie inventory

Every cookie and browser storage the site sets, in the columns that section 4 of the Cookie Policy asks for. Read from the code on 2026-12-23, not from a scan of the live site. A change that adds, renames or removes one, or changes its lifetime, updates this table in the same pull request. All are first-party; all cookies have `Path=/`, `SameSite=Lax` and, over https, `Secure`.

| Name | Purpose | Set when | Category | Duration | Data | Readable by scripts |
|---|---|---|---|---|---|---|
| `chara_lang` | Opens the addresses without a language, and the return from Google sign-in or an email link, in the chosen language | The visitor switches language, signs up, starts Google sign-in or asks for a password reset | Preference | 1 year | Language code (`en`, `lt`, `ar`, `pl`, `cs`, `de`) | No |
| `sb-<project>-auth-token`, also in numbered parts (`.0`, `.1`) | Keeps the person signed in | Sign-in, session refresh | Necessary | 7 days, removed at logout | Session tokens and account data | Yes (ARCHITECTURE.md section 6.2) |
| `sb-<project>-auth-token…-code-verifier` | Ties an email link or the Google sign-in to the browser that asked for it | Sign-up, Google sign-in, password reset | Necessary | 7 days at most | One-time codes | Yes |
| `chara_seen` | Ends a session after 8 hours without a request | Requests of a signed-in person | Necessary | 7 days | Time of the last request | No |
| `chara_pending_email` | Shows the masked address and resends the email on the check-your-email pages | Sign-up, password reset | Necessary | 30 minutes | Email address, purpose, time sent | No |
| `chara_prefill_email` | Fills the form again after "Use a different address" | That button | Necessary | 1 minute | Same as `chara_pending_email` | No |
| `chara_invitation` | Returns a person who registered from an invitation to it | Sign-up from an invitation link | Necessary | 7 days | Invitation token | No |
| `chara_welcome` | Shows the welcome screen once | Last step of onboarding | Necessary | 10 minutes | Account id | No |
| `chara:requirement-draft:<user>:<organisation>` (session storage, not a cookie) | Keeps a half-filled requirement form | Filling in a new requirement | Necessary | Until the tab closes, the form is saved or the person logs out | Values of the form | Yes |

Consent: the site shows no consent banner. The categories are the engineering reading; legal counsel confirms them, and in particular whether `chara_lang`, a preference kept for a year, needs consent or only a notice. The published Cookie Policy (version 1) still has a placeholder where this inventory belongs; publishing it is a new version of the document (`docs/runbooks/legal-documents.md`).
