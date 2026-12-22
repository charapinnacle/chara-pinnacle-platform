import { type Translation } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import type { en } from "./invitation-team";

export default {
  title: "Einladung ins Team",
  joinInvitation: (organization: string) => `Einladung, ${organization} beizutreten`,
  forEmail: (email: string, user: string) =>
    `Diese Einladung gilt für <strong>${email}</strong>. Sie sind als <strong>${user}</strong> angemeldet und können sie daher nicht annehmen.`,
  shareLink: (email: string) =>
    `Wenn Sie diese Einladung gesendet haben, teilen Sie den Link mit der Person, für die sie bestimmt ist. Wenn sie für Sie ist, melden Sie sich ab und öffnen Sie sie erneut mit <email>${email}</email>.`,
  logOutAndContinue: "Abmelden und fortfahren",
  backToDashboard: "Zurück zu Ihrer Übersicht",
  noLongerValid: "Diese Einladung ist nicht mehr gültig. Bitten Sie die Person, die Sie eingeladen hat, um einen neuen Link.",
  join: (organization: string) => `${organization} beitreten`,
  invitedAs: (role: string, email: string, date: string) =>
    `Sie sind als ${role} eingeladen. Die Einladung wurde an ${email} gesendet und ist bis zum ${date} gültig.`,
  roleInSentence: formsMessages("de").memberRoles,
  createAccount: (account: string) => `Erstellen Sie ${account}`,
  haveAccount: "Ich habe bereits ein Konto",
} satisfies Translation<typeof en>;
