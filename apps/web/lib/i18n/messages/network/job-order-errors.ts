import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of the job order routes, which are client components and import only these.
export const jobOrderErrorMessages = defineMessages({
  en: {
    jobOrders: "The job orders could not be loaded",
    jobOrder: "The job order could not be loaded",
    responseForm: "The response form could not be loaded",
    page: "The page could not be loaded",
  },
  lt: {
    jobOrders: "Nepavyko įkelti darbo užsakymų",
    jobOrder: "Nepavyko įkelti darbo užsakymo",
    responseForm: "Nepavyko įkelti atsakymo formos",
    page: "Nepavyko įkelti puslapio",
  },
  ar: {
    jobOrders: "تعذّر تحميل طلبات العمالة",
    jobOrder: "تعذّر تحميل طلب العمالة",
    responseForm: "تعذّر تحميل نموذج العرض",
    page: "تعذّر تحميل الصفحة",
  },
  pl: {
    jobOrders: "Nie udało się wczytać zleceń rekrutacyjnych",
    jobOrder: "Nie udało się wczytać zlecenia rekrutacyjnego",
    responseForm: "Nie udało się wczytać formularza odpowiedzi",
    page: "Nie udało się wczytać strony",
  },
  cs: {
    jobOrders: "Náborové zakázky se nepodařilo načíst",
    jobOrder: "Náborovou zakázku se nepodařilo načíst",
    responseForm: "Formulář nabídky se nepodařilo načíst",
    page: "Stránku se nepodařilo načíst",
  },
  de: {
    jobOrders: "Die Personalaufträge konnten nicht geladen werden",
    jobOrder: "Der Personalauftrag konnte nicht geladen werden",
    responseForm: "Das Angebotsformular konnte nicht geladen werden",
    page: "Die Seite konnte nicht geladen werden",
  },
});
