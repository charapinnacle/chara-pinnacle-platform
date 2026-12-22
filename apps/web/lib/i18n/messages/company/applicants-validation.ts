import { defineMessages, plural } from "@/lib/i18n/messages";

// The errors of the stage change, the bulk selection and the internal note, and the names of the decline reasons the
// employer chooses from. The note sent for a reason stays the English text of lib/validation/applicant.ts.
export const applicantsValidationMessages = defineMessages({
  en: {
    chooseStage: "Choose a stage.",
    chooseReason: "Choose a reason.",
    enterReason: "Enter a reason.",
    reasonMin: (min: number) => `Reason must be at least ${min} characters`,
    noteMax: (max: number) => `Note must be at most ${max} characters`,
    selectionRange: (max: number) => `Select between 1 and ${max} applicants`,
    enterNote: "Enter a note.",
    declineReasons: {
      position_filled: "Position filled",
      qualifications_not_matching: "Qualifications do not match the requirements of this role",
      other: "Other",
    },
  },
  lt: {
    chooseStage: "Pasirinkite etapą.",
    chooseReason: "Pasirinkite priežastį.",
    enterReason: "Įveskite priežastį.",
    reasonMin: (min: number) =>
      `Priežastis turi būti ne trumpesnė nei ${min} ${plural("lt", min, { one: "simbolis", few: "simboliai", many: "simbolio", other: "simbolių" })}`,
    noteMax: (max: number) =>
      `Pastaba turi būti ne ilgesnė nei ${max} ${plural("lt", max, { one: "simbolis", few: "simboliai", many: "simbolio", other: "simbolių" })}`,
    selectionRange: (max: number) => `Pasirinkite nuo 1 iki ${max} kandidatų`,
    enterNote: "Įveskite pastabą.",
    declineReasons: {
      position_filled: "Pozicija jau užimta",
      qualifications_not_matching: "Kvalifikacija neatitinka šios pareigybės reikalavimų",
      other: "Kita",
    },
  },
  ar: {
    chooseStage: "اختر مرحلة.",
    chooseReason: "اختر سببًا.",
    enterReason: "أدخل سببًا.",
    reasonMin: (min: number) =>
      `يجب ألا يقل السبب عن ${plural("ar", min, { zero: `${min} حرف`, one: "حرف واحد", two: "حرفين", few: `${min} أحرف`, many: `${min} حرفًا`, other: `${min} حرف` })}`,
    noteMax: (max: number) =>
      `يجب ألا تزيد الملاحظة على ${plural("ar", max, { zero: `${max} حرف`, one: "حرف واحد", two: "حرفين", few: `${max} أحرف`, many: `${max} حرفًا`, other: `${max} حرف` })}`,
    selectionRange: (max: number) => `حدّد من 1 إلى ${max} متقدم`,
    enterNote: "أدخل ملاحظة.",
    declineReasons: {
      position_filled: "تم شغل الوظيفة",
      qualifications_not_matching: "المؤهلات لا تطابق متطلبات هذا الدور",
      other: "أخرى",
    },
  },
  pl: {
    chooseStage: "Wybierz etap.",
    chooseReason: "Wybierz powód.",
    enterReason: "Podaj powód.",
    reasonMin: (min: number) =>
      `Powód musi mieć co najmniej ${min} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
    noteMax: (max: number) =>
      `Notatka może mieć najwyżej ${max} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
    selectionRange: (max: number) => `Zaznacz od 1 do ${max} kandydatów`,
    enterNote: "Wpisz notatkę.",
    declineReasons: {
      position_filled: "Stanowisko zostało obsadzone",
      qualifications_not_matching: "Kwalifikacje nie odpowiadają wymaganiom tego stanowiska",
      other: "Inny",
    },
  },
  cs: {
    chooseStage: "Vyberte fázi.",
    chooseReason: "Vyberte důvod.",
    enterReason: "Zadejte důvod.",
    reasonMin: (min: number) =>
      `Důvod musí mít alespoň ${min} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
    noteMax: (max: number) =>
      `Poznámka může mít nejvýše ${max} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
    selectionRange: (max: number) => `Vyberte 1 až ${max} uchazečů`,
    enterNote: "Zadejte poznámku.",
    declineReasons: {
      position_filled: "Pozice je obsazena",
      qualifications_not_matching: "Kvalifikace neodpovídá požadavkům této pozice",
      other: "Jiný",
    },
  },
  de: {
    chooseStage: "Wählen Sie eine Phase.",
    chooseReason: "Wählen Sie einen Grund.",
    enterReason: "Geben Sie einen Grund ein.",
    reasonMin: (min: number) => `Der Grund muss mindestens ${min} Zeichen lang sein`,
    noteMax: (max: number) => `Die Notiz darf höchstens ${max} Zeichen lang sein`,
    selectionRange: (max: number) => `Wählen Sie zwischen 1 und ${max} Bewerbern aus`,
    enterNote: "Geben Sie eine Notiz ein.",
    declineReasons: {
      position_filled: "Stelle bereits besetzt",
      qualifications_not_matching: "Die Qualifikationen entsprechen nicht den Anforderungen dieser Stelle",
      other: "Sonstiges",
    },
  },
});
