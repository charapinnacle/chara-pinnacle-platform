import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-home";

export default {
  title: "Organisation",
  suspendedTitle: "Diese Organisation ist gesperrt",
  suspendedDescription:
    "Ihre Stellenangebote, Bewerber und Abrechnung sind nicht verfügbar. Die Gründe und wie Sie reagieren können, finden Sie in der E-Mail, die wir an den Inhaber und die Administratoren gesendet haben.",
  getSetUp: "Einrichtung",
  doneOf: (done: number, total: number) => `${formatCount(done, "de")} von ${formatCount(total, "de")} erledigt`,
  firstStepsDone: "Erledigte erste Schritte",
  doneSr: " (erledigt)",
  createOrganisation: "Organisation anlegen",
  twoStep: "Zwei-Schritt-Verifizierung einrichten",
  publishVacancy: "Erstes Stellenangebot veröffentlichen",
  inviteMember: "Teammitglied einladen",
  choosePlan: "Tarif wählen",
} satisfies Translation<typeof en>;
