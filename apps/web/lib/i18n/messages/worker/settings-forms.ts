import { defineMessages } from "@/lib/i18n/messages";

// The two forms of the settings: a company user's display name and the email choice per notification kind.
export const settingsFormMessages = defineMessages({
  en: {
    displayName: {
      notSaved: "Your name was not saved",
      saved: "Name saved",
      label: "Your name",
      saving: "Saving...",
      save: "Save",
      tooLong: "Use 100 characters or fewer.",
    },
    emailKinds: {
      notSaved: "The email choices were not saved",
      saved: "Email choices saved",
      legend: "Email me about",
      save: "Save email choices",
    },
  },
  lt: {
    displayName: {
      notSaved: "Jūsų vardas neišsaugotas",
      saved: "Vardas išsaugotas",
      label: "Jūsų vardas",
      saving: "Išsaugoma...",
      save: "Išsaugoti",
      tooLong: "Naudokite ne daugiau kaip 100 simbolių.",
    },
    emailKinds: {
      notSaved: "El. laiškų pasirinkimai neišsaugoti",
      saved: "El. laiškų pasirinkimai išsaugoti",
      legend: "Kokius el. laiškus gauti",
      save: "Išsaugoti el. laiškų pasirinkimus",
    },
  },
  ar: {
    displayName: {
      notSaved: "لم يتم حفظ اسمك",
      saved: "تم حفظ الاسم",
      label: "اسمك",
      saving: "جارٍ الحفظ...",
      save: "حفظ",
      tooLong: "استخدم 100 حرف أو أقل.",
    },
    emailKinds: {
      notSaved: "لم يتم حفظ خيارات البريد الإلكتروني",
      saved: "تم حفظ خيارات البريد الإلكتروني",
      legend: "أرسل إليّ رسائل بريد إلكتروني بشأن",
      save: "حفظ خيارات البريد الإلكتروني",
    },
  },
  pl: {
    displayName: {
      notSaved: "Nie zapisano imienia i nazwiska",
      saved: "Zapisano imię i nazwisko",
      label: "Twoje imię i nazwisko",
      saving: "Zapisywanie...",
      save: "Zapisz",
      tooLong: "Użyj maksymalnie 100 znaków.",
    },
    emailKinds: {
      notSaved: "Nie zapisano ustawień e-maili",
      saved: "Zapisano ustawienia e-maili",
      legend: "E-maile, które chcesz otrzymywać",
      save: "Zapisz ustawienia e-maili",
    },
  },
  cs: {
    displayName: {
      notSaved: "Vaše jméno nebylo uloženo",
      saved: "Jméno uloženo",
      label: "Vaše jméno",
      saving: "Ukládání...",
      save: "Uložit",
      tooLong: "Použijte nejvýše 100 znaků.",
    },
    emailKinds: {
      notSaved: "Volby e-mailů nebyly uloženy",
      saved: "Volby e-mailů uloženy",
      legend: "E-maily, které chcete dostávat",
      save: "Uložit volby e-mailů",
    },
  },
  de: {
    displayName: {
      notSaved: "Ihr Name wurde nicht gespeichert",
      saved: "Name gespeichert",
      label: "Ihr Name",
      saving: "Wird gespeichert...",
      save: "Speichern",
      tooLong: "Verwenden Sie höchstens 100 Zeichen.",
    },
    emailKinds: {
      notSaved: "Die E-Mail-Auswahl wurde nicht gespeichert",
      saved: "E-Mail-Auswahl gespeichert",
      legend: "E-Mail-Benachrichtigungen zu",
      save: "E-Mail-Auswahl speichern",
    },
  },
});
