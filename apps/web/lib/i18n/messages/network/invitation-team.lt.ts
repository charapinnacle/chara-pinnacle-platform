import { type Translation } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import type { en } from "./invitation-team";

export default {
  title: "Kvietimas į komandą",
  joinInvitation: (organization: string) => `Kvietimas prisijungti: ${organization}`,
  forEmail: (email: string, user: string) =>
    `Šis kvietimas skirtas adresui <strong>${email}</strong>. Esate prisijungę kaip <strong>${user}</strong>, todėl negalite jo priimti.`,
  shareLink: (email: string) =>
    `Jei šį kvietimą išsiuntėte jūs, pasidalykite nuoroda su asmeniu, kuriam jis skirtas. Jei jis skirtas jums, atsijunkite ir atidarykite jį dar kartą prisijungę adresu <email>${email}</email>.`,
  logOutAndContinue: "Atsijungti ir tęsti",
  backToDashboard: "Grįžti į suvestinę",
  noLongerValid: "Šis kvietimas nebegalioja. Paprašykite jus pakvietusio asmens naujos nuorodos.",
  join: (organization: string) => `Prisijunkite prie organizacijos ${organization}`,
  invitedAs: (role: string, email: string, date: string) => `Jūsų vaidmuo: ${role}. Kvietimas išsiųstas adresu ${email} ir galioja iki ${date}.`,
  roleInSentence: formsMessages("lt").memberRoles,
  createAccount: (account: string) => `Sukurti ${account}`,
  haveAccount: "Jau turiu paskyrą",
} satisfies Translation<typeof en>;
