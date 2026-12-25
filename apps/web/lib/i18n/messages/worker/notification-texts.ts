import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/worker/notification-texts.lt";
import ar from "#translations/worker/notification-texts.ar";
import pl from "#translations/worker/notification-texts.pl";
import cs from "#translations/worker/notification-texts.cs";
import de from "#translations/worker/notification-texts.de";

// The sentences of the in-app notification list, one per kind and case (lib/notifications/present.ts), and the short
// names of the kinds. Titles of vacancies and requirements are quoted, and countries and occupations stand as labels in
// the languages whose nouns change with the case. Read on the server only: the list receives the finished sentences.
export const en = {
  kinds: {
    newApplication: "New application",
    applicationUpdate: "Application update",
    moderation: "Moderation",
    billing: "Billing",
    legal: "Legal",
    security: "Security",
    account: "Account",
    partnerReview: "Partner review",
    licences: "Licences",
    availability: "Availability",
    followedCompanies: "Followed companies",
    workforceRequirements: "Workforce requirements",
    invitations: "Invitations",
    responses: "Responses",
    jobOrders: "Job orders",
    messages: "Messages",
    submissions: "Submissions",
    contactRequests: "Contact requests",
    inquiries: "Inquiries",
    workforceRequests: "Workforce requests",
    invitationsToApply: "Invitations to apply",
    findWorkers: "Find Workers",
  },
  unknown: "You have a new notification",
  fallback: {
    theEmployer: "The employer",
    anEmployer: "An employer",
    aPartner: "A partner",
    byPartner: "a partner",
    aCompany: "A company",
    followedCompany: "A company you follow",
    otherParty: "The other party",
    aRecruitmentCompany: "A recruitment company",
    byRecruitmentCompany: "a recruitment company",
  },
  applicationReceived: (job: string) => `New application for ${job}`,
  applicationReceivedUntitled: "New application for your vacancy",
  application: {
    stage: (job: string, stage: string) => `Your application for ${job} is now ${stage}`,
    stageUntitled: (stage: string) => `Your application for your application is now ${stage}`,
    withdrawn: (job: string) => `You withdrew your application for ${job}`,
    withdrawnUntitled: "You withdrew your application for your application",
    update: (job: string) => `There is an update on your application for ${job}`,
    updateUntitled: "There is an update on your application for your application",
  },
  submission: {
    stage: (partner: string, job: string, stage: string) => `Your submission by ${partner} for ${job} is now ${stage}`,
    stageUntitled: (partner: string, stage: string) => `Your submission by ${partner} for your application is now ${stage}`,
    update: (partner: string, job: string) => `There is an update on your submission by ${partner} for ${job}`,
    updateUntitled: (partner: string) => `There is an update on your submission by ${partner} for your application`,
  },
  vacancyHidden: (job: string) => `${job} was hidden by moderation`,
  vacancyHiddenUntitled: "A vacancy was hidden by moderation",
  trialEndsOn: (date: string) => `Your trial ends on ${date}`,
  trialEndsSoon: "Your trial ends soon",
  paymentFailed: "A payment for your subscription failed",
  legalVersion: (document: string) => `New version of the ${document}`,
  legalVersionUntitled: "A legal document has a new version",
  mfaReset: "Your two-step verification was reset",
  deletionOn: (date: string) => `Your account will be deleted on ${date}`,
  deletionSet: "Your account is set to be deleted",
  orgSuspended: (org: string) => `${org} was suspended`,
  orgSuspendedUntitled: "Your organisation was suspended",
  accountSuspended: "Your account was suspended",
  accountReinstated: "Your account was reinstated",
  accountExists: "Someone tried to sign up with your email address",
  partnerApproved: (org: string) => `${org} is now listed in the partner directories`,
  partnerApprovedUntitled: "Your company is now listed in the partner directories",
  infoRequested: {
    company: "Our team needs more information about your company details",
    where_you_serve: "Our team needs more information about where you serve and what you offer",
    commitments: "Our team needs more information about the employer-pays commitment",
    licences: "Our team needs more information about your licences",
    other: "Our team needs more information about your company",
  },
  partnerDeclined: (org: string) => `${org} was not listed in the partner directories`,
  partnerDeclinedUntitled: "Your company was not listed in the partner directories",
  licence: {
    expiresOn: (date: string) => `Your licence expires on ${date}`,
    expiresSoon: "Your licence expires soon",
    expiresOnFor: (country: string, date: string) => `Your licence for ${country} expires on ${date}`,
    expiresSoonFor: (country: string) => `Your licence for ${country} expires soon`,
    expired: "Your licence has expired",
    expiredFor: (country: string) => `Your licence for ${country} has expired`,
  },
  listings: {
    count: (count: number) =>
      plural("en", count, { one: `${count} availability listing needs confirming`, other: `${count} availability listings need confirming` }),
    some: "Some availability listings need confirming",
  },
  followed: {
    both: (org: string, vacancies: number, jobOrders: number) =>
      `${org} published ${plural("en", vacancies, { one: `${vacancies} new vacancy`, other: `${vacancies} new vacancies` })} and ${plural("en", jobOrders, { one: `${jobOrders} new job order`, other: `${jobOrders} new job orders` })}`,
    jobOrder: (org: string, title: string) => `${org} published a new job order: ${title}`,
    jobOrders: (org: string, count: number) => `${org} published ${count} new job orders`,
    vacancy: (org: string, title: string) => `${org} published a new vacancy: ${title}`,
    vacancies: (org: string, count: number) => `${org} published ${count} new vacancies`,
    some: (org: string) => `${org} published new vacancies`,
  },
  reportClosed: (reference: string) => `Your report ${reference} was closed`,
  disagreeLead: "If you disagree with this outcome, see the",
  appeal: {
    message: "Your appeal about your message was decided",
    contact_request: "Your appeal about your contact request was decided",
    titled: (title: string) => `Your appeal about ${title} was decided`,
    plain: "Your appeal was decided",
    reversed: "the decision was reversed",
    upheld: "the decision was upheld",
    decided: (appeal: string, outcome: string) => `${appeal}: ${outcome}`,
  },
  sentShown: { message: "Your message is shown again", contact_request: "Your contact request is shown again" },
  sentHidden: { message: "Your message was hidden by moderation", contact_request: "Your contact request was hidden by moderation" },
  moderatedShown: {
    requirement: (title: string) => `Your requirement ${title} is shown again`,
    partner_response: (title: string) => `Your response to ${title} is shown again`,
    candidate_submission: (title: string) => `Your candidate submission for ${title} is shown again`,
  },
  moderatedHidden: {
    requirement: (title: string) => `Your requirement ${title} was hidden by moderation`,
    partner_response: (title: string) => `Your response to ${title} was hidden by moderation`,
    candidate_submission: (title: string) => `Your candidate submission for ${title} was hidden by moderation`,
  },
  moderatedShownUntitled: {
    requirement: "Your requirement a job order is shown again",
    partner_response: "Your response to a job order is shown again",
    candidate_submission: "Your candidate submission for a job order is shown again",
  },
  moderatedHiddenUntitled: {
    requirement: "Your requirement a job order was hidden by moderation",
    partner_response: "Your response to a job order was hidden by moderation",
    candidate_submission: "Your candidate submission for a job order was hidden by moderation",
  },
  profileShown: "Your public profile is shown again",
  profileHidden: "Your public profile was hidden by moderation",
  closing: {
    onTitled: (title: string, date: string) => `"${title}" closes on ${date}`,
    soonTitled: (title: string) => `"${title}" closes soon`,
    on: (date: string) => `A workforce requirement closes on ${date}`,
    soon: "A workforce requirement closes soon",
  },
  changed: {
    titled: (employer: string, title: string) => `${employer} changed "${title}"`,
    untitled: (employer: string) => `${employer} changed a workforce requirement`,
    withFields: (change: string, fields: string) => `${change}: ${fields}`,
  },
  closed: {
    titled: { filled: (title: string) => `"${title}" is filled`, closed: (title: string) => `"${title}" is closed` },
    responded: { filled: "A workforce requirement you responded to is filled", closed: "A workforce requirement you responded to is closed" },
    invited: { filled: "A workforce requirement you are invited to is filled", closed: "A workforce requirement you are invited to is closed" },
  },
  jobOrderMatch: (title: string) => `New job order: ${title}`,
  jobOrderMatchUntitled: "A new job order fits your company",
  invited: {
    titled: (employer: string, title: string) => `${employer} invited your company to "${title}"`,
    untitled: (employer: string) => `${employer} invited your company to a workforce requirement`,
  },
  invitationWithdrawn: {
    titled: (employer: string, title: string) => `${employer} withdrew the invitation to "${title}"`,
    untitled: (employer: string) => `${employer} withdrew the invitation to a workforce requirement`,
  },
  responseReceived: {
    titled: (partner: string, title: string) => `${partner} responded to "${title}"`,
    untitled: (partner: string) => `${partner} responded to your workforce requirement`,
  },
  responseWithdrawn: {
    titled: (partner: string, title: string) => `${partner} withdrew its response to "${title}"`,
    untitled: (partner: string) => `${partner} withdrew its response to your workforce requirement`,
  },
  responseDecided: {
    titled: {
      shortlisted: (employer: string, title: string) => `${employer} shortlisted your response to "${title}"`,
      selected: (employer: string, title: string) => `${employer} selected your company for "${title}"`,
      declined: (employer: string, title: string) => `${employer} declined your response to "${title}"`,
      submissions_allowed: (employer: string, title: string) => `${employer} allows your company to submit candidates for "${title}"`,
      other: (employer: string, title: string) => `${employer} decided your response to "${title}"`,
    },
    untitled: {
      shortlisted: (employer: string) => `${employer} shortlisted your response to a workforce requirement`,
      selected: (employer: string) => `${employer} selected your company for a workforce requirement`,
      declined: (employer: string) => `${employer} declined your response to a workforce requirement`,
      submissions_allowed: (employer: string) => `${employer} allows your company to submit candidates for a workforce requirement`,
      other: (employer: string) => `${employer} decided your response to a workforce requirement`,
    },
  },
  newMessages: {
    count: (sender: string, count: number) => `${sender} sent you ${plural("en", count, { one: `${count} unread message`, other: `${count} unread messages` })}`,
    countAbout: (sender: string, count: number, title: string) =>
      `${sender} sent you ${plural("en", count, { one: `${count} unread message`, other: `${count} unread messages` })} about "${title}"`,
    fresh: (sender: string) => `${sender} sent you new messages`,
    freshAbout: (sender: string, title: string) => `${sender} sent you new messages about "${title}"`,
  },
  submissionRequest: {
    titled: (partner: string, title: string) => `${partner} would like to propose you for "${title}"`,
    untitled: (partner: string) => `${partner} would like to propose you for a job`,
  },
  submissionApproved: {
    own: (title: string) => `A candidate you proposed was submitted for "${title}"`,
    ownUntitled: "A candidate you proposed was submitted for a workforce requirement",
    by: (partner: string, title: string) => `A candidate proposed by ${partner} was submitted for "${title}"`,
    byUntitled: (partner: string) => `A candidate proposed by ${partner} was submitted for a workforce requirement`,
  },
  submissionWithdrawn: {
    own: (title: string) => `A candidate you proposed withdrew from "${title}"`,
    ownUntitled: "A candidate you proposed withdrew from a workforce requirement",
    by: (partner: string, title: string) => `A candidate proposed by ${partner} withdrew from "${title}"`,
    byUntitled: (partner: string) => `A candidate proposed by ${partner} withdrew from a workforce requirement`,
  },
  submissionStage: {
    titled: (title: string, stage: string) => `A candidate you submitted for "${title}" is now ${stage}`,
    untitled: (stage: string) => `A candidate you submitted for a workforce requirement is now ${stage}`,
    changedTitled: (title: string) => `The stage of a candidate you submitted for "${title}" changed`,
    changed: "The stage of a candidate you submitted for a workforce requirement changed",
  },
  contactRequest: {
    titled: (org: string, job: string) => `${org} would like to contact you about "${job}"`,
    untitled: (org: string) => `${org} would like to contact you`,
  },
  contactDecided: {
    accepted: "A worker accepted your contact request",
    declined: "A worker declined your contact request",
    other: "A worker answered your contact request",
  },
  inquiry: (org: string) => `${org} sent you an inquiry`,
  workforceRequest: {
    plain: (org: string) => `${org} requests workers`,
    withNeed: (org: string, need: string) => `${org} requests workers: ${need}`,
    needIn: (need: string, country: string) => `${need} in ${country}`,
  },
  jobInvitation: {
    titled: (org: string, job: string) => `${org} invites you to apply to "${job}"`,
    untitled: (org: string) => `${org} invites you to apply`,
  },
  visibility: {
    by: (date: string) => `Please confirm by ${date} that your card should stay in Find Workers`,
    plain: "Please confirm that your card should stay in Find Workers",
  },
  dataExport: {
    until: (date: string) => `Your data is ready to download until ${date}`,
    plain: "Your data is ready to download",
  },
};

export const notificationTextMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./notification-texts.lt"),
  ar: () => import("./notification-texts.ar"),
  pl: () => import("./notification-texts.pl"),
  cs: () => import("./notification-texts.cs"),
  de: () => import("./notification-texts.de"),
});
