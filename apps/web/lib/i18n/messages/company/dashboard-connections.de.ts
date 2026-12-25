import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-connections";

export default {
  matching: {
    fewerThan: {
      employer: (count: number) => `Weniger als ${formatCount(count, "de")} Arbeitskräfte passen zu Ihrem Bedarf.`,
      partner: (count: number) => `Weniger als ${formatCount(count, "de")} Arbeitskräfte passen zu den Berufen und Ländern, die Sie bedienen.`,
    },
    none: {
      employer:
        "Noch passt keine sichtbare Arbeitskraft zu Ihrem offenen Bedarf und Ihren Stellen. Versuchen Sie in der Arbeitskräftesuche andere Filter.",
      partner:
        "Noch passt keine sichtbare Arbeitskraft zu den Berufen und Ländern, die Sie bedienen. Versuchen Sie in der Arbeitskräftesuche andere Filter.",
    },
    count: {
      employer: (count: number) =>
        plural("de", count, {
          one: `${formatCount(count, "de")} Arbeitskraft, die sichtbar sein möchte, passt zu Ihrem Bedarf.`,
          other: `${formatCount(count, "de")} Arbeitskräfte, die sichtbar sein möchten, passen zu Ihrem Bedarf.`,
        }),
      partner: (count: number) =>
        plural("de", count, {
          one: `${formatCount(count, "de")} Arbeitskraft, die sichtbar sein möchte, passt zu den Berufen und Ländern, die Sie bedienen.`,
          other: `${formatCount(count, "de")} Arbeitskräfte, die sichtbar sein möchten, passen zu den Berufen und Ländern, die Sie bedienen.`,
        }),
    },
  },
  unavailable: {
    feature_not_in_plan: "Die Arbeitskräftesuche ist in den kostenpflichtigen Tarifen enthalten.",
    not_listed: "Die Arbeitskräftesuche steht bereit, sobald Ihr Unternehmen geprüft und gelistet ist.",
    profile_hidden: "Die Arbeitskräftesuche ist nicht verfügbar, solange unser Team Ihr Profil ausblendet.",
    organization_suspended: "Die Arbeitskräftesuche ist nicht verfügbar, solange Ihre Organisation gesperrt ist.",
  },
  matchingWorkers: "Passende Arbeitskräfte",
  upgradeYourPlan: "Tarif upgraden",
  askOwnerToUpgrade: "Bitten Sie einen Inhaber oder Administrator Ihres Unternehmens um ein Tarif-Upgrade.",
  visibleWorkersWhoMatch: "Sichtbare passende Arbeitskräfte",
  findWorkers: "Arbeitskräfte finden",
  unreadMessages: "Ungelesene Nachrichten",
  ownersReadAfterCheck: "Inhaber und Administratoren lesen die Nachrichten des Unternehmens nach der Bestätigung in zwei Schritten.",
  noUnread: "Keine ungelesenen Nachrichten. Unterhaltungen beginnen bei Bewerbungen, Einladungen, Angeboten und Anfragen.",
  openMessages: "Nachrichten öffnen",
  readUnreadOne: "Ungelesene Nachricht lesen",
  readUnreadMany: "Ungelesene Nachrichten lesen",
  inquiriesAndRequests: "Anfragen und Personalanfragen",
  sendInquiry: "Senden Sie eine Anfrage oder fordern Sie Personal über das Profil eines Partners an.",
  findPartners: "Partner finden",
  waitingForPartner: "Wartet auf Antwort des Partners",
  answeredByPartner: "Vom Partner beantwortet",
  readPartnersAnswers: "Antworten der Partner lesen",
  seeConversations: "Ihre Unterhaltungen ansehen",
} satisfies Translation<typeof en>;
