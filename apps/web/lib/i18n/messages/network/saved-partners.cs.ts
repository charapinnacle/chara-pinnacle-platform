import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved-partners";

export default {
  title: "Uložení partneři",
  description: "Náborové společnosti a agentury práce, které si váš tým uložil, od nejnovějších. Partneři nikdy nevidí, kdo si je uložil.",
  emptyTitle: "Zatím nemáte žádné uložené partnery",
  emptyDescription: "Uložte si partnery na jejich profilu a najdete je zde.",
  findRecruitmentPartners: "Najít náborové partnery",
  loadError: "Vaše uložené partnery se nepodařilo načíst",
} satisfies Translation<typeof en>;
