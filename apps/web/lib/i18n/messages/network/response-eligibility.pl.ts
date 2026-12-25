import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-eligibility";

export default {
  heading: "Czy możesz odpowiedzieć",
  responded: "Twoja firma odpowiedziała na to zlecenie rekrutacyjne.",
  seeResponse: "Zobacz swoją odpowiedź",
  canRespondUsage: (used: number, limit: number) =>
    `Możesz odpowiedzieć: w tym miesiącu wykorzystano ${formatCount(used, "pl")} z ${formatCount(limit, "pl")} odpowiedzi`,
  canRespond: "Możesz odpowiedzieć na to zlecenie rekrutacyjne.",
  offerUpTo: (count: number) =>
    `Możesz zaoferować do ${formatCount(count, "pl")} ${plural("pl", count, { one: "pracownika", few: "pracowników", many: "pracowników", other: "pracownika" })}.`,
  respond: "Odpowiedz",
  usedThisMonth: (used: number, limit: number) =>
    `W tym miesiącu wykorzystano ${formatCount(used, "pl")} z ${formatCount(limit, "pl")} odpowiedzi.`,
  countRestarts: (date: string) => `Licznik zacznie się od nowa ${date}.`,
  commitmentOwner: "Zanim twoja firma będzie mogła odpowiadać, jej właściciel musi zaakceptować zobowiązanie „płaci pracodawca”.",
  plan: "Odpowiadanie na zlecenia rekrutacyjne wymaga płatnego planu partnera.",
  choosePlan: "Wybierz plan",
  ownersChoosePlan: "Plan wybierają właściciele i administratorzy twojej firmy.",
  licence: (country: string) => `Aby odpowiedzieć na to zlecenie rekrutacyjne, potrzebna jest licencja dla tego kraju: ${country}.`,
  addLicence: "Dodaj licencję",
  ownersAddLicences: "Licencje dodają w profilu kadrowym właściciele i administratorzy twojej firmy.",
  cannotRespond: "Twoja firma nie może teraz odpowiedzieć na to zlecenie rekrutacyjne.",
  notOpen: "To zlecenie rekrutacyjne nie przyjmuje teraz odpowiedzi.",
} satisfies Translation<typeof en>;
