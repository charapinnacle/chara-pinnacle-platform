import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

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

// The names of a partner's workforce offer (FR-K2), which the profile forms, the partner directory and the console show:
// the recruitment type, the staffing types and the company size, and the nouns of the "2 of 3 countries" counters.
export const workforceOfferLabels = defineMessages({
  en: {
    recruitmentTypes: { local: "Local", international: "International", both: "Local and international" },
    staffingTypes: { temporary: "Temporary", contract: "Contract", project: "Project", permanent: "Permanent" },
    sizeBands: {
      "1_49": "1 to 49 people",
      "50_249": "50 to 249 people",
      "250_999": "250 to 999 people",
      "1000_plus": `${formatCount(1000, "en")} people or more`,
    },
    occupationNoun: noun({ one: "occupation", other: "occupations" }),
    industryNoun: noun({ one: "industry", other: "industries" }),
    languageNoun: noun({ one: "language", other: "languages" }),
    countryNoun: noun({ one: "country", other: "countries" }),
  },
  lt: {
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
  },
  ar: {
    recruitmentTypes: { local: "محلي", international: "دولي", both: "محلي ودولي" },
    staffingTypes: { temporary: "مؤقت", contract: "بعقد", project: "لمشروع", permanent: "دائم" },
    sizeBands: {
      "1_49": "من 1 إلى 49 شخصًا",
      "50_249": "من 50 إلى 249 شخصًا",
      "250_999": "من 250 إلى 999 شخصًا",
      "1000_plus": `${formatCount(1000, "ar")} شخص أو أكثر`,
    },
    occupationNoun: noun({ one: "مهنة", two: "مهنتان", few: "مهن", other: "مهنة" }),
    industryNoun: noun({ one: "قطاع", two: "قطاعان", few: "قطاعات", other: "قطاع" }),
    languageNoun: noun({ one: "لغة", two: "لغتان", few: "لغات", other: "لغة" }),
    countryNoun: noun({ one: "دولة", two: "دولتان", few: "دول", other: "دولة" }),
  },
  pl: {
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
  },
  cs: {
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
  },
  de: {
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
  },
});
