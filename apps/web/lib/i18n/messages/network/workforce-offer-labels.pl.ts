import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-offer-labels";

type Forms = { zero?: string; one: string; two?: string; few?: string; many?: string; other: string };

// A noun with every plural form any language asks for, so that each language has the keys of English: a form a language
// does not name reads as its other.
const noun = ({ zero, one, two, few, many, other }: Forms) => ({
  zero: zero ?? other,
  one,
  two: two ?? other,
  few: few ?? other,
  many: many ?? other,
  other,
});

export default {
  recruitmentTypes: { local: "Lokalny", international: "Międzynarodowy", both: "Lokalny i międzynarodowy" },
  staffingTypes: { temporary: "Praca tymczasowa", contract: "Kontrakt", project: "Projekt", permanent: "Stałe zatrudnienie" },
  sizeBands: {
    "1_49": "Od 1 do 49 osób",
    "50_249": "Od 50 do 249 osób",
    "250_999": "Od 250 do 999 osób",
    "1000_plus": `${formatCount(1000, "pl")} osób lub więcej`,
  },
  occupationNoun: noun({ one: "zawód", few: "zawody", many: "zawodów", other: "zawodu" }),
  industryNoun: noun({ one: "branża", few: "branże", many: "branż", other: "branży" }),
  languageNoun: noun({ one: "język", few: "języki", many: "języków", other: "języka" }),
  countryNoun: noun({ one: "kraj", few: "kraje", many: "krajów", other: "kraju" }),
} satisfies Translation<typeof en>;
