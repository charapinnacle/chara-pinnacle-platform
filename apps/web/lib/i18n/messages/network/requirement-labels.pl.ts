import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-labels";

export default {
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
} satisfies Translation<typeof en>;
