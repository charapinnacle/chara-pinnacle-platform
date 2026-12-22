import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-offer-labels.lt";
import ar from "#translations/network/workforce-offer-labels.ar";
import pl from "#translations/network/workforce-offer-labels.pl";
import cs from "#translations/network/workforce-offer-labels.cs";
import de from "#translations/network/workforce-offer-labels.de";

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
export const en = {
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
};

export const workforceOfferLabels = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-offer-labels.lt"),
  ar: () => import("./workforce-offer-labels.ar"),
  pl: () => import("./workforce-offer-labels.pl"),
  cs: () => import("./workforce-offer-labels.cs"),
  de: () => import("./workforce-offer-labels.de"),
});
