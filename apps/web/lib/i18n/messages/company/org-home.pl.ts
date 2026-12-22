import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-home";

export default {
  title: "Organizacja",
  suspendedTitle: "Ta organizacja jest zawieszona",
  suspendedDescription:
    "Jej oferty pracy, kandydaci i rozliczenia są niedostępne. Przyczyny i sposób odpowiedzi znajdziesz w e-mailu wysłanym do właściciela i administratorów.",
  getSetUp: "Pierwsze kroki",
  doneOf: (done: number, total: number) => `Gotowe: ${formatCount(done, "pl")} z ${formatCount(total, "pl")}`,
  firstStepsDone: "Ukończone pierwsze kroki",
  doneSr: " (gotowe)",
  createOrganisation: "Utwórz organizację",
  twoStep: "Włącz weryfikację dwuetapową",
  publishVacancy: "Opublikuj pierwszą ofertę pracy",
  inviteMember: "Zaproś członka zespołu",
  choosePlan: "Wybierz plan",
} satisfies Translation<typeof en>;
