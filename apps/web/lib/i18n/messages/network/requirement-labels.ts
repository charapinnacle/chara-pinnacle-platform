import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The words of a requirement that every page of the partner pipeline shows: its status, what the status means for partners,
// how it ended (a sentence with the date in a <time> tag), whether it asks for partners, and its counts of workers, months
// and years.
export const requirementLabels = defineMessages({
  en: {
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
  },
  lt: {
    status: { draft: "Juodraštis", open: "Atviras", paused: "Pristabdytas", closed: "Uždarytas", filled: "Patenkintas" },
    statusNotices: {
      draft: "Juodraštis - partneriai jo nemato",
      open: "Atviras - partneriai gali atsakyti",
      paused: "Pristabdytas - partneriai negali atsakyti",
      closed: "Uždarytas - galutinai",
      filled: "Patenkintas - galutinai",
    },
    closeReasons: {
      filled: (date: string) => `Pažymėtas kaip patenkintas <time>${date}</time>.`,
      cancelled: (date: string) => `Uždarė jūsų įmonė <time>${date}</time>.`,
      expired: (date: string) => `Uždarytas automatiškai, kai <time>${date}</time> praėjo uždarymo data.`,
    },
    partnerNeeds: {
      none: "Ne, partnerių mums nereikia",
      recruitment: "Taip, įdarbinimo agentūros",
      staffing: "Taip, laikinojo įdarbinimo įmonės",
      both: "Taip, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės",
    },
    workers: (count: number) =>
      `${formatCount(count, "lt")} ${plural("lt", count, { one: "darbuotojas", few: "darbuotojai", many: "darbuotojo", other: "darbuotojų" })}`,
    months: (count: number) =>
      `${formatCount(count, "lt")} ${plural("lt", count, { one: "mėnuo", few: "mėnesiai", many: "mėnesio", other: "mėnesių" })}`,
    years: (count: number) => `${formatCount(count, "lt")} ${plural("lt", count, { one: "metai", few: "metai", many: "metų", other: "metų" })}`,
  },
  ar: {
    status: { draft: "مسودة", open: "مفتوح", paused: "متوقف مؤقتًا", closed: "مغلق", filled: "مكتمل" },
    statusNotices: {
      draft: "مسودة - غير ظاهر للشركاء",
      open: "مفتوح - يمكن للشركاء تقديم عروضهم",
      paused: "متوقف مؤقتًا - لا يمكن للشركاء تقديم عروض",
      closed: "مغلق - نهائي",
      filled: "مكتمل - نهائي",
    },
    closeReasons: {
      filled: (date: string) => `تم تحديده كمكتمل في <time>${date}</time>.`,
      cancelled: (date: string) => `أغلقته شركتك في <time>${date}</time>.`,
      expired: (date: string) => `أُغلق تلقائيًا عند انقضاء تاريخ إغلاقه في <time>${date}</time>.`,
    },
    partnerNeeds: {
      none: "لا، لا نحتاج إلى شركاء",
      recruitment: "نعم، شركات استقدام",
      staffing: "نعم، شركات توريد عمالة",
      both: "نعم، شركات استقدام وشركات توريد عمالة",
    },
    workers: (count: number) =>
      plural("ar", count, {
        zero: `${formatCount(count, "ar")} عامل`,
        one: "عامل واحد",
        two: "عاملان",
        few: `${formatCount(count, "ar")} عمال`,
        many: `${formatCount(count, "ar")} عاملًا`,
        other: `${formatCount(count, "ar")} عامل`,
      }),
    months: (count: number) =>
      plural("ar", count, {
        zero: `${formatCount(count, "ar")} شهر`,
        one: "شهر واحد",
        two: "شهران",
        few: `${formatCount(count, "ar")} أشهر`,
        many: `${formatCount(count, "ar")} شهرًا`,
        other: `${formatCount(count, "ar")} شهر`,
      }),
    years: (count: number) =>
      plural("ar", count, {
        zero: `${formatCount(count, "ar")} سنة`,
        one: "سنة واحدة",
        two: "سنتان",
        few: `${formatCount(count, "ar")} سنوات`,
        many: `${formatCount(count, "ar")} سنة`,
        other: `${formatCount(count, "ar")} سنة`,
      }),
  },
  pl: {
    status: { draft: "Wersja robocza", open: "Otwarte", paused: "Wstrzymane", closed: "Zamknięte", filled: "Obsadzone" },
    statusNotices: {
      draft: "Wersja robocza - niewidoczne dla partnerów",
      open: "Otwarte - partnerzy mogą odpowiadać",
      paused: "Wstrzymane - partnerzy nie mogą odpowiadać",
      closed: "Zamknięte - ostatecznie",
      filled: "Obsadzone - ostatecznie",
    },
    closeReasons: {
      filled: (date: string) => `Oznaczone jako obsadzone dnia <time>${date}</time>.`,
      cancelled: (date: string) => `Zamknięte przez twoją firmę dnia <time>${date}</time>.`,
      expired: (date: string) => `Zamknięte automatycznie po upływie daty zamknięcia dnia <time>${date}</time>.`,
    },
    partnerNeeds: {
      none: "Nie, nie potrzebujemy partnerów",
      recruitment: "Tak, agencje rekrutacyjne",
      staffing: "Tak, agencje pracy tymczasowej",
      both: "Tak, agencje rekrutacyjne i agencje pracy tymczasowej",
    },
    workers: (count: number) =>
      `${formatCount(count, "pl")} ${plural("pl", count, { one: "pracownik", few: "pracowników", many: "pracowników", other: "pracownika" })}`,
    months: (count: number) =>
      `${formatCount(count, "pl")} ${plural("pl", count, { one: "miesiąc", few: "miesiące", many: "miesięcy", other: "miesiąca" })}`,
    years: (count: number) => `${formatCount(count, "pl")} ${plural("pl", count, { one: "rok", few: "lata", many: "lat", other: "roku" })}`,
  },
  cs: {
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
  },
  de: {
    status: { draft: "Entwurf", open: "Offen", paused: "Pausiert", closed: "Geschlossen", filled: "Besetzt" },
    statusNotices: {
      draft: "Entwurf - für Partner nicht sichtbar",
      open: "Offen - Partner können Angebote abgeben",
      paused: "Pausiert - Partner können keine Angebote abgeben",
      closed: "Geschlossen - endgültig",
      filled: "Besetzt - endgültig",
    },
    closeReasons: {
      filled: (date: string) => `Am <time>${date}</time> als besetzt markiert.`,
      cancelled: (date: string) => `Am <time>${date}</time> von Ihrem Unternehmen geschlossen.`,
      expired: (date: string) => `Am <time>${date}</time> automatisch nach Ablauf des Enddatums geschlossen.`,
    },
    partnerNeeds: {
      none: "Nein, wir brauchen keine Partner",
      recruitment: "Ja, Personalvermittler",
      staffing: "Ja, Zeitarbeitsunternehmen",
      both: "Ja, Personalvermittler und Zeitarbeitsunternehmen",
    },
    workers: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })}`,
    months: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Monat", other: "Monate" })}`,
    years: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Jahr", other: "Jahre" })}`,
  },
});
