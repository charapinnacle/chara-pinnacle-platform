#!/usr/bin/env node
// Go-live gate: fails when plan limits are not enforced (FR-C6), when a plan that is sold cannot be bought as stated
// (FR-G1 AC11), when the legal-entity name, its address or one of the two privacy contacts that the public pages show
// is empty (FR-H1 AC12), when the platform has no active administrator, when a current legal document is still a draft,
// or when the Vault secret that makes the visitor throttle check its proof is not set (security review SA-08, SA-02), in
// the environment that is about to go live.
// Usage: node scripts/check-go-live.mjs [--allow-draft-legal] <settings.json> <plans.json> <release.json>, where the
// first file is the production export of private.settings as one JSON object, the second is the output of
// `node scripts/sync-stripe-plans.mjs --export` (docs/runbooks/plan-limits.md section 3, docs/runbooks/checkout.md) and
// the third the export of the release facts (docs/runbooks/security-checklist.md section 2). The database reads the
// value as text and casts it to a boolean, so every form Postgres reads as true means on: jsonb true, and the text true,
// t, yes, y, on or 1 in any case. A legal-entity value is empty when it is missing, null or only white space.
// --allow-draft-legal lets draft legal texts pass, for a launch that counsel has not cleared yet; the gate still names
// them. The Auth settings that no export can show are checked by hand (security-checklist.md section 3).
//
// A partner plan (FR-R1) is held to the rule of a sold plan, with the partner limit keys, and the Stripe portal
// configurations of the partner types must be set, only while release_partner_directories is on: until then no partner
// can buy, and the gaps of the partner plans are only named.
//
// The Phase 2 gate (FR-S4 AC9) is separate: a release feature whose release switch is on in settings.json goes live only
// while private.legal_release_gaps returns no row for it (release.json key legal_release_gaps, one list per feature).
// --allow-draft-legal does not apply to it, and the Phase 2 documents are not part of the Phase 1 draft rule, so their
// drafts never stop Phase 1 while every release switch is off; the gate then only names them.
//
// Release 2a (V78, docs/runbooks/release-2a-go-live.md): release.json key stray_organization_consents counts the
// acceptances of an organisation-level document (employer-pays commitment, partner DPA) that did not come through the
// owner's Commitments step and are still the user's latest row for that document; before V08 a user could accept them
// for themselves, and such a row would count for an organisation its user later owns. Every granted partner DPA counts
// until the DPA has an acceptance route (decision 6.3). While release_partner_directories is on any such row fails the
// Phase 2 gate and the key is required; while it is off the count is listed with the pending items. The gate also prints every release switch that is on,
// release_data_export (FR-S3), release_boosts and release_chara_match included: none of these switches needs a legal
// document of its own (CHARA Match also needs release_partner_directories), so none has a legal gate of its own.
import { readFileSync } from "node:fs";
import { isSold } from "./sync-stripe-plans.mjs";

// The limit rows every sold plan needs, by organisation type: a missing row would mean unlimited (FR-C6, FR-R1 AC2).
const PARTNER_LIMIT_KEYS = [
  "markets",
  "listed_occupations",
  "workforce_listings",
  "members",
  "job_order_responses_per_month",
  "candidate_submissions_per_month",
  "messages_per_month",
];
const LIMIT_KEYS = {
  employer: ["active_jobs", "members"],
  recruitment_company: PARTNER_LIMIT_KEYS,
  staffing_company: PARTNER_LIMIT_KEYS,
};
// The release switch that opens the checkout of each partner type (20261127100000_partner_checkout.sql). While it is off
// no partner plan can be bought, so its missing Stripe price is named but does not stop the launch; once it is on, the
// partner plans are held to the same rule as the employer plans.
const PARTNER_CHECKOUT_SWITCH = "release_partner_directories";
// The Stripe portal configuration of each partner type (billing-checkout refuses a partner's portal without it), required
// once the partner checkout is on; release.json key edge_secrets holds the names of the Edge Function secrets.
const PARTNER_PORTAL_SECRETS = ["STRIPE_PORTAL_CONFIGURATION_RECRUITMENT_COMPANY", "STRIPE_PORTAL_CONFIGURATION_STAFFING_COMPANY"];
const LEGAL_ENTITY_KEYS = ["legal_entity_name", "legal_entity_address", "privacy_contact", "data_protection_contact"];
const ALLOW_DRAFT_LEGAL = "--allow-draft-legal";
const PHASE_2_LEGAL_SLUGS = new Set([
  "partner-terms",
  "recruitment-company-terms",
  "staffing-company-terms",
  "employer-pays-commitment",
  "partner-dpa",
  "worker-visibility-consent",
  "immigration-disclaimer",
]);
// The release features of private.legal_release_gaps and the release switches that put each of them live (DATA_MODEL.md
// section 1): 2a partner accounts (and the workforce corridors, which describe the partner network), 2b job orders with
// candidate submissions, 2c Find Workers with messaging.
const RELEASE_FEATURES = {
  partner_accounts: ["release_partner_directories", "release_corridors"],
  job_orders: ["release_job_orders", "release_candidate_submissions"],
  find_workers: ["release_find_workers", "release_messaging"],
};
const RELEASE_SWITCHES = [
  "release_partner_directories",
  "release_job_orders",
  "release_candidate_submissions",
  "release_find_workers",
  "release_messaging",
  "release_data_export",
  "release_boosts",
  "release_corridors",
  "release_chara_match",
  "release_languages",
];
const USAGE = `Usage: node scripts/check-go-live.mjs [${ALLOW_DRAFT_LEGAL}] <settings.json> <plans.json> <release.json>\n`;

