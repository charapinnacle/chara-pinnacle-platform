import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-labels.lt";
import ar from "#translations/network/requirement-labels.ar";
import pl from "#translations/network/requirement-labels.pl";
import cs from "#translations/network/requirement-labels.cs";
import de from "#translations/network/requirement-labels.de";

// The words of a requirement that every page of the partner pipeline shows: its status, what the status means for partners,
// how it ended (a sentence with the date in a <time> tag), whether it asks for partners, and its counts of workers, months
// and years.
export const en = {
  status: { draft: "Draft", open: "Open", paused: "Paused", closed: "Closed", filled: "Filled" },
  statusNotices: {
    draft: "Draft - not visible to partners",
    open: "Open - partners can respond",
    paused: "Paused - partners cannot respond",
    closed: "Closed - final",
    filled: "Filled - final",
  },
  closeReasons: {
    filled: (date: string) => `Marked as filled on <time>${date}</time>.`,
    cancelled: (date: string) => `Closed by your company on <time>${date}</time>.`,
    expired: (date: string) => `Closed automatically when its closing date passed on <time>${date}</time>.`,
  },
  partnerNeeds: {
    none: "No, we do not need partners",
    recruitment: "Yes, recruitment companies",
    staffing: "Yes, staffing companies",
    both: "Yes, recruitment and staffing companies",
  },
  workers: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "worker", other: "workers" })}`,
  months: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "month", other: "months" })}`,
  years: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "year", other: "years" })}`,
};

export const requirementLabels = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-labels.lt"),
  ar: () => import("./requirement-labels.ar"),
  pl: () => import("./requirement-labels.pl"),
  cs: () => import("./requirement-labels.cs"),
  de: () => import("./requirement-labels.de"),
});
