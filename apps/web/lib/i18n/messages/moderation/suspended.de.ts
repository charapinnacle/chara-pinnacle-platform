import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspended";

export default {
  applicantsTitle: "Bewerbungen",
  seeDecision: "Entscheidung ansehen und Einspruch einlegen",
  subjects: {
    applicants: "Diese Organisation ist gesperrt, daher sind ihre Bewerbungen nicht verfügbar.",
    "job orders": "Diese Organisation ist gesperrt, daher sind ihre Aufträge nicht verfügbar.",
    details: "Diese Organisation ist gesperrt, daher sind ihre Angaben nicht verfügbar.",
    matches: "Diese Organisation ist gesperrt, daher sind ihre Treffer nicht verfügbar.",
    responses: "Diese Organisation ist gesperrt, daher sind ihre Antworten nicht verfügbar.",
    "saved partners": "Diese Organisation ist gesperrt, daher sind ihre gespeicherten Partner nicht verfügbar.",
    "workforce requirements": "Diese Organisation ist gesperrt, daher ist ihr Personalbedarf nicht verfügbar.",
    "candidate submissions": "Diese Organisation ist gesperrt, daher sind ihre Kandidatenvorschläge nicht verfügbar.",
    "team members": "Diese Organisation ist gesperrt, daher sind ihre Teammitglieder nicht verfügbar.",
    vacancies: "Diese Organisation ist gesperrt, daher sind ihre Stellenanzeigen nicht verfügbar.",
    analytics: "Diese Organisation ist gesperrt, daher sind ihre Analysen nicht verfügbar.",
    invitations: "Diese Organisation ist gesperrt, daher sind ihre Einladungen nicht verfügbar.",
    figures: "Diese Organisation ist gesperrt, daher sind ihre Kennzahlen nicht verfügbar.",
    "worker search": "Diese Organisation ist gesperrt, daher kann sie nicht nach Arbeitskräften suchen.",
    "employer search": "Diese Organisation ist gesperrt, daher kann sie nicht nach Arbeitgebern suchen.",
  },
  noAccessTitle: "Kein Zugriff",
  noAccessHeading: "Sie haben keinen Zugriff auf diese Seite",
  noAccessDescription: "Ihr Konto hat nicht die Rolle, die diese Seite erfordert.",
  backToDashboard: "Zurück zu Ihrem Dashboard",
  suspendedTitle: "Konto gesperrt",
  suspendedHeading: "Ihr Konto ist gesperrt",
  suspendedDescription: "Die Gründe und wie Sie reagieren können, finden Sie in der E-Mail, die wir Ihnen gesendet haben.",
} satisfies Translation<typeof en>;