function unreadable(file) {
  process.stderr.write(`Go-live check failed: ${file} is not a readable JSON export\n`);
  process.exit(2);
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    unreadable(file);
  }
}

function isTrue(value) {
  return typeof value === "boolean" ? value : /^(t(r(ue?)?)?|y(es?)?|on|1)$/i.test(String(value).trim());
}

const describeGaps = (gaps) => gaps.map(({ slug, state }) => `${slug} (${state})`).join(", ");

function phase2Results(settings, gaps) {
  const failures = [];
  const pending = [];
  for (const [feature, switches] of Object.entries(RELEASE_FEATURES)) {
    const on = switches.filter((key) => isTrue(settings?.[key]));
    const featureGaps = gaps?.[feature];
    if (on.length === 0) {
      if (Array.isArray(featureGaps) && featureGaps.length > 0) pending.push(`${feature}: ${describeGaps(featureGaps)}`);
    } else if (!Array.isArray(featureGaps)) {
      failures.push(`${feature} is switched on (${on.join(", ")}) but release.json has no legal_release_gaps for it`);
    } else if (featureGaps.length > 0) {
      failures.push(`${feature} is switched on (${on.join(", ")}) but its legal documents are not approved: ${describeGaps(featureGaps)}`);
    }
  }
  return { failures, pending };
}

// While release 2a is off a stray acceptance cannot yet count for a listed partner: it is named with the pending items.
// Once the switch is on it is a failure, and so is an export without the count.
function strayConsentResults(settings, stray) {
  const on = isTrue(settings?.[PARTNER_CHECKOUT_SWITCH]);
  if (stray === undefined && !on) return { failures: [], pending: [] };
  if (!Number.isInteger(stray) || stray < 0) {
    const message = `release.json has no count stray_organization_consents (found: ${JSON.stringify(stray ?? null)})`;
    return on
      ? { failures: [`${PARTNER_CHECKOUT_SWITCH} is on but ${message}`], pending: [] }
      : { failures: [], pending: [message] };
  }
  if (stray === 0) return { failures: [], pending: [] };
  const message = `${stray} acceptance(s) of the employer-pays commitment or the partner DPA did not come through the Commitments step: cancel them before release 2a goes live (docs/runbooks/release-2a-go-live.md)`;
  return on ? { failures: [message], pending: [] } : { failures: [], pending: [message] };
}

function planFailures(plan) {
  const failures = [];
  for (const key of LIMIT_KEYS[plan.org_type] ?? LIMIT_KEYS.employer) {
    if (!Object.hasOwn(plan.limits ?? {}, key)) {
      failures.push(`plan ${plan.code} has no limit row for ${key}`);
    }
  }
  if (!plan.price_ref) {
    failures.push(`plan ${plan.code} has no stored price reference (run scripts/sync-stripe-plans.mjs)`);
  } else if (plan.stripe_amount === null || plan.stripe_amount === undefined) {
    failures.push(`plan ${plan.code}: Stripe holds no active price for ${plan.price_ref}`);
  } else if (plan.stripe_amount !== plan.price_minor) {
    failures.push(`plan ${plan.code}: Stripe holds ${plan.stripe_amount} but price_minor is ${plan.price_minor}`);
  }
  return failures;
}

