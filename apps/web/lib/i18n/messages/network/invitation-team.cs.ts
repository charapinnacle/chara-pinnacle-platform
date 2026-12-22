import { type Translation } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import type { en } from "./invitation-team";

export default {
  title: "Pozvánka do týmu",
  joinInvitation: (organization: string) => `Pozvánka k připojení: ${organization}`,
  forEmail: (email: string, user: string) =>
    `Tato pozvánka je pro adresu <strong>${email}</strong>. Jste přihlášeni jako <strong>${user}</strong>, takže ji nemůžete přijmout.`,
  shareLink: (email: string) =>
    `Pokud jste tuto pozvánku odeslali vy, sdílejte odkaz s osobou, pro kterou je určena. Pokud je pro vás, odhlaste se a otevřete ji znovu s adresou <email>${email}</email>.`,
  logOutAndContinue: "Odhlásit se a pokračovat",
  backToDashboard: "Zpět na přehled",
  noLongerValid: "Tato pozvánka už není platná. Požádejte osobu, která vás pozvala, o nový odkaz.",
  join: (organization: string) => `Připojte se k organizaci ${organization}`,
  invitedAs: (role: string, email: string, date: string) =>
    `Vaše role: ${role}. Pozvánka byla odeslána na adresu ${email} a platí do ${date}.`,
  roleInSentence: formsMessages("cs").memberRoles,
  createAccount: (account: string) => `Vytvořit ${account}`,
  haveAccount: "Už mám účet",
} satisfies Translation<typeof en>;
