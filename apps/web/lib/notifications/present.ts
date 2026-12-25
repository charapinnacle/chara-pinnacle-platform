import type { Database } from "@chara-pinnacle/db-types";
import { applicationStatusLabel, applicationStatusLabels } from "@/lib/applications/presentation";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import { isPipelineSubmissionStage } from "@/lib/submissions/presentation";
import { formatDate } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { notificationTextMessages } from "@/lib/i18n/messages/worker/notification-texts";
import { changedFieldsIn } from "@/lib/requirements/versions";
import {
  appealPath,
  applicantPath,
  applicationPath,
  billingPath,
  companyPagePath,
  contactRequestsPath,
  conversationPath,
  dataExportPath,
  employerDashboardPath,
  findWorkersCardPath,
  homePath,
  invitationPath,
  jobOrderPath,
  jobPath,
  messagesPath,
  mfaPath,
  myReportsPath,
  orgContactRequestsPath,
  partnerSubmissionsPath,
  requirementPath,
  requirementResponsesPath,
  requirementSubmissionsPath,
  responsePath,
  settingsPath,
  submissionPath,
  workforceProfilePath,
} from "@/lib/routes";
import { infoStepSchema } from "@/lib/validation/partner-review";

type AccountKind = Database["public"]["Enums"]["account_kind"];
type ApplicationStatus = Database["public"]["Enums"]["application_status"];

export const NOTIFICATIONS_PAGE_SIZE = 20;

export type NotificationItem = {
  id: string;
  kind: string;
  payload: Record<string, unknown>;
  readAt: string | null;
  createdAt: string;
};

// What a list item shows: one sentence, a short name of the kind and the page of its context (null when there is none).
export type PresentedNotification = {
  title: string;
  kindLabel: string;
  href: string | null;
  // A second page the item offers after its title, such as the complaint route of a dismissed report.
  secondary?: { lead: string; label: string; href: string };
};

type Context = { lang: string; accountKind: AccountKind | null };

type Texts = ReturnType<typeof notificationTextMessages>;
type KindLabel = keyof Texts["kinds"];

// The list shows only the keys it names, as text, like the email templates.
function text(payload: Record<string, unknown>, key: string): string | undefined {
  const value = payload[key];
  return typeof value === "string" && value !== "" ? value : typeof value === "number" ? String(value) : undefined;
}

