import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-tracking";

export default {
  title: "Einladungen",
  requirementsCrumb: "Personalbedarfe",
  intro: (title: string) =>
    `Die zum Bedarf „${title}“ eingeladenen Personalvermittler und Zeitarbeitsunternehmen, die neuesten zuerst. Jeder eingeladene Partner sieht den Bedarf und den Namen Ihres Unternehmens und nimmt an oder lehnt ab.`,
  introNotOpen: "Partner können eingeladen werden, solange der Bedarf offen ist.",
  noneInvited: "Noch keine Partner eingeladen",
  noneInvitedDescription:
    "Laden Sie Personalvermittler und Zeitarbeitsunternehmen aus dem Verzeichnis, über ein Partnerprofil oder aus den Vorschlägen für diesen Bedarf ein.",
  findPartners: "Partner finden",
  suggestedPartners: "Vorgeschlagene Partner",
  invitedPartners: "Eingeladene Partner",
  dates: {
    invited: (date: string) => `Eingeladen am <time>${date}</time>`,
    seen: (date: string) => `Gesehen am <time>${date}</time>`,
    answered: (date: string) => `Beantwortet am <time>${date}</time>`,
    responded: (date: string) => `Angebot abgegeben am <time>${date}</time>`,
    withdrawn: (date: string) => `Zurückgezogen am <time>${date}</time>`,
    expired: (date: string) => `Abgelaufen am <time>${date}</time>`,
  },
  seeResponse: "Angebot ansehen",
  seeResponseOf: (name: string) => `Angebot von ${name} ansehen`,
  reason: (reason: string) => `Grund: ${reason}`,
  noReason: "Kein Grund angegeben.",
  sources: {
    suggestions: "Aus den Vorschlägen eingeladen",
    directory: "Aus dem Verzeichnis eingeladen",
    profile: "Über das Partnerprofil eingeladen",
    saved: "Aus Ihren gespeicherten Partnern eingeladen",
  },
  sourceWithCriteria: (source: string, criteria: string) => `${source}. Damals erfüllte Kriterien: ${criteria}.`,
  criteriaSeparator: "; ",
  criteria: {
    industry: "arbeitet in Ihrer Branche",
    recruitment_type: "bietet die benötigte Art der Personalvermittlung an",
    capacity: "die aktuell angegebenen Arbeitskräfte decken Ihren Bedarf für jeden Beruf",
    available_before_start: "bis zu Ihrem Startdatum sind für jeden Beruf genug Arbeitskräfte verfügbar",
  },
  follow: "Verfolgen Sie jeden eingeladenen Partner: ob er die Einladung gesehen, angenommen oder abgelehnt hat.",
  seeInvitations: "Einladungen ansehen",
  usedOnPlan: (used: number, limit: number, plan: string) =>
    `${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Einladung", other: "Einladungen" })} in Ihrem Tarif ${plan} genutzt.`,
  usedOnYourPlan: (used: number, limit: number) =>
    `${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Einladung", other: "Einladungen" })} in Ihrem Tarif genutzt.`,
  makeRoom: "Wenn Sie eine Einladung ohne Angebot zurückziehen, wird Platz frei.",
} satisfies Translation<typeof en>;
