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
} satisfies Translation<typeof en>;
