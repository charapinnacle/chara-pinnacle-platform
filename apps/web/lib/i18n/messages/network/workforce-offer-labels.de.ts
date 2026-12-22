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
  recruitmentTypes: { local: "Lokal", international: "International", both: "Lokal und international" },
  staffingTypes: { temporary: "Befristet", contract: "Auf Vertragsbasis", project: "Projektbezogen", permanent: "Unbefristet" },
  sizeBands: {
    "1_49": "1 bis 49 Personen",
    "50_249": "50 bis 249 Personen",
    "250_999": "250 bis 999 Personen",
    "1000_plus": `${formatCount(1000, "de")} Personen oder mehr`,
  },
  occupationNoun: noun({ one: "Beruf", other: "Berufe" }),
  industryNoun: noun({ one: "Branche", other: "Branchen" }),
  languageNoun: noun({ one: "Sprache", other: "Sprachen" }),
  countryNoun: noun({ one: "Land", other: "Länder" }),
} satisfies Translation<typeof en>;
