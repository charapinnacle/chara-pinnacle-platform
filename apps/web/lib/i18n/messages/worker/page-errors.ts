import { defineMessages } from "@/lib/i18n/messages";

// The titles of the pages that replace a worker page whose data could not be read.
export const workerPageErrorMessages = defineMessages({
  en: {
    applications: "Your applications could not be loaded",
    following: "Your followed companies could not be loaded",
    apply: "The application form could not be loaded",
    saved: "Your saved vacancies could not be loaded",
  },
  lt: {
    applications: "Nepavyko įkelti jūsų paraiškų",
    following: "Nepavyko įkelti jūsų sekamų įmonių",
    apply: "Nepavyko įkelti paraiškos formos",
    saved: "Nepavyko įkelti jūsų išsaugotų darbo skelbimų",
  },
  ar: {
    applications: "تعذّر تحميل طلبات التوظيف الخاصة بك",
    following: "تعذّر تحميل الشركات التي تتابعها",
    apply: "تعذّر تحميل نموذج التقديم",
    saved: "تعذّر تحميل الوظائف المحفوظة",
  },
  pl: {
    applications: "Nie udało się wczytać twoich aplikacji",
    following: "Nie udało się wczytać obserwowanych firm",
    apply: "Nie udało się wczytać formularza aplikacji",
    saved: "Nie udało się wczytać zapisanych ofert pracy",
  },
  cs: {
    applications: "Vaše žádosti se nepodařilo načíst",
    following: "Sledované společnosti se nepodařilo načíst",
    apply: "Formulář žádosti se nepodařilo načíst",
    saved: "Uložené nabídky práce se nepodařilo načíst",
  },
  de: {
    applications: "Ihre Bewerbungen konnten nicht geladen werden",
    following: "Die Unternehmen, denen Sie folgen, konnten nicht geladen werden",
    apply: "Das Bewerbungsformular konnte nicht geladen werden",
    saved: "Ihre gespeicherten Stellen konnten nicht geladen werden",
  },
});
