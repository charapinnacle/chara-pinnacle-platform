import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-labels";

export default {
  status: { draft: "Koncept", open: "Otevřený", paused: "Pozastavený", closed: "Uzavřený", filled: "Obsazený" },
  statusNotices: {
    draft: "Koncept - partneři ho nevidí",
    open: "Otevřený - partneři mohou podávat nabídky",
    paused: "Pozastavený - partneři nemohou podávat nabídky",
    closed: "Uzavřený - konečný stav",
    filled: "Obsazený - konečný stav",
  },
  closeReasons: {
    filled: (date: string) => `Označen jako obsazený dne <time>${date}</time>.`,
    cancelled: (date: string) => `Uzavřela ho vaše společnost dne <time>${date}</time>.`,
    expired: (date: string) => `Uzavřen automaticky po uplynutí data uzávěrky dne <time>${date}</time>.`,
  },
  partnerNeeds: {
    none: "Ne, partnery nepotřebujeme",
    recruitment: "Ano, náborové společnosti",
    staffing: "Ano, agentury práce",
    both: "Ano, náborové společnosti i agentury práce",
  },
  workers: (count: number) =>
    `${formatCount(count, "cs")} ${plural("cs", count, { one: "pracovník", few: "pracovníci", many: "pracovníka", other: "pracovníků" })}`,
  months: (count: number) => `${formatCount(count, "cs")} ${plural("cs", count, { one: "měsíc", few: "měsíce", many: "měsíce", other: "měsíců" })}`,
  years: (count: number) => `${formatCount(count, "cs")} ${plural("cs", count, { one: "rok", few: "roky", many: "roku", other: "let" })}`,
} satisfies Translation<typeof en>;
