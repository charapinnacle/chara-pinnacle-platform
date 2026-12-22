import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-team-validation";

export default {
  invitationAccounts: { employer: "ein Arbeitgeberkonto", recruitment_company: "ein Konto als Personalvermittler", staffing_company: "ein Konto als Zeitarbeitsunternehmen" },
  companyTypeCannotJoin: "Diese Einladung gilt für eine andere Art von Unternehmenskonto als Ihres. Verwenden Sie eine andere E-Mail-Adresse.",
  workerCannotJoin: {
    employer: "Diese Einladung kann nur mit einem Arbeitgeberkonto angenommen werden. Verwenden Sie eine andere E-Mail-Adresse.",
    recruitment_company: "Diese Einladung kann nur mit dem Konto eines Personalvermittlers angenommen werden. Verwenden Sie eine andere E-Mail-Adresse.",
    staffing_company:
      "Diese Einladung kann nur mit dem Konto eines Zeitarbeitsunternehmens angenommen werden. Verwenden Sie eine andere E-Mail-Adresse.",
  },
  chooseRole: "Wählen Sie eine Rolle.",
  chooseOwner: "Wählen Sie, wer Inhaber wird.",
  memberLimit: (limit: number) =>
    `Ihr Tarif erlaubt ${limit} ${plural("de", limit, { one: "Teammitglied", other: "Teammitglieder" })}. Upgraden Sie Ihren Tarif, um weitere einzuladen.`,
  memberLimitReached: "Das Limit an Teammitgliedern Ihres Tarifs ist erreicht. Upgraden Sie Ihren Tarif, um weitere einzuladen.",
} satisfies Translation<typeof en>;
