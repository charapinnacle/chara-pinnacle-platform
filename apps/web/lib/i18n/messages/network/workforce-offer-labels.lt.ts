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
  recruitmentTypes: { local: "Vietinis", international: "Tarptautinis", both: "Vietinis ir tarptautinis" },
  staffingTypes: {
    temporary: "Laikinas darbas",
    contract: "Darbas pagal sutartį",
    project: "Projektinis darbas",
    permanent: "Nuolatinis darbas",
  },
  sizeBands: {
    "1_49": "Nuo 1 iki 49 žmonių",
    "50_249": "Nuo 50 iki 249 žmonių",
    "250_999": "Nuo 250 iki 999 žmonių",
    "1000_plus": `${formatCount(1000, "lt")} ir daugiau žmonių`,
  },
  occupationNoun: noun({ one: "profesija", few: "profesijos", many: "profesijos", other: "profesijų" }),
  industryNoun: noun({ one: "sektorius", few: "sektoriai", many: "sektoriaus", other: "sektorių" }),
  languageNoun: noun({ one: "kalba", few: "kalbos", many: "kalbos", other: "kalbų" }),
  countryNoun: noun({ one: "šalis", few: "šalys", many: "šalies", other: "šalių" }),
} satisfies Translation<typeof en>;
