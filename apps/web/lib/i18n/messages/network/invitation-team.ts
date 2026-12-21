import { defineMessages } from "@/lib/i18n/messages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";

// The page of a link that invites a person to join a team (FR-J1): who it is for, the account it needs, and the way to
// accept it. Email addresses sit in a <strong> or <email> tag. roleInSentence is the role inside the English sentence,
// after a label or as a noun in the other languages. createAccount takes invitationAccountLabel, already in the case
// "create" takes.
export const teamInvitationMessages = defineMessages({
  en: {
    title: "Team invitation",
    joinInvitation: (organization: string) => `Invitation to join ${organization}`,
    forEmail: (email: string, user: string) =>
      `This invitation is for <strong>${email}</strong>. You are logged in as <strong>${user}</strong>, so you cannot accept it.`,
    shareLink: (email: string) =>
      `If you sent this invitation, share the link with the person it is for. If it is for you, log out and open it again with <email>${email}</email>.`,
    logOutAndContinue: "Log out and continue",
    backToDashboard: "Back to your dashboard",
    noLongerValid: "This invitation is no longer valid. Ask the person who invited you for a new link.",
    join: (organization: string) => `Join ${organization}`,
    invitedAs: (role: string, email: string, date: string) =>
      `You are invited as ${role}. The invitation was sent to ${email} and is valid until ${date}.`,
    roleInSentence: { owner: "owner", admin: "administrator", member: "member" },
    createAccount: (account: string) => `Create ${account}`,
    haveAccount: "I already have an account",
  },
  lt: {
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
    roleInSentence: formsMessages.catalog.lt.memberRoles,
    createAccount: (account: string) => `Sukurti ${account}`,
    haveAccount: "Jau turiu paskyrą",
  },
  ar: {
    title: "دعوة إلى الفريق",
    joinInvitation: (organization: string) => `دعوة للانضمام إلى ${organization}`,
    forEmail: (email: string, user: string) =>
      `هذه الدعوة موجهة إلى <strong>${email}</strong>. أنت مسجّل الدخول باسم <strong>${user}</strong>، لذا لا يمكنك قبولها.`,
    shareLink: (email: string) =>
      `إذا كنت أنت من أرسل هذه الدعوة، فشارك الرابط مع الشخص الموجهة إليه. وإذا كانت لك، فسجّل الخروج وافتحها مرة أخرى باستخدام <email>${email}</email>.`,
    logOutAndContinue: "تسجيل الخروج والمتابعة",
    backToDashboard: "العودة إلى لوحة التحكم",
    noLongerValid: "هذه الدعوة لم تعد صالحة. اطلب رابطًا جديدًا من الشخص الذي دعاك.",
    join: (organization: string) => `انضم إلى ${organization}`,
    invitedAs: (role: string, email: string, date: string) =>
      `أنت مدعو بدور: ${role}. أُرسلت الدعوة إلى ⁨${email}⁩ وهي صالحة حتى ${date}.`,
    roleInSentence: formsMessages.catalog.ar.memberRoles,
    createAccount: (account: string) => `إنشاء ${account}`,
    haveAccount: "لديّ حساب بالفعل",
  },
  pl: {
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
    roleInSentence: formsMessages.catalog.pl.memberRoles,
    createAccount: (account: string) => `Załóż ${account}`,
    haveAccount: "Mam już konto",
  },
  cs: {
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
    roleInSentence: formsMessages.catalog.cs.memberRoles,
    createAccount: (account: string) => `Vytvořit ${account}`,
    haveAccount: "Už mám účet",
  },
  de: {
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
    roleInSentence: formsMessages.catalog.de.memberRoles,
    createAccount: (account: string) => `Erstellen Sie ${account}`,
    haveAccount: "Ich habe bereits ein Konto",
  },
});
