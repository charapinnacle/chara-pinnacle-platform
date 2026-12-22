import { defineMessages } from "@/lib/i18n/messages";

// Withdrawing an invitation before a response (FR-O1 step Withdraw, AC10), after a confirmation.
export const withdrawInvitationMessages = defineMessages({
  en: {
    notWithdrawn: "The invitation was not withdrawn",
    withdraw: "Withdraw",
    withdrawOf: (name: string) => `Withdraw the invitation of ${name}`,
    title: (name: string) => `Withdraw the invitation of ${name}?`,
    body: (name: string) =>
      `${name} is told that the invitation was withdrawn and can no longer answer it. This cannot be undone, and the partner cannot be invited to this requirement again. A withdrawn invitation no longer counts against your plan.`,
    cancel: "Cancel",
    withdrawn: (name: string) => `The invitation of ${name} is withdrawn`,
    withdrawInvitation: "Withdraw invitation",
  },
  lt: {
    notWithdrawn: "Kvietimas nebuvo atsiimtas",
    withdraw: "Atsiimti",
    withdrawOf: (name: string) => `Atsiimti kvietimą partneriui ${name}`,
    title: (name: string) => `Atsiimti kvietimą partneriui ${name}?`,
    body: (name: string) =>
      `${name} bus informuotas, kad kvietimas atsiimtas, ir nebegalės į jį atsakyti. To negalima anuliuoti, o šio partnerio nebebus galima vėl pakviesti į šį poreikį. Atsiimtas kvietimas nebeskaičiuojamas pagal jūsų planą.`,
    cancel: "Atšaukti",
    withdrawn: (name: string) => `Kvietimas partneriui ${name} atsiimtas`,
    withdrawInvitation: "Atsiimti kvietimą",
  },
  ar: {
    notWithdrawn: "لم تُسحب الدعوة",
    withdraw: "سحب",
    withdrawOf: (name: string) => `سحب دعوة ${name}`,
    title: (name: string) => `سحب دعوة ${name}؟`,
    body: (name: string) =>
      `سيُبلَّغ ${name} بأن الدعوة سُحبت ولن يتمكن من الرد عليها. لا يمكن التراجع عن ذلك، ولا يمكن دعوة الشريك إلى طلب الاحتياج هذا مرة أخرى. لا تُحتسب الدعوة المسحوبة ضمن حدود باقتك.`,
    cancel: "إلغاء",
    withdrawn: (name: string) => `سُحبت دعوة ${name}`,
    withdrawInvitation: "سحب الدعوة",
  },
  pl: {
    notWithdrawn: "Zaproszenie nie zostało wycofane",
    withdraw: "Wycofaj",
    withdrawOf: (name: string) => `Wycofaj zaproszenie dla partnera ${name}`,
    title: (name: string) => `Wycofać zaproszenie dla partnera ${name}?`,
    body: (name: string) =>
      `${name} otrzyma informację, że zaproszenie zostało wycofane, i nie będzie mógł już na nie odpowiedzieć. Tego nie można cofnąć, a tego partnera nie będzie można ponownie zaprosić do tego zapotrzebowania. Wycofane zaproszenie nie wlicza się już do limitu twojego planu.`,
    cancel: "Anuluj",
    withdrawn: (name: string) => `Zaproszenie dla partnera ${name} zostało wycofane`,
    withdrawInvitation: "Wycofaj zaproszenie",
  },
  cs: {
    notWithdrawn: "Pozvánka nebyla stažena",
    withdraw: "Stáhnout",
    withdrawOf: (name: string) => `Stáhnout pozvánku pro partnera ${name}`,
    title: (name: string) => `Stáhnout pozvánku pro partnera ${name}?`,
    body: (name: string) =>
      `${name} se dozví, že pozvánka byla stažena, a už na ni nebude moci odpovědět. Tento krok nelze vrátit a tohoto partnera už nebude možné k tomuto požadavku znovu pozvat. Stažená pozvánka se už nezapočítává do vašeho tarifu.`,
    cancel: "Zrušit",
    withdrawn: (name: string) => `Pozvánka pro partnera ${name} byla stažena`,
    withdrawInvitation: "Stáhnout pozvánku",
  },
  de: {
    notWithdrawn: "Die Einladung wurde nicht zurückgezogen",
    withdraw: "Zurückziehen",
    withdrawOf: (name: string) => `Einladung von ${name} zurückziehen`,
    title: (name: string) => `Einladung von ${name} zurückziehen?`,
    body: (name: string) =>
      `${name} erfährt, dass die Einladung zurückgezogen wurde, und kann sie nicht mehr beantworten. Das kann nicht rückgängig gemacht werden, und der Partner kann nicht erneut zu diesem Bedarf eingeladen werden. Eine zurückgezogene Einladung zählt nicht mehr für Ihren Tarif.`,
    cancel: "Abbrechen",
    withdrawn: (name: string) => `Die Einladung von ${name} ist zurückgezogen`,
    withdrawInvitation: "Einladung zurückziehen",
  },
});
