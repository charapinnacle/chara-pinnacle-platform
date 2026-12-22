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
  recruitmentTypes: { local: "Místní", international: "Mezinárodní", both: "Místní i mezinárodní" },
  staffingTypes: {
    temporary: "Dočasná práce",
    contract: "Smluvní práce",
    project: "Projektová práce",
    permanent: "Trvalé zaměstnání",
  },
  sizeBands: {
    "1_49": "1 až 49 osob",
    "50_249": "50 až 249 osob",
    "250_999": "250 až 999 osob",
    "1000_plus": `${formatCount(1000, "cs")} a více osob`,
  },
  occupationNoun: noun({ one: "povolání", other: "povolání" }),
  industryNoun: noun({ one: "odvětví", other: "odvětví" }),
  languageNoun: noun({ one: "jazyk", few: "jazyky", many: "jazyka", other: "jazyků" }),
  countryNoun: noun({ one: "země", few: "země", many: "země", other: "zemí" }),
} satisfies Translation<typeof en>;
