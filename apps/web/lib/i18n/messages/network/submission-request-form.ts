import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The partner's form that asks a candidate's permission to be submitted for a requirement.
export const submissionRequestFormMessages = defineMessages({
  en: {
    notSent: "The request was not sent",
    sent: "Request sent",
    alreadyWaiting: "A request to this address was already waiting for the candidate's answer.",
    emailLabel: "Candidate's email address",
    emailHelp: (max: number) =>
      `The candidate receives the request at this address and answers it in their worker account. Up to ${formatCount(max, "en")} characters.`,
    noteLabel: "Note to the candidate (optional)",
    noteHelp: (counter: string) => `The candidate reads the note, and the employer too once the candidate approves. ${counter}.`,
    sending: "Sending",
    send: "Send request",
  },
  lt: {
    notSent: "Prašymas neišsiųstas",
    sent: "Prašymas išsiųstas",
    alreadyWaiting: "Prašymas šiuo adresu jau laukė kandidato atsakymo.",
    emailLabel: "Kandidato el. pašto adresas",
    emailHelp: (max: number) =>
      `Kandidatas gaus prašymą šiuo adresu ir atsakys į jį savo darbuotojo paskyroje. Ne daugiau kaip ${formatCount(max, "lt")} simb.`,
    noteLabel: "Pastaba kandidatui (neprivaloma)",
    noteHelp: (counter: string) => `Pastabą skaitys kandidatas, o jam patvirtinus – ir darbdavys. ${counter}.`,
    sending: "Siunčiama",
    send: "Siųsti prašymą",
  },
  ar: {
    notSent: "لم يتم إرسال الطلب",
    sent: "تم إرسال الطلب",
    alreadyWaiting: "كان هناك طلب إلى هذا العنوان بانتظار رد المرشح بالفعل.",
    emailLabel: "البريد الإلكتروني للمرشح",
    emailHelp: (max: number) =>
      `يتلقى المرشح الطلب على هذا العنوان ويرد عليه في حساب العامل الخاص به. حتى ${formatCount(max, "ar")} حرف.`,
    noteLabel: "ملاحظة للمرشح (اختياري)",
    noteHelp: (counter: string) => `يقرأ المرشح الملاحظة، ويقرؤها صاحب العمل أيضًا بعد موافقة المرشح. ${counter}.`,
    sending: "جارٍ الإرسال",
    send: "إرسال الطلب",
  },
  pl: {
    notSent: "Prośba nie została wysłana",
    sent: "Prośba wysłana",
    alreadyWaiting: "Prośba na ten adres już czekała na odpowiedź kandydata.",
    emailLabel: "Adres e-mail kandydata",
    emailHelp: (max: number) =>
      `Kandydat otrzyma prośbę na ten adres i odpowie na nią na swoim koncie pracownika. Maksymalnie ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    noteLabel: "Notatka dla kandydata (opcjonalnie)",
    noteHelp: (counter: string) => `Notatkę przeczyta kandydat, a po jego zgodzie także pracodawca. ${counter}.`,
    sending: "Wysyłanie",
    send: "Wyślij prośbę",
  },
  cs: {
    notSent: "Žádost nebyla odeslána",
    sent: "Žádost odeslána",
    alreadyWaiting: "Žádost na tuto adresu už čekala na odpověď kandidáta.",
    emailLabel: "E-mailová adresa kandidáta",
    emailHelp: (max: number) =>
      `Kandidát dostane žádost na tuto adresu a odpoví na ni ve svém účtu pracovníka. Nejvýše ${formatCount(max, "cs")} znaků.`,
    noteLabel: "Poznámka pro kandidáta (nepovinné)",
    noteHelp: (counter: string) => `Poznámku si přečte kandidát, a jakmile schválí, také zaměstnavatel. ${counter}.`,
    sending: "Odesílá se",
    send: "Odeslat žádost",
  },
  de: {
    notSent: "Die Anfrage wurde nicht gesendet",
    sent: "Anfrage gesendet",
    alreadyWaiting: "Eine Anfrage an diese Adresse wartete bereits auf die Antwort des Kandidaten.",
    emailLabel: "E-Mail-Adresse des Kandidaten",
    emailHelp: (max: number) =>
      `Der Kandidat erhält die Anfrage an diese Adresse und beantwortet sie in seinem Konto als Arbeitskraft. Bis zu ${formatCount(max, "de")} Zeichen.`,
    noteLabel: "Notiz an den Kandidaten (optional)",
    noteHelp: (counter: string) => `Der Kandidat liest die Notiz, und nach seiner Zustimmung auch der Arbeitgeber. ${counter}.`,
    sending: "Wird gesendet",
    send: "Anfrage senden",
  },
});
