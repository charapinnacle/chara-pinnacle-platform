import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-validation";

// A count of characters as it follows a number in each language ("80 simbolių", "80 znaków").
const ltChars = (count: number) => plural("lt", count, { one: "simbolis", few: "simboliai", other: "simbolių" });

export default {
  firstName: {
    required: "Įveskite vardą.",
    tooLong: (max: number) => `Vardas negali būti ilgesnis nei ${max} ${ltChars(max)}.`,
    pattern: "Varde gali būti tik raidės, tarpai, brūkšneliai, apostrofai ir taškai.",
  },
  lastName: {
    required: "Įveskite pavardę.",
    tooLong: (max: number) => `Pavardė negali būti ilgesnė nei ${max} ${ltChars(max)}.`,
    pattern: "Pavardėje gali būti tik raidės, tarpai, brūkšneliai, apostrofai ir taškai.",
  },
  headlineTooLong: (max: number) => `Antraštė negali būti ilgesnė nei ${max} ${ltChars(max)}.`,
  headlineOneLine: "Antraštė turi būti viena paprasto teksto eilutė.",
  yearsExperience: (max: number) => `Įveskite sveikąjį skaičių nuo 0 iki ${max}.`,
  chooseCountry: "Pasirinkite šalį.",
  cityTooLong: (max: number) => `Miesto pavadinimas negali būti ilgesnis nei ${max} ${ltChars(max)}.`,
  cityControl: "Miesto pavadinime negali būti valdymo simbolių.",
  chooseOccupation: "Pasirinkite profesiją iš sąrašo.",
  enterSkill: "Įveskite įgūdį.",
  skillTooLong: (max: number) => `Įgūdis negali būti ilgesnis nei ${max} ${ltChars(max)}.`,
  skillControl: "Įgūdyje negali būti valdymo simbolių.",
  skillLimit: (max: number) => `Galite pridėti ne daugiau kaip ${max} ${plural("lt", max, { one: "įgūdį", few: "įgūdžius", other: "įgūdžių" })}`,
  skillDuplicate: "Šį įgūdį jau pridėjote.",
  chooseLanguage: "Pasirinkite kalbą.",
  chooseLevel: "Pasirinkite lygį.",
  invalidDate: "Pasirinkite tinkamą datą.",
  chooseAvailability: "Pasirinkite, kada galite pradėti darbą.",
  availableFromWindow: (months: number) =>
    `Pasirinkite datą nuo šiandien iki ${months} ${plural("lt", months, { one: "mėnesio", other: "mėnesių" })} į priekį.`,
  expiryWindow: (years: number) => `Pasirinkite šiandienos arba vėlesnę datą, ne vėliau kaip po ${years} m.`,
  cefr: {
    A1: "A1 (pradedantysis)",
    A2: "A2 (pradinis)",
    B1: "B1 (vidutinis)",
    B2: "B2 (aukštesnysis vidutinis)",
    C1: "C1 (pažengęs)",
    C2: "C2 (profesionalus)",
  },
  availability: { now: "Galiu pradėti iš karto", from_date: "Nuo tam tikros datos", unavailable: "Šiuo metu negaliu pradėti" },
  month: "Įveskite mėnesį formatu YYYY-MM, pavyzdžiui, 2019-03.",
  sensitiveDetails: "Neįveskite asmens dokumentų numerių, gimimo datos, pilietybės, religijos, sveikatos ar kitų jautrių duomenų.",
  fields: {
    course: "Kursas",
    provider: "Mokymų teikėjas",
    institution: "Mokykla, kolegija ar universitetas",
    qualification: "Kvalifikacija",
    fieldOfStudy: "Studijų sritis",
    role: "Pareigos",
    employerName: "Darbdavio pavadinimas",
  },
  enter: {
    course: "Įveskite kursą.",
    institution: "Įveskite mokyklą, kolegiją ar universitetą.",
    qualification: "Įveskite kvalifikaciją.",
    role: "Įveskite pareigas.",
  },
  tooShort: (label: string, min: number) => `Laukas „${label}“ turi būti ne trumpesnis nei ${min} ${ltChars(min)}.`,
  tooLong: (label: string, max: number) => `Laukas „${label}“ negali būti ilgesnis nei ${max} ${ltChars(max)}.`,
  oneLine: (label: string) => `Laukas „${label}“ turi būti viena paprasto teksto eilutė.`,
  trainingYear: (first: number, last: number) => `Įveskite metus nuo ${first} iki ${last}.`,
  educationYear: (first: number, last: number) => `Įveskite metus nuo ${first} iki ${last} arba palikite lauką tuščią.`,
  endYearBeforeStart: "Pabaigos metai negali būti ankstesni nei pradžios metai.",
  startMonthFuture: "Pradžios mėnuo negali būti ateityje.",
  endMonthBeforeStart: "Pabaigos mėnuo negali būti ankstesnis nei pradžios mėnuo.",
  chooseIndustry: "Pasirinkite sektorių iš sąrašo.",
  chooseEmploymentType: "Pasirinkite užimtumo rūšį.",
} satisfies Translation<typeof en>;
