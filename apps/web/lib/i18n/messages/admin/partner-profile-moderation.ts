import { defineMessages } from "@/lib/i18n/messages";

// The form that hides a partner profile, or shows it again, on staff's own finding (FR-S1).
export const partnerProfileModerationMessages = defineMessages({
  en: {
    statementOfReasons: "Statement of reasons",
    hideHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used. The owner and administrators are sent it with the appeal route.`,
    showHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used. The owner and administrators are sent it.`,
    hide: "Hide partner profile",
    show: "Show partner profile again",
    hidden: "The partner profile is hidden",
    shown: "The partner profile is shown again",
    failure: "The decision was not saved",
  },
  lt: {
    statementOfReasons: "Motyvai",
    hideHint: (counter: string) =>
      `Privaloma, nuo 10 iki 2000 simbolių. ${counter}. Šis tekstas išsiunčiamas savininkui ir administratoriams kartu su informacija, kaip pateikti apskundimą.`,
    showHint: (counter: string) => `Privaloma, nuo 10 iki 2000 simbolių. ${counter}. Šis tekstas išsiunčiamas savininkui ir administratoriams.`,
    hide: "Paslėpti partnerio profilį",
    show: "Vėl rodyti partnerio profilį",
    hidden: "Partnerio profilis paslėptas",
    shown: "Partnerio profilis vėl rodomas",
    failure: "Sprendimas neišsaugotas",
  },
  ar: {
    statementOfReasons: "بيان الأسباب",
    hideHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}. يُرسل إلى المالك والمسؤولين مع طريقة تقديم التظلم.`,
    showHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}. يُرسل إلى المالك والمسؤولين.`,
    hide: "إخفاء ملف الشريك",
    show: "إظهار ملف الشريك مجددًا",
    hidden: "تم إخفاء ملف الشريك",
    shown: "يظهر ملف الشريك مجددًا",
    failure: "لم يُحفظ القرار",
  },
  pl: {
    statementOfReasons: "Uzasadnienie",
    hideHint: (counter: string) =>
      `Wymagane, od 10 do 2000 znaków. ${counter}. Właściciel i administratorzy otrzymają je wraz z informacją o możliwości odwołania.`,
    showHint: (counter: string) => `Wymagane, od 10 do 2000 znaków. ${counter}. Otrzymają je właściciel i administratorzy.`,
    hide: "Ukryj profil partnera",
    show: "Pokaż ponownie profil partnera",
    hidden: "Profil partnera jest ukryty",
    shown: "Profil partnera jest znowu widoczny",
    failure: "Nie zapisano decyzji",
  },
  cs: {
    statementOfReasons: "Odůvodnění",
    hideHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}. Vlastník a správci ho obdrží spolu s informací o možnosti odvolání.`,
    showHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}. Vlastník a správci ho obdrží.`,
    hide: "Skrýt profil partnera",
    show: "Znovu zobrazit profil partnera",
    hidden: "Profil partnera je skrytý",
    shown: "Profil partnera se znovu zobrazuje",
    failure: "Rozhodnutí se neuložilo",
  },
  de: {
    statementOfReasons: "Begründung",
    hideHint: (counter: string) =>
      `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet. Der Inhaber und die Administratoren erhalten sie mit dem Hinweis auf den Widerspruch.`,
    showHint: (counter: string) => `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet. Der Inhaber und die Administratoren erhalten sie.`,
    hide: "Partnerprofil ausblenden",
    show: "Partnerprofil wieder anzeigen",
    hidden: "Das Partnerprofil ist ausgeblendet",
    shown: "Das Partnerprofil wird wieder angezeigt",
    failure: "Die Entscheidung wurde nicht gespeichert",
  },
});
