import { defineMessages } from "@/lib/i18n/messages";

// The controls of the partner steps, which Client Components show: Back, what our team checks, and the submission for
// review on Ready.
export const stepControlMessages = defineMessages({
  en: {
    back: "Back",
    reviewChecksHeading: "What our team checks",
    submit: {
      failureTitle: "Could not submit your company for review",
      submitting: "Submitting...",
      submitAgain: "Submit again for review",
      submit: "Submit for review",
    },
  },
  lt: {
    back: "Atgal",
    reviewChecksHeading: "Ką tikrina mūsų komanda",
    submit: {
      failureTitle: "Nepavyko pateikti jūsų įmonės peržiūrai",
      submitting: "Pateikiama...",
      submitAgain: "Pateikti peržiūrai dar kartą",
      submit: "Pateikti peržiūrai",
    },
  },
  ar: {
    back: "رجوع",
    reviewChecksHeading: "ما يتحقق منه فريقنا",
    submit: {
      failureTitle: "تعذّر إرسال شركتك للمراجعة",
      submitting: "جارٍ الإرسال...",
      submitAgain: "أرسل للمراجعة مرة أخرى",
      submit: "أرسل للمراجعة",
    },
  },
  pl: {
    back: "Wstecz",
    reviewChecksHeading: "Co sprawdza nasz zespół",
    submit: {
      failureTitle: "Nie udało się wysłać firmy do sprawdzenia",
      submitting: "Wysyłanie...",
      submitAgain: "Wyślij ponownie do sprawdzenia",
      submit: "Wyślij do sprawdzenia",
    },
  },
  cs: {
    back: "Zpět",
    reviewChecksHeading: "Co kontroluje náš tým",
    submit: {
      failureTitle: "Společnost se nepodařilo odeslat ke kontrole",
      submitting: "Odesílání...",
      submitAgain: "Znovu odeslat ke kontrole",
      submit: "Odeslat ke kontrole",
    },
  },
  de: {
    back: "Zurück",
    reviewChecksHeading: "Was unser Team prüft",
    submit: {
      failureTitle: "Ihr Unternehmen konnte nicht zur Prüfung eingereicht werden",
      submitting: "Wird eingereicht...",
      submitAgain: "Erneut zur Prüfung einreichen",
      submit: "Zur Prüfung einreichen",
    },
  },
});
