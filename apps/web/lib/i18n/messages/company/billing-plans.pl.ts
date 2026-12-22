import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-plans";

export default {
  statuses: { trialing: "Okres próbny", active: "Aktywna", past_due: "Zaległa płatność", canceled: "Anulowana", paused: "Wstrzymana" },
  intervals: {
    month: { per: "miesięcznie", every: "co miesiąc", fromTo: "z miesiąca na miesiąc" },
    year: { per: "rocznie", every: "co rok", fromTo: "z roku na rok" },
  },
  pricePer: (price: string, per: string) => `${price} ${per}`,
  priceLine: (pricePer: string) => `${pricePer}, bez podatku VAT`,
  shortPriceLine: (pricePer: string) => `${pricePer} netto (bez VAT)`,
  days: (count: number) => `${count} ${plural("pl", count, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
  freeTrial: (days: number) => `${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} bezpłatnego okresu próbnego`,
  upgradeTo: (plan: string) => `Zmień plan na wyższy: ${plan}`,
  downgradeTo: (plan: string) => `Zmień plan na niższy: ${plan}`,
  facts: {
    freeMonthUntil: (date: string) => `Bezpłatny miesiąc do ${date}`,
    freeMonthNoCharge: "Karta nie jest potrzebna i nic nie jest pobierane. Wybierz plan, aby kontynuować po tej dacie.",
    trialEnds: (date: string) => `Okres próbny kończy się ${date}`,
    paymentFailed: (date: string) => `Płatność nie powiodła się ${date}`,
    graceEnds: (date: string) => `Okres karencji kończy się ${date}`,
    paused: "Wstrzymana: do wznowienia subskrypcji obowiązuje plan bezpłatny",
    ends: (date: string) => `Kończy się ${date}`,
    firstPayment: (price: string, date: string) => `Pierwsza płatność ${price} netto (bez VAT): ${date}`,
    nextInvoice: (date: string) => `Następna faktura: ${date}`,
  },
  noCardTrial: "Nowa firma otrzymuje pierwszy miesiąc w najmniejszym planie za darmo, bez karty. Nic nie jest pobierane, dopóki nie wybierzesz planu.",
  trialConversion: (plan: string) =>
    `Po zakończeniu okresu próbnego twoja subskrypcja zmienia się w płatny plan ${plan}, a opłata jest automatycznie pobierana z twojej metody płatności.`,
  disclosures: {
    trialPeriod: "Okres próbny",
    freeMonthLeft: (days: number) =>
      `Z bezpłatnego pierwszego miesiąca ${plural("pl", days, { one: "został", few: "zostały", many: "zostało", other: "zostało" })} ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}. Nic nie zostanie pobrane przed jego końcem.`,
    trialFree: (days: number) =>
      `${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} za darmo, licząc od potwierdzenia danych płatności.`,
    noTrial: "Brak bezpłatnego okresu próbnego: ta firma wykorzystała już bezpłatny okres próbny, więc pierwsza płatność jest wymagana od razu.",
    priceAfterTrial: "Cena po okresie próbnym",
    price: "Cena",
    priceText: (priceLine: string) => `${priceLine}.`,
    billingFrequency: "Częstotliwość rozliczeń",
    billedEvery: (every: string) => `Rozliczenie ${every}.`,
    automaticConversion: "Automatyczne przejście na płatny plan",
    startsAsPaid: (plan: string, every: string) => `Twoja subskrypcja zaczyna się od płatnego planu ${plan} i odnawia się automatycznie ${every}.`,
    howToCancel: "Jak anulować",
    cancelBeforeTrialEnds:
      "Otwórz „Zarządzaj rozliczeniami” na stronie rozliczeń i anuluj subskrypcję przed końcem okresu próbnego, a nic nie zostanie pobrane.",
    cancelAnyTime: "Otwórz „Zarządzaj rozliczeniami” na stronie rozliczeń, aby anulować subskrypcję w dowolnym momencie.",
    noCommitment: "Bez długoterminowego zobowiązania",
    noCommitmentText: (fromTo: string) =>
      `Do rozpoczęcia potrzebna jest karta. Nie ma długoterminowego zobowiązania: subskrypcja trwa ${fromTo}, dopóki jej nie anulujesz.`,
  },
} satisfies Translation<typeof en>;
