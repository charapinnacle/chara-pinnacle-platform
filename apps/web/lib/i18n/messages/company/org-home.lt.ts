import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-home";

export default {
  title: "Organizacija",
  suspendedTitle: "Ši organizacija sustabdyta",
  suspendedDescription:
    "Jos laisvos darbo vietos, kandidatai ir atsiskaitymai nepasiekiami. Priežastis ir kaip atsakyti rasite laiške, kurį išsiuntėme savininkui ir administratoriams.",
  getSetUp: "Pirmieji žingsniai",
  doneOf: (done: number, total: number) => `Atlikta: ${formatCount(done, "lt")} iš ${formatCount(total, "lt")}`,
  firstStepsDone: "Atlikti pirmieji žingsniai",
  doneSr: " (atlikta)",
  createOrganisation: "Sukurkite organizaciją",
  twoStep: "Įjunkite dviejų veiksmų patvirtinimą",
  publishVacancy: "Paskelbkite pirmąją laisvą darbo vietą",
  inviteMember: "Pakvieskite komandos narį",
  choosePlan: "Pasirinkite planą",
} satisfies Translation<typeof en>;