function documentName(slug: string): string {
  const name = slug.replace(/[-_]+/g, " ").trim();
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function isApplicationStatus(value: string | undefined): value is ApplicationStatus {
  return value !== undefined && Object.hasOwn(applicationStatusLabels, value);
}

// The moderation decision a notice names, which its appeal page is addressed by.
function decisionId(payload: Record<string, unknown>): number | null {
  const value = payload.moderation_action_id;
  return typeof value === "number" && Number.isInteger(value) && value > 0 ? value : null;
}

// A hidden or shown again message or contact request (V73), named by its kind, never its text: a hidden one links to the
// decision with its reasons and appeal, one shown again to where it is read.
type SentItemType = "message" | "contact_request";

function isSentItemType(value: string | undefined): value is SentItemType {
  return value === "message" || value === "contact_request";
}

function sentItem(payload: Record<string, unknown>, lang: string, slug: string | undefined) {
  const type = text(payload, "target_type");
  if (!isSentItemType(type)) return null;
  const decision = decisionId(payload);
  const unhidden = text(payload, "decision") === "unhide";
  const href =
    !unhidden && decision
      ? appealPath(lang, decision)
      : type === "message"
        ? messagesPath(lang, slug ?? null)
        : slug
          ? orgContactRequestsPath(lang, slug)
          : null;
  return { type, href };
}

// A hidden or unhidden job order, response or submission of the recipient's organisation (V57): its kind as the
// organisation calls it, its title as the organisation knows it, and the page where it reads the decision.
type ModeratedItemType = "requirement" | "partner_response" | "candidate_submission";

function isModeratedItemType(value: string | undefined): value is ModeratedItemType {
  return value === "requirement" || value === "partner_response" || value === "candidate_submission";
}

function moderatedItem(payload: Record<string, unknown>, lang: string, slug: string | undefined) {
  const type = text(payload, "target_type");
  const id = text(payload, "target_id");
  if (!isModeratedItemType(type)) return null;
  const href =
    !slug || !id
      ? null
      : type === "requirement"
        ? requirementPath(lang, slug, id)
        : type === "partner_response"
          ? responsePath(lang, slug, id)
          : partnerSubmissionsPath(lang, slug);
  return { type, title: text(payload, "title"), href };
}

// The requirement a closing reminder names, on the page of the recipient's organisation.
function closingRequirementPath(lang: string, payload: Record<string, unknown>): string | null {
  const slug = text(payload, "org_slug");
  const id = text(payload, "requirement_id");
  return slug && id && /^[0-9a-f-]{36}$/.test(id) ? requirementPath(lang, slug, id) : null;
}

function invitationHref(lang: string, payload: Record<string, unknown>): string | null {
  const slug = text(payload, "org_slug");
  const id = text(payload, "invitation_id");
  return slug && id && /^[0-9a-f-]{36}$/.test(id) ? invitationPath(lang, slug, id) : null;
}

// A partner's notice about a requirement it responded to on the marketplace names its response (V44), not an invitation.
function responseHref(lang: string, payload: Record<string, unknown>): string | null {
  const slug = text(payload, "org_slug");
  const id = text(payload, "response_id");
  return slug && id && /^[0-9a-f-]{36}$/.test(id) ? responsePath(lang, slug, id) : null;
}

// The responses of the requirement a response notice names, on the employer's page (FR-T1 AC8).
function requirementResponsesHref(lang: string, payload: Record<string, unknown>): string | null {
  const slug = text(payload, "org_slug");
  const id = text(payload, "requirement_id");
  return slug && id && /^[0-9a-f-]{36}$/.test(id) ? requirementResponsesPath(lang, slug, id) : null;
}

// The candidates of the requirement a submission notice names, on the recipient organisation's page (FR-O4).
function requirementSubmissionsHref(lang: string, payload: Record<string, unknown>): string | null {
  const slug = text(payload, "org_slug");
  const id = text(payload, "requirement_id");
  return slug && id && /^[0-9a-f-]{36}$/.test(id) ? requirementSubmissionsPath(lang, slug, id) : null;
}

// A candidate the partner itself proposed (to_partner) or one proposed by the partner it names, and the requirement's title.
function proposedCandidate(payload: Record<string, unknown>, sentences: Texts["submissionApproved"], byPartner: string): string {
  const title = text(payload, "title");
  if (payload.to_partner === true) return title ? sentences.own(title) : sentences.ownUntitled;
  const partner = text(payload, "partner_name") ?? byPartner;
  return title ? sentences.by(partner, title) : sentences.byUntitled(partner);
}

// The conversation a connection notice names (V71), in the inbox of the recipient's organisation (slug) or the worker's own.
function connectionConversationHref(lang: string, payload: Record<string, unknown>, slug: string | null): string | null {
  const id = text(payload, "conversation_id");
  return id && /^[0-9a-f-]{36}$/.test(id) ? conversationPath(lang, slug, id) : null;
}

function licencePath(lang: string, payload: Record<string, unknown>): string | null {
  const slug = text(payload, "org_slug");
  return slug ? `${workforceProfilePath(lang, slug)}#licences-heading` : null;
}

const RESPONSE_DECISIONS = ["shortlisted", "selected", "declined", "submissions_allowed"] as const;

function responseDecision(value: string | undefined): (typeof RESPONSE_DECISIONS)[number] | "other" {
  return RESPONSE_DECISIONS.find((decision) => decision === value) ?? "other";
}

type Scope = Context & { locale: Locale; t: Texts };

// A presenter names its own kindLabel when the kind is filed by what it is about, as a change to a requirement is filed
// with the recipient's response once there is one, and with the invitation otherwise.
type Presenter = (
  payload: Record<string, unknown>,
  scope: Scope,
) => Omit<PresentedNotification, "kindLabel"> & { kindLabel?: KindLabel };

const PRESENTERS: Record<string, { label: KindLabel; present: Presenter }> = {
  application_received: {
    label: "newApplication",
    present: (payload, { lang, t }) => {
      const slug = text(payload, "org_slug");
      const id = text(payload, "application_id");
      const job = text(payload, "job_title");
      return {
        title: job ? t.applicationReceived(job) : t.applicationReceivedUntitled,
        href: slug && id ? applicantPath(lang, slug, id) : null,
      };
    },
  },
  status_changed: {
    label: "applicationUpdate",
    present: (payload, { lang, locale, t }) => {
      const status = text(payload, "status");
      const job = text(payload, "job_title");
      const id = text(payload, "application_id");
      // FR-O5 AC9: a submission's stage, named by the partner that proposed the candidate.
      const submissionId = text(payload, "submission_id");
      if (submissionId) {
        const partner = text(payload, "partner_name") ?? t.fallback.byRecruitmentCompany;
        const sentences = t.submission;
        return {
          title: isPipelineSubmissionStage(status)
            ? job
              ? sentences.stage(partner, job, submissionLabels(lang).employer[status])
              : sentences.stageUntitled(partner, submissionLabels(lang).employer[status])
            : job
              ? sentences.update(partner, job)
              : sentences.updateUntitled(partner),
          href: /^[0-9a-f-]{36}$/.test(submissionId) ? submissionPath(lang, submissionId) : null,
        };
      }
      const sentences = t.application;
      return {
        title:
          status === "withdrawn"
            ? job
              ? sentences.withdrawn(job)
              : sentences.withdrawnUntitled
            : isApplicationStatus(status)
              ? job
                ? sentences.stage(job, applicationStatusLabel(status, locale))
                : sentences.stageUntitled(applicationStatusLabel(status, locale))
              : job
                ? sentences.update(job)
                : sentences.updateUntitled,
        href: id ? applicationPath(lang, id) : null,
      };
    },
  },
  vacancy_hidden: {
    label: "moderation",
    present: (payload, { lang, t }) => {
      const slug = text(payload, "org_slug");
      const id = text(payload, "job_id");
      const job = text(payload, "job_title");
      return {
        title: job ? t.vacancyHidden(job) : t.vacancyHiddenUntitled,
        href: slug && id ? jobPath(lang, slug, id) : null,
      };
    },
  },
  trial_ending: {
    label: "billing",
    present: (payload, { lang, locale, t }) => {
      const slug = text(payload, "org_slug");
      const ends = text(payload, "trial_ends_at");
      return {
        title: ends ? t.trialEndsOn(formatDate(ends, locale)) : t.trialEndsSoon,
        href: slug ? billingPath(lang, slug) : null,
      };
    },
  },
  payment_failed: {
    label: "billing",
    present: (payload, { lang, t }) => {
      const slug = text(payload, "org_slug");
      return { title: t.paymentFailed, href: slug ? billingPath(lang, slug) : null };
    },
  },
  // The documents are in English, so their names are too.
  legal_version: {
    label: "legal",
    present: (payload, { lang, t }) => {
      const slug = text(payload, "document_slug");
      return {
        title: slug ? t.legalVersion(documentName(slug)) : t.legalVersionUntitled,
        href: slug ? `/${lang}/legal/${encodeURIComponent(slug)}` : null,
      };
    },
  },
  mfa_reset: {
    label: "security",
    present: (_payload, { lang, t }) => ({ title: t.mfaReset, href: mfaPath(lang) }),
  },
  deletion_requested: {
    label: "account",
    present: (payload, { lang, locale, t }) => {
      const on = text(payload, "erases_on");
      return {
        title: on ? t.deletionOn(formatDate(on, locale)) : t.deletionSet,
        href: settingsPath(lang),
      };
    },
  },
  // An organisation suspended while release 2a is on is led to the decision and its appeal (FR-S1).
  account_suspended: {
    label: "account",
    present: (payload, { lang, t }) => {
      const decision = decisionId(payload);
      const org = text(payload, "org_name");
      return decision
        ? { title: org ? t.orgSuspended(org) : t.orgSuspendedUntitled, href: appealPath(lang, decision) }
        : { title: t.accountSuspended, href: `/${lang}/suspended` };
    },
  },
  account_reinstated: {
    label: "account",
    present: (_payload, { lang, accountKind, t }) => ({ title: t.accountReinstated, href: homePath(lang, accountKind) }),
  },
  account_exists: {
    label: "security",
    present: (_payload, { t }) => ({ title: t.accountExists, href: null }),
  },
  partner_approved: {
    label: "partnerReview",
    present: (payload, { lang, t }) => {
      const org = text(payload, "org_name");
      return { title: org ? t.partnerApproved(org) : t.partnerApprovedUntitled, href: employerDashboardPath(lang) };
    },
  },
  partner_info_requested: {
    label: "partnerReview",
    present: (payload, { lang, t }) => {
      const step = infoStepSchema.safeParse(payload.info_step);
      return {
        title: step.success ? t.infoRequested[step.data] : t.infoRequested.other,
        // The dashboard shows the team's message with the way back to onboarding; the reopened step page does not show it.
        href: employerDashboardPath(lang),
      };
    },
  },
  partner_declined: {
    label: "partnerReview",
    present: (payload, { lang, t }) => {
      const org = text(payload, "org_name");
      return { title: org ? t.partnerDeclined(org) : t.partnerDeclinedUntitled, href: employerDashboardPath(lang) };
    },
  },
  licence_expiring: {
    label: "licences",
    present: (payload, { lang, locale, t }) => {
      const country = text(payload, "country_name");
      const value = text(payload, "valid_until");
      const until = value && !Number.isNaN(Date.parse(value)) ? formatDate(value, locale) : undefined;
      const sentences = t.licence;
      return {
        title: country
          ? until
            ? sentences.expiresOnFor(country, until)
            : sentences.expiresSoonFor(country)
          : until
            ? sentences.expiresOn(until)
            : sentences.expiresSoon,
        href: licencePath(lang, payload),
      };
    },
  },
  partner_licence_expired: {
    label: "licences",
    present: (payload, { lang, t }) => {
      const country = text(payload, "country_name");
      return { title: country ? t.licence.expiredFor(country) : t.licence.expired, href: licencePath(lang, payload) };
    },
  },
  listing_confirmation_due: {
    label: "availability",
    present: (payload, { lang, t }) => {
      const total = Number(text(payload, "total"));
      const slug = text(payload, "org_slug");
      return {
        title: total >= 1 ? t.listings.count(total) : t.listings.some,
        href: slug ? `${workforceProfilePath(lang, slug)}#availability-heading` : null,
      };
    },
  },
  // V54: the digest also names the company's new named job orders; one job order alone links a partner follower to its
  // job order page, everything else the company page (a candidate never gets a job order link, decision 3.1).
  followed_company_activity: {
    label: "followedCompanies",
    present: (payload, { lang, t }) => {
      const org = text(payload, "org_name") ?? t.fallback.followedCompany;
      const total = Number(text(payload, "total")) || 0;
      const vacancies = Array.isArray(payload.vacancies) ? (payload.vacancies as Record<string, unknown>[]) : [];
      const first = vacancies[0] ? text(vacancies[0], "job_title") : undefined;
      const jobOrderTotal = Number(text(payload, "job_order_total")) || 0;
      const jobOrders = Array.isArray(payload.job_orders) ? (payload.job_orders as Record<string, unknown>[]) : [];
      const firstJobOrder = jobOrders[0] ? text(jobOrders[0], "title") : undefined;
      const jobOrderId = jobOrders[0] ? text(jobOrders[0], "requirement_id") : undefined;
      const slug = text(payload, "org_slug");
      const partnerSlug = text(payload, "partner_slug");
      const companyHref = slug ? companyPagePath(lang, slug) : null;
      const sentences = t.followed;
      if (jobOrderTotal > 0 && total > 0) {
        return { title: sentences.both(org, total, jobOrderTotal), href: companyHref };
      }
      if (jobOrderTotal > 0) {
        const one = jobOrderTotal === 1;
        return {
          title: one && firstJobOrder ? sentences.jobOrder(org, firstJobOrder) : sentences.jobOrders(org, jobOrderTotal),
          href:
            one && partnerSlug && jobOrderId && /^[0-9a-f-]{36}$/.test(jobOrderId) ? jobOrderPath(lang, partnerSlug, jobOrderId) : companyHref,
        };
      }
      return {
        title: total === 1 && first ? sentences.vacancy(org, first) : total > 1 ? sentences.vacancies(org, total) : sentences.some(org),
        href: companyHref,
      };
    },
  },
  // The affected company reads the decision on its profile; a reporter reads the outcome of the report (FR-S1 step Inform);
  // the appellant reads the outcome of the appeal on the decision page (step Appeal).
  moderation_decision: {
    label: "moderation",
    present: (payload, { lang, locale, t }) => {
      const reference = text(payload, "reference");
      if (reference) {
        return {
          title: t.reportClosed(reference),
          href: myReportsPath(lang),
          // A reporter may contest a decision not to act (DSA Art. 20); until it is decided how, the route is the
          // Complaints and Dispute Process (OPEN_QUESTIONS.md L12).
          ...(text(payload, "outcome") === "dismissed"
            ? {
                secondary: {
                  lead: t.disagreeLead,
                  label: navigationMessages(locale).documents.complaintsAndDisputeProcess,
                  href: `/${lang}/legal/complaints-and-dispute-process`,
                },
              }
            : {}),
        };
      }
      const outcome = text(payload, "appeal_outcome");
      if (outcome) {
        const decision = decisionId(payload);
        const type = text(payload, "target_type");
        const title = text(payload, "title");
        const appeal = isSentItemType(type) ? t.appeal[type] : title ? t.appeal.titled(title) : t.appeal.plain;
        return {
          title: t.appeal.decided(appeal, outcome === "restored" ? t.appeal.reversed : t.appeal.upheld),
          href: decision ? appealPath(lang, decision) : null,
        };
      }
      const slug = text(payload, "org_slug");
      const unhidden = text(payload, "decision") === "unhide";
      const sent = sentItem(payload, lang, slug);
      if (sent) {
        return { title: (unhidden ? t.sentShown : t.sentHidden)[sent.type], href: sent.href };
      }
      const item = moderatedItem(payload, lang, slug);
      if (item) {
        return {
          title: item.title
            ? (unhidden ? t.moderatedShown : t.moderatedHidden)[item.type](item.title)
            : (unhidden ? t.moderatedShownUntitled : t.moderatedHiddenUntitled)[item.type],
          href: item.href,
        };
      }
      return {
        title: unhidden ? t.profileShown : t.profileHidden,
        href: slug ? `${workforceProfilePath(lang, slug)}${unhidden ? "" : "#moderation-heading"}` : null,
      };
    },
  },
  // A partner's reminder names its invitation (V43) and links there; the employer's links to the requirement to extend it.
  requirement_closing_soon: {
    label: "workforceRequirements",
    present: (payload, { lang, locale, t }) => {
      const title = text(payload, "title");
      const value = text(payload, "closes_on");
      const closes = value && !Number.isNaN(Date.parse(value)) ? formatDate(value, locale) : undefined;
      const sentences = t.closing;
      return {
        title: title
          ? closes
            ? sentences.onTitled(title, closes)
            : sentences.soonTitled(title)
          : closes
            ? sentences.on(closes)
            : sentences.soon,
        href: text(payload, "invitation_id")
          ? invitationHref(lang, payload)
          : text(payload, "response_id")
            ? responseHref(lang, payload)
            : closingRequirementPath(lang, payload),
      };
    },
  },
  // FR-M2 step Edit: the fields, never their values; the link lands on the changes of the invitation or response page.
  requirement_changed: {
    label: "invitations",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const employer = text(payload, "employer_name") ?? t.fallback.theEmployer;
      const fields = changedFieldsIn(payload.changed_fields, asLocale(lang));
      const responded = text(payload, "response_id") !== undefined;
      const href = responded ? responseHref(lang, payload) : invitationHref(lang, payload);
      const change = title ? t.changed.titled(employer, title) : t.changed.untitled(employer);
      return {
        title: fields ? t.changed.withFields(change, fields) : change,
        href: href ? `${href}#changes` : null,
        ...(responded ? { kindLabel: "responses" as const } : {}),
      };
    },
  },
  requirement_closed: {
    label: "invitations",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const responded = text(payload, "response_id") !== undefined;
      const reason = text(payload, "close_reason") === "filled" ? "filled" : "closed";
      return {
        title: title ? t.closed.titled[reason](title) : (responded ? t.closed.responded : t.closed.invited)[reason],
        href: responded ? responseHref(lang, payload) : invitationHref(lang, payload),
        ...(responded ? { kindLabel: "responses" as const } : {}),
      };
    },
  },
  // NFR-S11: the generated title and the destination, never the employer; the link is the recipient's own company page.
  job_order_match: {
    label: "jobOrders",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const slug = text(payload, "org_slug");
      const id = text(payload, "requirement_id");
      return {
        title: title ? t.jobOrderMatch(title) : t.jobOrderMatchUntitled,
        href: slug && id && /^[0-9a-f-]{36}$/.test(id) ? jobOrderPath(lang, slug, id) : null,
      };
    },
  },
  // The invitation reveals the employer to the invited partner (decision 3.2), so the item names it with the requirement's
  // title; the link is the recipient's own invitation page.
  invitation_received: {
    label: "invitations",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const employer = text(payload, "employer_name") ?? t.fallback.anEmployer;
      return {
        title: title ? t.invited.titled(employer, title) : t.invited.untitled(employer),
        href: invitationHref(lang, payload),
      };
    },
  },
  invitation_withdrawn: {
    label: "invitations",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const employer = text(payload, "employer_name") ?? t.fallback.theEmployer;
      return {
        title: title ? t.invitationWithdrawn.titled(employer, title) : t.invitationWithdrawn.untitled(employer),
        href: invitationHref(lang, payload),
      };
    },
  },
  // FR-O2 step Submit and FR-N2 step Withdraw, to the employer: the partner's name and the requirement's own title.
  response_received: {
    label: "responses",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const partner = text(payload, "partner_name") ?? t.fallback.aPartner;
      return {
        title: title ? t.responseReceived.titled(partner, title) : t.responseReceived.untitled(partner),
        href: requirementResponsesHref(lang, payload),
      };
    },
  },
  response_withdrawn: {
    label: "responses",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const partner = text(payload, "partner_name") ?? t.fallback.aPartner;
      return {
        title: title ? t.responseWithdrawn.titled(partner, title) : t.responseWithdrawn.untitled(partner),
        href: requirementResponsesHref(lang, payload),
      };
    },
  },
  // FR-O3 step Inform, to the partner: its own decision only, the requirement as the partner knows it.
  response_decided: {
    label: "responses",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const employer = text(payload, "employer_name") ?? t.fallback.theEmployer;
      const decision = responseDecision(text(payload, "decision"));
      return {
        title: title ? t.responseDecided.titled[decision](employer, title) : t.responseDecided.untitled[decision](employer),
        href: responseHref(lang, payload),
      };
    },
  },
  // FR-P4 AC5: messages stayed unread for the delay; the other party and the context, never a message text. The
  // conversation opens in the inbox of the recipient's organisation, or the candidate's own.
  new_message: {
    label: "messages",
    present: (payload, { lang, accountKind, t }) => {
      const sender = text(payload, "sender_name") ?? t.fallback.otherParty;
      const title = text(payload, "context_title");
      const count = Number(text(payload, "unread"));
      const counted = Number.isInteger(count) && count > 0;
      const id = text(payload, "conversation_id");
      const slug = text(payload, "org_slug");
      const conversation = id && /^[0-9a-f-]{36}$/.test(id) ? id : null;
      const inbox = slug ?? (accountKind === "worker" ? null : undefined);
      const sentences = t.newMessages;
      return {
        title: counted
          ? title
            ? sentences.countAbout(sender, count, title)
            : sentences.count(sender, count)
          : title
            ? sentences.freshAbout(sender, title)
            : sentences.fresh(sender),
        href: conversation && inbox !== undefined ? conversationPath(lang, inbox, conversation) : null,
      };
    },
  },
  // FR-O4 step Invite, to the candidate: the partner asks to propose them; the request page answers it.
  submission_request: {
    label: "submissions",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const partner = text(payload, "partner_name") ?? t.fallback.aRecruitmentCompany;
      const id = text(payload, "submission_id");
      return {
        title: title ? t.submissionRequest.titled(partner, title) : t.submissionRequest.untitled(partner),
        href: id && /^[0-9a-f-]{36}$/.test(id) ? submissionPath(lang, id) : null,
      };
    },
  },
  // FR-O4 steps Approve and Withdraw, to the partner and the employer: never the candidate. The partner reads "a candidate
  // you proposed" rather than its own name (to_partner).
  submission_approved: {
    label: "submissions",
    present: (payload, { lang, t }) => ({
      title: proposedCandidate(payload, t.submissionApproved, t.fallback.byPartner),
      href: requirementSubmissionsHref(lang, payload),
    }),
  },
  submission_withdrawn: {
    label: "submissions",
    present: (payload, { lang, t }) => ({
      title: proposedCandidate(payload, t.submissionWithdrawn, t.fallback.byPartner),
      href: requirementSubmissionsHref(lang, payload),
    }),
  },
  // FR-O5 AC10, to the partner: the stage its candidate reached, never the candidate, the note or the reason.
  submission_stage_changed: {
    label: "submissions",
    present: (payload, { lang, t }) => {
      const title = text(payload, "title");
      const status = text(payload, "status");
      const sentences = t.submissionStage;
      return {
        title: isPipelineSubmissionStage(status)
          ? title
            ? sentences.titled(title, submissionLabels(lang).employer[status])
            : sentences.untitled(submissionLabels(lang).employer[status])
          : title
            ? sentences.changedTitled(title)
            : sentences.changed,
        href: requirementSubmissionsHref(lang, payload),
      };
    },
  },
  // FR-Q1 AC8: the yearly question whether the Find Workers card should stay; only the date to answer by.
  // V70: the company that asks and the vacancy it offers, never the message (FR-Q3 step Notify).
  contact_request_received: {
    label: "contactRequests",
    present: (payload, { lang, t }) => {
      const organization = text(payload, "org_name") ?? t.fallback.aCompany;
      const job = text(payload, "job_title");
      return {
        title: job ? t.contactRequest.titled(organization, job) : t.contactRequest.untitled(organization),
        href: contactRequestsPath(lang),
      };
    },
  },
  // V70: the worker's answer without the worker's name (NFR-S9); the name is on the organisation's requests page.
  contact_request_decided: {
    label: "contactRequests",
    present: (payload, { lang, t }) => {
      const decision = text(payload, "decision");
      const slug = text(payload, "org_slug");
      return {
        title: decision === "accepted" ? t.contactDecided.accepted : decision === "declined" ? t.contactDecided.declined : t.contactDecided.other,
        href: slug ? orgContactRequestsPath(lang, slug) : null,
      };
    },
  },
  // V71: an employer's inquiry to the partner, by the employer's name; never the text (FR-P2 AC11).
  inquiry_received: {
    label: "inquiries",
    present: (payload, { lang, t }) => ({
      title: t.inquiry(text(payload, "org_name") ?? t.fallback.anEmployer),
      href: connectionConversationHref(lang, payload, text(payload, "org_slug") ?? null),
    }),
  },
  // V71: what the employer asks the staffing partner for: occupation, number of workers and destination.
  workforce_request_received: {
    label: "workforceRequests",
    present: (payload, { lang, t }) => {
      const quantity = text(payload, "quantity");
      const occupation = text(payload, "occupation");
      const country = text(payload, "country_name");
      const workers = occupation ? `${quantity ? `${quantity} × ` : ""}${occupation}` : null;
      const need = workers && country ? t.workforceRequest.needIn(workers, country) : workers;
      const organization = text(payload, "org_name") ?? t.fallback.anEmployer;
      return {
        title: need ? t.workforceRequest.withNeed(organization, need) : t.workforceRequest.plain(organization),
        href: connectionConversationHref(lang, payload, text(payload, "org_slug") ?? null),
      };
    },
  },
  // V71: a company invites the worker to apply to a vacancy; the Apply button is on the invitation in the conversation.
  job_invitation: {
    label: "invitationsToApply",
    present: (payload, { lang, t }) => {
      const job = text(payload, "job_title");
      const organization = text(payload, "org_name") ?? t.fallback.aCompany;
      return {
        title: job ? t.jobInvitation.titled(organization, job) : t.jobInvitation.untitled(organization),
        href: connectionConversationHref(lang, payload, null),
      };
    },
  },
  visibility_confirmation: {
    label: "findWorkers",
    present: (payload, { lang, locale, t }) => {
      const by = text(payload, "respond_by");
      return {
        title: by ? t.visibility.by(formatDate(by, locale)) : t.visibility.plain,
        href: findWorkersCardPath(lang),
      };
    },
  },
  data_export_ready: {
    label: "account",
    present: (payload, { lang, locale, t }) => {
      const until = text(payload, "expires_at");
      return {
        title: until ? t.dataExport.until(formatDate(until, locale)) : t.dataExport.plain,
        href: dataExportPath(lang),
      };
    },
  },
};

// A kind this version of the site does not know yet (a later release added it) still shows, without a link. The sentences
// are in the language of the page; the names and titles from the payload stay as they were written.
export function presentNotification(item: Pick<NotificationItem, "kind" | "payload">, context: Context): PresentedNotification {
  const locale = asLocale(context.lang);
  const t = notificationTextMessages(locale);
  const entry = PRESENTERS[item.kind];
  if (!entry) return { title: t.unknown, kindLabel: siteMessages(locale).notification, href: null };
  const { kindLabel, ...presented } = entry.present(item.payload, { ...context, locale, t });
  return { kindLabel: t.kinds[kindLabel ?? entry.label], ...presented };
}

export const presentedKinds: readonly string[] = Object.keys(PRESENTERS);
