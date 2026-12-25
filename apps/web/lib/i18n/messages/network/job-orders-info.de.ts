import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-orders-info";

export default {
  title: "Personalaufträge",
  lead: "Arbeitgeber veröffentlichen ihren Personalbedarf als Personalaufträge, etwa „Deutschland, 100 Schweißer“, für Personalvermittler und Zeitarbeitsunternehmen, die die Arbeitskräfte stellen können.",
  findHeading: "Personalaufträge finden",
  jobOrdersFor: "Personalaufträge für <name></name>",
  employerPublishes:
    "Ihr Unternehmen veröffentlicht Personalaufträge aus seinen <link>Personalbedarfen</link>: Wählen Sie beim Veröffentlichen den Marktplatz für Personalaufträge.",
  forListed: "Personalaufträge sind für Personalvermittler und Zeitarbeitsunternehmen, die in den Partnerverzeichnissen gelistet sind.",
  signInToSee:
    "Melden Sie sich mit Ihrem Personalvermittler oder Zeitarbeitsunternehmen an, um die Personalaufträge zu sehen, oder registrieren Sie Ihr Unternehmen.",
  signUpRecruitment: "Als Personalvermittler registrieren",
  signUpStaffing: "Als Zeitarbeitsunternehmen registrieren",
  whoSeesHeading: "Wer einen Personalauftrag sieht",
  whoSees:
    "Unternehmen, die in den Partnerverzeichnissen gelistet sind, sehen jeden offenen Personalauftrag. Unternehmen mit einem kostenpflichtigen Partner-Tarif, die sein Ziel bedienen und einen seiner Berufe angeben, sehen ihn vollständig; die anderen sehen Titel, Ziel und Anzahl der Arbeitskräfte sowie, was sie ihrem Profil hinzufügen müssen.",
  newestFirst: "Die neuesten Personalaufträge stehen oben. Kein Unternehmen zahlt dafür, einen Personalauftrag früher oder weiter oben in der Liste zu sehen.",
  nameHeading: "Der Name des Arbeitgebers",
  employerName: (notNamed: string) =>
    `Der Arbeitgeber entscheidet, ob sein Name angezeigt wird. Andernfalls steht im Personalauftrag „${notNamed}“ mit Branche und Ziel, bis der Arbeitgeber ein Unternehmen einlädt oder dessen Angebot in die engere Wahl nimmt.`,
  emailHeading: "Neue Personalaufträge per E-Mail",
  emailText: (setting: string) =>
    `Inhaber und Administratoren eines gelisteten Unternehmens können in ihren Benachrichtigungseinstellungen „${setting}“ einschalten: eine E-Mail für jeden neuen Personalauftrag, den ihr Unternehmen vollständig sieht, bis zu einem Tageslimit.`,
} satisfies Translation<typeof en>;
