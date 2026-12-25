import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-team-validation";

export default {
  invitationAccounts: { employer: "účet zaměstnavatele", recruitment_company: "účet náborové společnosti", staffing_company: "účet agentury práce" },
  companyTypeCannotJoin: "Tato pozvánka je určena pro jiný typ firemního účtu, než máte vy. Použijte jinou e-mailovou adresu.",
  workerCannotJoin: {
    employer: "Tuto pozvánku může přijmout pouze účet zaměstnavatele. Použijte jinou e-mailovou adresu.",
    recruitment_company: "Tuto pozvánku může přijmout pouze účet náborové společnosti. Použijte jinou e-mailovou adresu.",
    staffing_company: "Tuto pozvánku může přijmout pouze účet agentury práce. Použijte jinou e-mailovou adresu.",
  },
  chooseRole: "Vyberte roli.",
  chooseOwner: "Vyberte, kdo se stane vlastníkem.",
  memberLimit: (limit: number) => `Maximální počet členů týmu ve vašem tarifu: ${limit}. Chcete-li pozvat další, přejděte na vyšší tarif.`,
  memberLimitReached: "Dosáhli jste limitu členů týmu ve vašem tarifu. Chcete-li pozvat další, přejděte na vyšší tarif.",
} satisfies Translation<typeof en>;