const args = process.argv.slice(2);
const allowDraftLegal = args.includes(ALLOW_DRAFT_LEGAL);
const files = args.filter((arg) => arg !== ALLOW_DRAFT_LEGAL);
const [settingsFile, plansFile, releaseFile] = files;
if (files.length !== 3) {
  process.stderr.write(USAGE);
  process.exit(2);
}

const settings = readJson(settingsFile);
const plans = readJson(plansFile)?.plans;
if (!Array.isArray(plans)) unreadable(plansFile);
const release = readJson(releaseFile);
const legalDocuments = release?.current_legal_documents;
if (!Array.isArray(legalDocuments)) unreadable(releaseFile);

const failures = [];
const enforced = settings?.entitlements_enforced;
if (!isTrue(enforced)) {
  failures.push(
    `entitlements_enforced must be true (found: ${enforced === undefined ? "missing" : JSON.stringify(enforced)})`,
  );
}
for (const key of LEGAL_ENTITY_KEYS) {
  const value = settings?.[key];
  if (value === undefined || value === null || String(value).trim() === "") {
    failures.push(`${key} must not be empty: the Imprint, Contact and Privacy Policy pages show it`);
  }
}
const partnerCheckoutOn = isTrue(settings?.[PARTNER_CHECKOUT_SWITCH]);
const partnerPending = [];
for (const plan of plans.filter(isSold)) {
  if (plan.org_type === "employer" || partnerCheckoutOn) {
    failures.push(...planFailures(plan));
  } else {
    partnerPending.push(...planFailures(plan));
  }
}
if (partnerCheckoutOn) {
  const secrets = release.edge_secrets;
  if (!Array.isArray(secrets)) {
    failures.push(`${PARTNER_CHECKOUT_SWITCH} is on but release.json has no edge_secrets (the names of the Edge Function secrets)`);
  } else {
    for (const name of PARTNER_PORTAL_SECRETS.filter((secret) => !secrets.includes(secret))) {
      failures.push(`the Edge Function secret ${name} is not set: the customer portal of that partner type is refused`);
    }
  }
}
const administrators = release.active_administrators;
if (!Number.isInteger(administrators) || administrators < 1) {
  failures.push(`the platform needs an active administrator (found: ${JSON.stringify(administrators ?? null)})`);
}
if (release.rate_limit_proof_key_set !== true) {
  failures.push("the Vault secret rate_limit_proof_key is not set: anyone can spend the visitor throttles (security-checklist.md item 10)");
}
if (legalDocuments.length === 0) {
  failures.push("no legal document is published");
}
const drafts = legalDocuments
  .filter((document) => document.is_draft !== false && !PHASE_2_LEGAL_SLUGS.has(document.slug))
  .map(({ slug, version }) => `${slug} v${version}`);
if (drafts.length > 0 && !allowDraftLegal) {
  failures.push(`legal documents are drafts: ${drafts.join(", ")} (publish the approved texts, or pass ${ALLOW_DRAFT_LEGAL})`);
}

const phase2 = phase2Results(settings, release.legal_release_gaps);
const stray = strayConsentResults(settings, release.stray_organization_consents);
phase2.failures.push(...stray.failures);
phase2.pending.push(...stray.pending);
process.stderr.write(phase2.failures.map((failure) => `Phase 2 go-live check failed: ${failure}\n`).join(""));
const switchesOn = RELEASE_SWITCHES.filter((key) => isTrue(settings?.[key]));
process.stdout.write(`Release switches on: ${switchesOn.length > 0 ? switchesOn.join(", ") : "none"}\n`);
if (phase2.pending.length > 0) {
  process.stdout.write(`Phase 2 items not yet ready (release switch off): ${phase2.pending.join("; ")}\n`);
}
if (partnerPending.length > 0) {
  process.stdout.write(`Partner plans not yet ready to sell (${PARTNER_CHECKOUT_SWITCH} off): ${partnerPending.join("; ")}\n`);
}
if (failures.length > 0) {
  process.stderr.write(failures.map((failure) => `Go-live check failed: ${failure}\n`).join(""));
}
if (failures.length > 0 || phase2.failures.length > 0) process.exit(1);
process.stdout.write(
  "Go-live check passed: entitlements_enforced is on, every sold plan is mirrored at Stripe, the legal-entity details are set, an administrator is active and the throttle proof key is set\n",
);
if (drafts.length > 0) {
  process.stdout.write(`Draft legal documents allowed by ${ALLOW_DRAFT_LEGAL}: ${drafts.join(", ")}\n`);
}
process.stdout.write("Check the Auth settings by hand: docs/runbooks/security-checklist.md section 3\n");
