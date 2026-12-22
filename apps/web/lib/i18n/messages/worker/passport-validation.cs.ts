import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-validation";

const csChars = (count: number) => plural("cs", count, { one: "znak", few: "znaky", many: "znaku", other: "znaků" });

export default {
  firstName: {
    required: "Zadejte své jméno.",
    tooLong: (max: number) => `Jméno může mít nejvýše ${max} ${csChars(max)}.`,
    pattern: "Jméno může obsahovat pouze písmena, mezery, spojovníky, apostrofy a tečky.",
  },
  lastName: {
    required: "Zadejte své příjmení.",
    tooLong: (max: number) => `Příjmení může mít nejvýše ${max} ${csChars(max)}.`,
    pattern: "Příjmení může obsahovat pouze písmena, mezery, spojovníky, apostrofy a tečky.",
  },
  headlineTooLong: (max: number) => `Titulek může mít nejvýše ${max} ${csChars(max)}.`,
  headlineOneLine: "Titulek musí být jeden řádek prostého textu.",
  yearsExperience: (max: number) => `Zadejte celé číslo od 0 do ${max}.`,
  chooseCountry: "Vyberte zemi.",
  cityTooLong: (max: number) => `Název města může mít nejvýše ${max} ${csChars(max)}.`,
  cityControl: "Název města nesmí obsahovat řídicí znaky.",
  chooseOccupation: "Vyberte povolání ze seznamu.",
  enterSkill: "Zadejte dovednost.",
  skillTooLong: (max: number) => `Dovednost může mít nejvýše ${max} ${csChars(max)}.`,
  skillControl: "Dovednost nesmí obsahovat řídicí znaky.",
  skillLimit: (max: number) =>
    `Můžete přidat nejvýše ${max} ${plural("cs", max, { one: "dovednost", few: "dovednosti", many: "dovednosti", other: "dovedností" })}`,
  skillDuplicate: "Tuto dovednost jste už přidali.",
  chooseLanguage: "Vyberte jazyk.",
  chooseLevel: "Vyberte úroveň.",
  invalidDate: "Vyberte platné datum.",
  chooseAvailability: "Vyberte svou dostupnost.",
  availableFromWindow: (months: number) =>
    `Vyberte datum od dneška do ${months} ${plural("cs", months, { one: "měsíce", other: "měsíců" })} dopředu.`,
  expiryWindow: (years: number) =>
    `Vyberte dnešní nebo pozdější datum, nejvýše ${years} ${plural("cs", years, { one: "rok", few: "roky", many: "roku", other: "let" })} dopředu.`,
  cefr: {
    A1: "A1 (začátečník)",
    A2: "A2 (základní)",
    B1: "B1 (středně pokročilý)",
    B2: "B2 (vyšší středně pokročilý)",
    C1: "C1 (pokročilý)",
    C2: "C2 (velmi pokročilý)",
  },
  availability: { now: "Ihned", from_date: "Od určitého data", unavailable: "Nejsem k dispozici" },
  month: "Zadejte měsíc ve formátu YYYY-MM, například 2019-03.",
  sensitiveDetails: "Nezadávejte čísla dokladů, datum narození, státní příslušnost, náboženství, zdravotní ani jiné citlivé údaje.",
  fields: {
    course: "Kurz",
    provider: "Poskytovatel",
    institution: "Škola, vyšší odborná škola nebo univerzita",
    qualification: "Kvalifikace",
    fieldOfStudy: "Obor studia",
    role: "Pozice",
    employerName: "Název zaměstnavatele",
  },
  enter: {
    course: "Zadejte kurz.",
    institution: "Zadejte školu, vyšší odbornou školu nebo univerzitu.",
    qualification: "Zadejte kvalifikaci.",
    role: "Zadejte pozici.",
  },
  tooShort: (label: string, min: number) => `Pole „${label}“ musí mít alespoň ${min} ${csChars(min)}.`,
  tooLong: (label: string, max: number) => `Pole „${label}“ může mít nejvýše ${max} ${csChars(max)}.`,
  oneLine: (label: string) => `Pole „${label}“ musí být jeden řádek prostého textu.`,
  trainingYear: (first: number, last: number) => `Zadejte rok od ${first} do ${last}.`,
  educationYear: (first: number, last: number) => `Zadejte rok od ${first} do ${last}, nebo pole nechte prázdné.`,
  endYearBeforeStart: "Rok ukončení nemůže být dříve než rok zahájení.",
  startMonthFuture: "Měsíc zahájení nemůže být v budoucnosti.",
  endMonthBeforeStart: "Měsíc ukončení nemůže být dříve než měsíc zahájení.",
  chooseIndustry: "Vyberte odvětví ze seznamu.",
  chooseEmploymentType: "Vyberte typ úvazku.",
} satisfies Translation<typeof en>;
