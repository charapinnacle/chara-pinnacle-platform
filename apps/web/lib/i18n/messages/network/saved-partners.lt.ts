import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved-partners";

export default {
  title: "Išsaugoti partneriai",
  description: "Jūsų komandos išsaugotos įdarbinimo agentūros ir laikinojo įdarbinimo įmonės, naujausios viršuje. Partneriai niekada nemato, kas juos išsaugojo.",
  emptyTitle: "Išsaugotų partnerių dar nėra",
  emptyDescription: "Išsaugokite partnerius jų profilyje ir rasite juos čia.",
  findRecruitmentPartners: "Ieškoti įdarbinimo partnerių",
  loadError: "Jūsų išsaugotų partnerių nepavyko įkelti",
} satisfies Translation<typeof en>;
