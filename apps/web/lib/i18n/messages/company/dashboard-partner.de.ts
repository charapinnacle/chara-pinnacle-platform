import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-partner";

export default {
  questions: {
    recruitment_company: "Welche Arbeitgeber brauchen Arbeitskräfte, die ich vermitteln kann?",
    staffing_company: "Welche Arbeitgeber brauchen Personal, das ich überlassen kann?",
  },
  profileActions: {
    legal_entity_identifier: "Ergänzen Sie Ihre Handelsregisternummer oder eine andere Kennung, um Ihr Personalprofil zu vervollständigen",
    sources_from: "Ergänzen Sie die Länder, aus denen Sie Arbeitskräfte gewinnen, um Ihr Personalprofil zu vervollständigen",
    serves_market: "Ergänzen Sie die Länder, die Sie bedienen, um Ihr Personalprofil zu vervollständigen",
    occupations: "Ergänzen Sie die Berufe, für die Sie vermitteln oder Personal überlassen, um Ihr Personalprofil zu vervollständigen",
    recruitment_type: "Ergänzen Sie Ihre Art der Vermittlung, um Ihr Personalprofil zu vervollständigen",
    staffing_types: "Ergänzen Sie Ihre Arten der Arbeitnehmerüberlassung, um Ihr Personalprofil zu vervollständigen",
    employer_pays_commitment: "Ergänzen Sie die Verpflichtung „Arbeitgeber zahlt“, um Ihr Personalprofil zu vervollständigen",
    agency_licence: "Ergänzen Sie eine gültige Lizenz, um Ihr Personalprofil zu vervollständigen",
    workforce_listing: "Ergänzen Sie die Arbeitskräfte, die Sie überlassen können, um Ihr Personalprofil zu vervollständigen",
  },
  profileActionOther: "Ergänzen Sie die fehlenden Angaben, um Ihr Personalprofil zu vervollständigen",
  actions: {
    review: "Beantworten Sie die Anfrage unseres Teams und reichen Sie Ihr Unternehmen erneut ein",
    stale: (count: number) =>
      plural("de", count, {
        one: `${formatCount(count, "de")} in der Suche ausgeblendeten Eintrag bestätigen`,
        other: `${formatCount(count, "de")} in der Suche ausgeblendete Einträge bestätigen`,
      }),
    due: (count: number) =>
      plural("de", count, {
        one: `${formatCount(count, "de")} fälligen Eintrag bestätigen`,
        other: `${formatCount(count, "de")} fällige Einträge bestätigen`,
      }),
    listingsRecruitment: "Erfassen Sie Ihre Vermittlungskapazität nach Land und Beruf",
    listingsStaffing: "Erfassen Sie die Arbeitskräfte, die Sie überlassen können, nach Land und Beruf",
    expired: (count: number) =>
      plural("de", count, {
        one: `${formatCount(count, "de")} abgelaufene Lizenz erneuern`,
        other: `${formatCount(count, "de")} abgelaufene Lizenzen erneuern`,
      }),
    expiring: (count: number) =>
      plural("de", count, {
        one: `${formatCount(count, "de")} bald ablaufende Lizenz aktualisieren`,
        other: `${formatCount(count, "de")} bald ablaufende Lizenzen aktualisieren`,
      }),
    licences: "Erfassen Sie die Lizenz, die Sie für jedes Land haben, in dem Sie tätig sind",
  },
  notIncluded: (label: string) => `${label}: nicht in Ihrem Tarif enthalten`,
  noLimit: (noun: string, label: string, count: string) => `${label}: ${count} (ohne Limit)`,
  responsesPaused: "Angebote und Kandidatenvorschläge sind pausiert",
  overLimit: "über dem Limit",
  limitReached: "Limit erreicht",
  withinLimits: "Innerhalb der Limits Ihres Tarifs",
  planAndUsage: "Tarif und Nutzung",
  freeMonthEnds: "Kostenloser Monat endet am <date></date>",
  upgrade: "Upgraden",
  managePlan: "Tarif verwalten",
  ownerChoosesPlan: "Ein Inhaber oder Administrator wählt den Tarif.",
  seeUsage: "Nutzung ansehen",
  usageOfPlan: "Nutzung Ihres Tarifs",
  nextActions: "Nächste Schritte",
  nothingNeedsAttention: "Gerade ist nichts zu tun. Bestätigen Sie Ihre Einträge regelmäßig, damit Arbeitgeber Ihre aktuelle Kapazität sehen.",
  ownerKeepsUpToDate: "Ihr Inhaber oder ein Administrator hält Profil, Einträge und Lizenzen Ihres Unternehmens aktuell.",
  commitmentNotLoaded: "Die Verpflichtung „Arbeitgeber zahlt“ konnte nicht geladen werden",
  reviewNotLoaded: "Der Prüfstatus konnte nicht geladen werden",
  planUsageNotLoaded: "Der Tarif und seine Nutzung konnten nicht geladen werden",
  enterCodeToSeePlan: "Geben Sie Ihren Code der Bestätigung in zwei Schritten ein, um Ihren Tarif und seine Nutzung zu sehen.",
  ownersSeePlanOnceSetUp: "Inhaber und Administratoren sehen den Tarif und seine Nutzung, sobald die Bestätigung in zwei Schritten eingerichtet ist.",
  figuresNotLoaded: "Die Zahlen Ihres Unternehmens konnten nicht geladen werden",
  profileHidden: "Unser Team hat Ihr Profil in den Partnerverzeichnissen ausgeblendet.",
  seeWhy: "Den Grund finden Sie in Ihrem Personalprofil",
  capacityListings: "Kapazitätseinträge",
  workforceListings: "Personaleinträge",
  yourActivity: "Ihre Aktivität",
  fittingJobOrders: "Passende Personalaufträge",
  workforceRequests: "Personalanfragen",
  fromEmployers: (count: number) =>
    plural("de", count, { one: `Von ${formatCount(count, "de")} Arbeitgeber`, other: `Von ${formatCount(count, "de")} Arbeitgebern` }),
  invitationsWaiting: "Offene Einladungen",
  responses: "Angebote",
  shortlistedSelected: (shortlisted: number, selected: number) =>
    `${formatCount(shortlisted, "de")} in der Vorauswahl, ${formatCount(selected, "de")} ausgewählt`,
  candidatesSubmitted: "Vorgeschlagene Kandidaten",
  hired: (count: number) => `${formatCount(count, "de")} eingestellt`,
  partnerRequestsWaiting: "Offene Anfragen an Sie",
  unreadNotLoaded: "Ihre ungelesenen Nachrichten konnten nicht geladen werden",
  fewerThanMatch: (count: number) => `Weniger als ${formatCount(count, "de")} passen`,
  listingsNotLoaded: "Die Einträge konnten nicht geladen werden",
  needConfirming: (count: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} muss bestätigt werden`,
      other: `${formatCount(count, "de")} müssen bestätigt werden`,
    }),
  notInPlan: "Nicht in Ihrem Tarif",
  currentLicences: (count: number) => plural("de", count, { one: "Gültige Lizenz", other: "Gültige Lizenzen" }),
  expired: (count: number) => `${formatCount(count, "de")} abgelaufen`,
  expiresSoon: (count: number) =>
    plural("de", count, { one: `${formatCount(count, "de")} läuft bald ab`, other: `${formatCount(count, "de")} laufen bald ab` }),
  profileViews: "Profilaufrufe, 30 Tage",
  followersNotLoaded: "Die Zahl der Follower konnte nicht geladen werden",
  followers: "Follower",
  decided: {
    info_requested: {
      title: "Unser Team hat weitere Informationen angefordert",
      text: "Prüfen Sie den Schritt, den unser Team genannt hat, und reichen Sie Ihr Unternehmen dann erneut ein.",
    },
    listed: { title: "Ihr Unternehmen ist gelistet", text: "Arbeitgeber finden es in den Partnerverzeichnissen." },
    declined: { title: "Ihr Unternehmen ist nicht gelistet", text: "Unser Team hat entschieden, es nicht in die Partnerverzeichnisse aufzunehmen." },
  },
  checkStep: {
    company: "Prüfen Sie Ihre Unternehmensangaben und reichen Sie Ihr Unternehmen dann erneut ein.",
    where_you_serve: "Prüfen Sie, wo Sie tätig sind und was Sie anbieten, und reichen Sie Ihr Unternehmen dann erneut ein.",
    commitments: "Prüfen Sie die Verpflichtung „Arbeitgeber zahlt“ und reichen Sie Ihr Unternehmen dann erneut ein.",
    licences: "Prüfen Sie Ihre Lizenzen und reichen Sie Ihr Unternehmen dann erneut ein.",
  },
  staysListedMeanwhile: "Ihr Unternehmen bleibt in der Zwischenzeit gelistet.",
  waitingForReview: "Ihr Unternehmen wartet auf die Prüfung",
  reviewing: (name: string, days: number) =>
    `Unser Team prüft ${name}. Eine Prüfung dauert in der Regel ${plural("de", days, { one: "einen Arbeitstag", other: `${days} Arbeitstage` })}.`,
  staysListedDuringReview: "Ihr Unternehmen bleibt gelistet, während unser Team die Änderung prüft.",
  notShownUntilDone: "Bis dahin wird Ihr Unternehmen Arbeitgebern nicht angezeigt.",
  reviewAndSubmitAgain: "Prüfen und erneut einreichen",
  howToAppeal: "So legen Sie Widerspruch gegen diese Entscheidung ein",
  messageFromTeam: "Nachricht unseres Teams",
  reason: "Grund",
  updateProfile: "Personalprofil aktualisieren",
  seeProfile: "Personalprofil ansehen",
} satisfies Translation<typeof en>;
