import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boosts";

export default {
  title: "Wyróżnienie profilu",
  currentBoost: "Bieżące wyróżnienie",
  boostedUntil: (date: string) => `Twój profil jest wyróżniony do <time>${date}</time>.`,
  paidUntil: (date: string) => `Twoje wyróżnienie jest opłacone i trwa do <time>${date}</time>.`,
  notBoosted: "Twój profil nie jest wyróżniony.",
  howItShows:
    "Wyróżniony profil, oznaczony etykietą „Wyróżnione”, jest pokazywany w osobnym obszarze nad wynikami twojego katalogu, gdy spełnia wszystkie filtry wyszukiwania, maksymalnie trzy firmy naraz. Płatność nigdy nie zmienia kolejności wyników. <link>Jak ustalana jest kolejność wyników</link>",
  boosts: "Wyróżnienia",
  paymentsLater: "Wyróżnienia będzie można kupić, gdy płatności zostaną uruchomione.",
  membersCannotBuy: "Wyróżnienie może kupić tylko właściciel i administratorzy twojej firmy.",
  startsAfterCurrent: "Wyróżnienie kupione teraz zacznie się, gdy skończy się bieżące.",
  days: (days: number) => plural("pl", days, { one: `${days} dzień`, few: `${days} dni`, many: `${days} dni`, other: `${days} dnia` }),
  priceLine: (price: string, days: number) =>
    `${price} za ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}, netto (bez VAT)`,
  vatNote: "VAT jest doliczany przy płatności. Wyróżnienie to płatność jednorazowa: nie odnawia się i nie zmienia twojego planu.",
  boostedLabel: "Wyróżnione",
  boostedCompanies: "Wyróżnione firmy",
  railNote:
    "Płatne miejsce. Tutaj, oddzielnie od wyników, pojawiają się wyróżnione firmy pasujące do twojego wyszukiwania; płatność nigdy nie zmienia kolejności wyników.",
  rankingBoostCopy:
    "Agencja rekrutacyjna lub agencja pracy tymczasowej może zapłacić za wyróżnienie swojego profilu. Maksymalnie trzy wyróżnione firmy spełniające wszystkie filtry twojego wyszukiwania są pokazywane w osobnym obszarze nad wynikami, każda z etykietą „Wyróżnione”; gdy pasuje ich więcej, zmieniają się co godzinę. Wyróżnienie nigdy nie zmienia kolejności wyników ani tego, czy firma się w nich pojawia.",
  basedIn: (country: string) => `Siedziba: ${country}`,
  marketsServed: (countries: string) => `Obsługiwane rynki: ${countries}`,
  recruitsFor: (countries: string) => `Rekrutuje dla: ${countries}`,
  staffingTypes: (types: string) => `Rodzaje zatrudnienia: ${types}`,
  occupations: (names: string) => `Zawody: ${names}`,
  failure: "Nie udało się rozpocząć płatności. Nic nie zostało pobrane. Spróbuj ponownie.",
  refusals: {
    notListed: "Twoja firma może kupić wyróżnienie, gdy jej profil zostanie opublikowany w katalogu.",
    boostsOff: "W tej chwili nie można kupić wyróżnień.",
    notSoldOnline: "Tego wyróżnienia nie można kupić online. Odśwież stronę, aby zobaczyć dostępne wyróżnienia.",
    otherType: "To wyróżnienie jest przeznaczone dla innego rodzaju firmy.",
    suspended: "Ta organizacja jest zawieszona, więc nie może kupić wyróżnienia.",
  },
} satisfies Translation<typeof en>;
