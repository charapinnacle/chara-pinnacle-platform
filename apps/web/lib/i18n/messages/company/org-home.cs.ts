import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-home";

export default {
  title: "Organizace",
  suspendedTitle: "Tato organizace je pozastavena",
  suspendedDescription:
    "Její pracovní nabídky, uchazeči a fakturace nejsou dostupné. Důvody a způsob, jak reagovat, najdete v e-mailu, který jsme poslali vlastníkovi a správcům.",
  getSetUp: "První kroky",
  doneOf: (done: number, total: number) => `Hotovo: ${formatCount(done, "cs")} z ${formatCount(total, "cs")}`,
  firstStepsDone: "Dokončené první kroky",
  doneSr: " (hotovo)",
  createOrganisation: "Vytvořte organizaci",
  twoStep: "Nastavte dvoufázové ověření",
  publishVacancy: "Zveřejněte první pracovní nabídku",
  inviteMember: "Pozvěte člena týmu",
  choosePlan: "Vyberte tarif",
} satisfies Translation<typeof en>;
