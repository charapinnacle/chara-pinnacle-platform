import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-team-validation";

export default {
  invitationAccounts: { employer: "darbdavio paskyrą", recruitment_company: "įdarbinimo agentūros paskyrą", staffing_company: "laikinojo įdarbinimo įmonės paskyrą" },
  companyTypeCannotJoin: "Šis kvietimas skirtas kito tipo įmonės paskyrai nei jūsų. Naudokite kitą el. pašto adresą.",
  workerCannotJoin: {
    employer: "Šį kvietimą gali priimti tik darbdavio paskyra. Naudokite kitą el. pašto adresą.",
    recruitment_company: "Šį kvietimą gali priimti tik įdarbinimo agentūros paskyra. Naudokite kitą el. pašto adresą.",
    staffing_company: "Šį kvietimą gali priimti tik laikinojo įdarbinimo įmonės paskyra. Naudokite kitą el. pašto adresą.",
  },
  chooseRole: "Pasirinkite vaidmenį.",
  chooseOwner: "Pasirinkite, kas taps savininku.",
  memberLimit: (limit: number) =>
    `Jūsų plane leidžiamas komandos narių skaičius: ${limit}. Norėdami pakviesti daugiau, pasirinkite aukštesnį planą.`,
  memberLimitReached: "Pasiektas jūsų plano komandos narių limitas. Norėdami pakviesti daugiau, pasirinkite aukštesnį planą.",
} satisfies Translation<typeof en>;
