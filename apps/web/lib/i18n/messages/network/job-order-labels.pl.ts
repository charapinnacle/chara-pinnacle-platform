import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-labels";

export default {
  companyNotNamed: "Firma nieujawniona",
  fewerThanResponses: (count: number) => `Odpowiedzi: mniej niż ${formatCount(count, "pl")}`,
  responses: (count: number) =>
    `${formatCount(count, "pl")} ${plural("pl", count, { one: "odpowiedź", few: "odpowiedzi", many: "odpowiedzi", other: "odpowiedzi" })}`,
  reasons: {
    servedCountryMissing: (country: string) => `Aby zobaczyć to zlecenie rekrutacyjne, dodaj ten kraj do obsługiwanych krajów: ${country}.`,
    editCountries: "Edytuj obsługiwane kraje",
    occupationMissing: "Aby zobaczyć to zlecenie rekrutacyjne, dodaj jeden z jego zawodów do swojego profilu kadrowego.",
    editOccupations: "Edytuj wymienione zawody",
    planRequired: "Pełne zlecenia rekrutacyjne są widoczne w płatnym planie partnera.",
    choosePlan: "Wybierz plan",
  },
  shown: (count: number) => `Wyświetlone zlecenia rekrutacyjne: ${formatCount(count, "pl")}`,
  shownMore: (count: number) => `Wyświetlone zlecenia rekrutacyjne: ${formatCount(count, "pl")}, więcej na następnej stronie`,
} satisfies Translation<typeof en>;
