import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-hiring-rules";

export default {
  errors: {
    chooseCountry: "Pasirinkite šalį",
    enterNotice: "Įveskite pranešimą.",
    noticeTooShort: (min: number) => `Pranešimą turi sudaryti bent ${min} simb.`,
    noticeTooLong: (max: number) => `Pranešimas gali būti ne ilgesnis nei ${formatCount(max, "lt")} simb.`,
    noticeOneParagraph: "Pranešimą parašykite viena pastraipa be eilučių lūžių.",
    enterReference: "Įveskite teisinės išvados nuorodą.",
    referenceTooLong: (max: number) => `Nuoroda gali būti ne ilgesnė nei ${max} simb.`,
    referenceOneLine: "Nuorodą įveskite vienoje eilutėje.",
    chooseRule: "Pasirinkite taisyklę.",
    otherDestination: "Pasirinkite kitą nei kilmės šalį paskirties šalį arba visas paskirties šalis.",
    reasonRange: "Nurodykite priežastį nuo 10 iki 500 simbolių.",
    noticeRange: (min: number, max: number) => `Parašykite pranešimą nuo ${min} iki ${formatCount(max, "lt")} simbolių`,
    referenceRange: (max: number) => `Įveskite nuorodą nuo 1 iki ${max} simbolių`,
    alreadyDeleted: "Ši taisyklė jau ištrinta.",
  },
  unchanged: "Niekas nepasikeitė. Norėdami užfiksuoti peržiūrą, atnaujinkite teisinės išvados nuorodą.",
} satisfies Translation<typeof en>;
