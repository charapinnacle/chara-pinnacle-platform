import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-status";

export default {
  failure: "Zapotrzebowanie nie zostało zmienione",
  heading: "Zmiana statusu",
  buttons: { publish: "Opublikuj", reopen: "Otwórz ponownie", pause: "Wstrzymaj", close: "Zamknij", fill: "Oznacz jako obsadzone" },
  extendBy: (days: number) =>
    `Przedłuż o ${formatCount(days, "pl")} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
  done: {
    reopened: "Zapotrzebowanie jest znów otwarte",
    paused: "Zapotrzebowanie jest wstrzymane",
    extended: "Data zamknięcia została przesunięta",
    filled: "Zapotrzebowanie oznaczono jako obsadzone",
    published: "Zapotrzebowanie zostało opublikowane",
    closed: "Zapotrzebowanie zostało zamknięte",
  },
  notOpened: "To zapotrzebowanie nie zostało otwarte.",
  notOpenedMakeRoom: "To zapotrzebowanie nie zostało otwarte. Wstrzymaj lub zamknij otwarte zapotrzebowanie, aby zwolnić miejsce.",
  notOpenedFeature: "To zapotrzebowanie nie zostało otwarte. Edytuj je, aby zostawić jeden kraj docelowy, lub <link>przejdź na wyższy plan</link>.",
  cancel: "Anuluj",
  publishTitle: "Opublikuj to zapotrzebowanie",
  closeTitle: "Zamknij to zapotrzebowanie",
  fillTitle: "Oznaczyć to zapotrzebowanie jako obsadzone?",
  fillBody: "To ostateczna decyzja. Obsadzonego zapotrzebowania nie można ponownie otworzyć ani zmienić, a partnerzy nie mogą już na nie odpowiadać.",
  publishFailure: "Zapotrzebowanie nie zostało opublikowane",
  whoCanSeeIt: "Kto może je zobaczyć?",
  visibility: { private: "Tylko zaproszeni przeze mnie partnerzy", job_order_marketplace: "Giełda zleceń rekrutacyjnych" },
  visibilityDescriptions: {
    private: "Widzą je tylko zaproszone przez ciebie agencje rekrutacyjne i agencje pracy tymczasowej.",
    job_order_marketplace: "Partnerzy z katalogu, którzy obsługują ten kraj i te zawody, widzą je jako zlecenie rekrutacyjne i mogą odpowiedzieć.",
  },
  showIdentity: "Pokaż nazwę naszej firmy",
  showIdentityMeta: "Wyłączone: partnerzy widzą tylko twoją branżę i kraj, dopóki ich nie zaprosisz lub nie dodasz do krótkiej listy.",
  closesOn: (date: string, days: number) =>
    `Opublikowane dziś zostanie zamknięte ${date}, chyba że je przedłużysz, za każdym razem o ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}.`,
  publishSubmit: "Opublikuj zapotrzebowanie",
  closeFailure: "Zapotrzebowanie nie zostało zamknięte",
  closeBody: "Zamkniętego zapotrzebowania nie można ponownie otworzyć. Partnerzy nie mogą już odpowiadać, a to, co przesłali, pozostaje dostępne.",
  closeLegend: "Dlaczego je zamykasz?",
  reasons: {
    filled: { label: "Obsadzone", description: "Pracownicy zostali znalezieni. To ostateczna decyzja." },
    cancelled: { label: "Anulowane", description: "Pracownicy nie są już potrzebni. To ostateczna decyzja." },
  },
  closeSubmit: "Zamknij zapotrzebowanie",
  chooseVisibility: "Wybierz, kto może zobaczyć to zapotrzebowanie.",
  chooseCloseReason: "Wybierz, dlaczego zamykasz to zapotrzebowanie.",
} satisfies Translation<typeof en>;
