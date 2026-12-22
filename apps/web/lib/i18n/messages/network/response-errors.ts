import { defineMessages } from "@/lib/i18n/messages";

// The titles of the pages of responses when they fail to load; the error pages ship them to the browser.
export const responseErrorMessages = defineMessages({
  en: {
    myResponses: "Your responses could not be loaded",
    response: "The response could not be loaded",
    responses: "The responses could not be loaded",
    compared: "The responses could not be compared",
  },
  lt: {
    myResponses: "Jūsų atsakymų nepavyko įkelti",
    response: "Atsakymo nepavyko įkelti",
    responses: "Atsakymų nepavyko įkelti",
    compared: "Atsakymų nepavyko palyginti",
  },
  ar: {
    myResponses: "تعذّر تحميل عروضك",
    response: "تعذّر تحميل العرض",
    responses: "تعذّر تحميل العروض",
    compared: "تعذّرت مقارنة العروض",
  },
  pl: {
    myResponses: "Nie udało się wczytać twoich odpowiedzi",
    response: "Nie udało się wczytać odpowiedzi",
    responses: "Nie udało się wczytać odpowiedzi",
    compared: "Nie udało się porównać odpowiedzi",
  },
  cs: {
    myResponses: "Vaše nabídky se nepodařilo načíst",
    response: "Nabídku se nepodařilo načíst",
    responses: "Nabídky se nepodařilo načíst",
    compared: "Nabídky se nepodařilo porovnat",
  },
  de: {
    myResponses: "Ihre Angebote konnten nicht geladen werden",
    response: "Das Angebot konnte nicht geladen werden",
    responses: "Die Angebote konnten nicht geladen werden",
    compared: "Die Angebote konnten nicht verglichen werden",
  },
});
