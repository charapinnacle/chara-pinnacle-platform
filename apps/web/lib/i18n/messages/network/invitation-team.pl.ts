import { type Translation } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import type { en } from "./invitation-team";

export default {
  title: "Zaproszenie do zespołu",
  joinInvitation: (organization: string) => `Zaproszenie do dołączenia: ${organization}`,
  forEmail: (email: string, user: string) =>
    `To zaproszenie jest dla adresu <strong>${email}</strong>. Korzystasz z konta <strong>${user}</strong>, więc nie możesz go przyjąć.`,
  shareLink: (email: string) =>
    `Jeśli to zaproszenie pochodzi od ciebie, udostępnij link osobie, dla której jest przeznaczone. Jeśli jest dla ciebie, wyloguj się i otwórz je ponownie, korzystając z adresu <email>${email}</email>.`,
  logOutAndContinue: "Wyloguj się i kontynuuj",
  backToDashboard: "Wróć do pulpitu",
  noLongerValid: "To zaproszenie jest już nieważne. Poproś osobę, która cię zaprosiła, o nowy link.",
  join: (organization: string) => `Dołącz do organizacji ${organization}`,
  invitedAs: (role: string, email: string, date: string) =>
    `Twoja rola: ${role}. Zaproszenie wysłano na adres ${email} i jest ważne do ${date}.`,
  roleInSentence: formsMessages("pl").memberRoles,
  createAccount: (account: string) => `Załóż ${account}`,
  haveAccount: "Mam już konto",
} satisfies Translation<typeof en>;
