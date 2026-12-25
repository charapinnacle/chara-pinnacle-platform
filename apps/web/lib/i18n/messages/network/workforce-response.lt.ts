import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-response";

export default {
  capacityRequired: "Įveskite darbuotojų, kuriuos galite tiekti, skaičių.",
  availableFromRequired: "Įveskite datą, nuo kurios galite tiekti darbuotojus.",
  availableFromPast: "Data negali būti praeityje.",
  validDate: "Pasirinkite tinkamą datą.",
  feeModelRequired: "Pasirinkite mokesčio modelį.",
  currencyRequired: "Pasirinkite valiutą iš sąrašo.",
  feeModelForKind: "Pasirinkite vieną iš čia siūlomų mokesčio modelių.",
  amountRequired: "Įveskite sumą.",
  amountFormat: "Įveskite didesnę nei 0 sumą su ne daugiau kaip 2 skaitmenimis po taško, pavyzdžiui, 1500 arba 1500.50.",
  amountTooHigh: "Suma negali viršyti 9 999 999,99.",
  percentRange: "Įveskite procentą, didesnį nei 0 ir ne didesnį nei 100, pavyzdžiui, 12.5.",
  levelNeedsLanguage: "Pasirinkite šio lygio kalbą.",
  levelRange: "Pasirinkite lygį nuo A1 iki C2.",
  yearsRange: "Įveskite metų skaičių nuo 0 iki 50.",
  daysRange: "Įveskite dienų skaičių nuo 0 iki 365.",
  leadWeeksRange: "Įveskite savaičių skaičių nuo 1 iki 104.",
  assignmentWeeksRange: "Įveskite savaičių skaičių nuo 1 iki 260.",
  termRequired: {
    guaranteeDays: "Įveskite garantinį laikotarpį dienomis, 0 – jei jo nėra.",
    assignmentWeeks: "Įveskite, kiek savaičių truks darbas.",
  },
  tooLong: {
    timeline: (max: number) => `Laiko planas gali būti ne ilgesnis nei ${formatCount(max, "lt")} simb.`,
    certificates: (max: number) => `Sertifikatai ir testai gali būti ne ilgesni nei ${formatCount(max, "lt")} simb.`,
    notes: (max: number) => `Pastabos gali būti ne ilgesnės nei ${formatCount(max, "lt")} simb.`,
    reason: (max: number) => `Priežastis gali būti ne ilgesnė nei ${formatCount(max, "lt")} simb.`,
    note: (max: number) => `Pastaba gali būti ne ilgesnė nei ${formatCount(max, "lt")} simb.`,
  },
  documentTooLarge: "Pasirinkite ne didesnį nei 15 MB PDF failą.",
  documentNotPdf: "Pasirinkite PDF failą.",
  documentName: "Pervadinkite failą: nuo 5 iki 120 simbolių, pabaigoje .pdf, be pasvirųjų brūkšnių.",
} satisfies Translation<typeof en>;
