import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The skills of the workers of a listing: the field errors of the form and the minimum experience in the one-line summary.
export const workforceSkillsMessages = defineMessages({
  en: {
    levelWithoutLanguage: "Choose the language of this level.",
    levelFromList: "Choose a level from A1 to C2.",
    experienceRange: "Enter a number of years from 0 to 50.",
    certificatesTooLong: (max: number) => `The certificates and tests must have ${formatCount(max, "en")} characters or fewer.`,
    controlCharacters: "Remove the control characters.",
    atLeastYears: (years: number) => `at least ${formatCount(years, "en")} ${plural("en", years, { one: "year", other: "years" })}`,
  },
  lt: {
    levelWithoutLanguage: "Pasirinkite šio lygio kalbą.",
    levelFromList: "Pasirinkite lygį nuo A1 iki C2.",
    experienceRange: "Įveskite metų skaičių nuo 0 iki 50.",
    certificatesTooLong: (max: number) => `Sertifikatų ir testų aprašas negali būti ilgesnis nei ${formatCount(max, "lt")} simb.`,
    controlCharacters: "Pašalinkite valdymo simbolius.",
    atLeastYears: (years: number) => `patirtis nuo ${formatCount(years, "lt")} m.`,
  },
  ar: {
    levelWithoutLanguage: "اختر لغة هذا المستوى.",
    levelFromList: "اختر مستوى من A1 إلى C2.",
    experienceRange: "أدخل عدد سنوات من 0 إلى 50.",
    certificatesTooLong: (max: number) => `يجب ألا تزيد الشهادات والاختبارات على ${formatCount(max, "ar")} حرف.`,
    controlCharacters: "أزل أحرف التحكم.",
    atLeastYears: (years: number) =>
      `خبرة لا تقل عن ${plural("ar", years, {
        zero: `${formatCount(years, "ar")} سنة`,
        one: "سنة واحدة",
        two: "سنتين",
        few: `${formatCount(years, "ar")} سنوات`,
        many: `${formatCount(years, "ar")} سنة`,
        other: `${formatCount(years, "ar")} سنة`,
      })}`,
  },
  pl: {
    levelWithoutLanguage: "Wybierz język dla tego poziomu.",
    levelFromList: "Wybierz poziom od A1 do C2.",
    experienceRange: "Podaj liczbę lat od 0 do 50.",
    certificatesTooLong: (max: number) => `Certyfikaty i testy mogą mieć najwyżej ${formatCount(max, "pl")} znaków.`,
    controlCharacters: "Usuń znaki sterujące.",
    atLeastYears: (years: number) =>
      `co najmniej ${formatCount(years, "pl")} ${plural("pl", years, { one: "rok", few: "lata", many: "lat", other: "roku" })} doświadczenia`,
  },
  cs: {
    levelWithoutLanguage: "Vyberte jazyk k této úrovni.",
    levelFromList: "Vyberte úroveň od A1 do C2.",
    experienceRange: "Zadejte počet let od 0 do 50.",
    certificatesTooLong: (max: number) => `Certifikáty a testy mohou mít nejvýše ${formatCount(max, "cs")} znaků.`,
    controlCharacters: "Odstraňte řídicí znaky.",
    atLeastYears: (years: number) =>
      `alespoň ${formatCount(years, "cs")} ${plural("cs", years, { one: "rok", few: "roky", many: "roku", other: "let" })} praxe`,
  },
  de: {
    levelWithoutLanguage: "Wählen Sie die Sprache zu diesem Niveau.",
    levelFromList: "Wählen Sie ein Niveau von A1 bis C2.",
    experienceRange: "Geben Sie eine Zahl von 0 bis 50 Jahren ein.",
    certificatesTooLong: (max: number) => `Die Zertifikate und Tests dürfen höchstens ${formatCount(max, "de")} Zeichen haben.`,
    controlCharacters: "Entfernen Sie die Steuerzeichen.",
    atLeastYears: (years: number) =>
      `mindestens ${formatCount(years, "de")} ${plural("de", years, { one: "Jahr", other: "Jahre" })} Erfahrung`,
  },
});
