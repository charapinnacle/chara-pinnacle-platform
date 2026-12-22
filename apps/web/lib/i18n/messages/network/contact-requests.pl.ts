import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests";

export default {
  title: "Prośby o kontakt",
  received: (date: string) => `Otrzymano <time>${date}</time>`,
  invitesToApply: (title: string) => `Zaprasza cię do aplikowania na ofertę <link>${title}</link>`,
  report: "Zgłoś tę prośbę",
  reportFrom: (organization: string) => ` od firmy ${organization}`,
  descriptionFull:
    "Firmy, które znalazły twoją kartę w wyszukiwarce pracowników, proszą o kontakt z tobą. Pokazujesz pełny profil, więc widzą twoje imię i nazwisko oraz dokumenty, ale nie dane kontaktowe.",
  descriptionCard:
    "Firmy, które znalazły twoją kartę w wyszukiwarce pracowników, proszą o kontakt z tobą. Nie widzą twojego imienia i nazwiska ani danych kontaktowych, chyba że zaakceptujesz.",
  emptyTitle: "Brak próśb o kontakt",
  emptyDescription: "Gdy firma, która znalazła twoją kartę w wyszukiwarce pracowników, poprosi o kontakt, prośba pojawi się tutaj.",
  seeCard: "Zobacz swoją kartę w wyszukiwarce pracowników",
  waitingHeading: "Czekają na twoją odpowiedź",
  noneWaiting: "Żadna prośba nie czeka na twoją odpowiedź.",
  acceptingFull: (organization: string) => `Akceptacja rozpocznie rozmowę z firmą ${organization}. Twoje dane kontaktowe pozostaną prywatne.`,
  acceptingCard: (organization: string) =>
    `Akceptacja udostępni twoje imię i nazwisko wyłącznie firmie ${organization} i rozpocznie rozmowę. Twoje dokumenty pozostaną prywatne, dopóki nie zaaplikujesz lub ich nie udostępnisz.`,
  answerBy: (date: string) => `Odpowiedz do <time>${date}</time>.`,
  earlierHeading: "Wcześniejsze prośby",
  openConversationWithCompany: (organization: string) => `Otwórz rozmowę z firmą ${organization}`,
  orgDescription:
    "Prośby wysłane przez twoją organizację do pracowników w wyszukiwarce pracowników. Imię i nazwisko pracownika widać dopiero po akceptacji.",
  workerGone: "Pracownik nie jest już widoczny",
  sent: (date: string) => `Wysłano <time>${date}</time>`,
  sentByYou: (date: string) => `Wysłano przez ciebie <time>${date}</time>`,
  vacancy: (title: string) => `Oferta pracy: ${title}`,
  hiddenTitle: "Ukryto w wyniku moderacji.",
  hiddenBody: "Pracownik nie widzi już tej prośby i nie może na nią odpowiedzieć.",
  appeal: "Zobacz powody i sposób złożenia odwołania",
  closesOn: (date: string) => `Prośba zostanie zamknięta <time>${date}</time>.`,
  openConversationWithWorker: (worker: string) => `Otwórz rozmowę: ${worker}`,
  filterLabel: "Filtruj według statusu",
  filters: {
    all: "Wszystkie",
    pending: "Oczekujące",
    accepted: "Zaakceptowane",
    declined: "Odrzucone",
    expired: "Bez odpowiedzi",
    withdrawn: "Wycofane",
  },
  emptyFiltered: "Brak próśb o kontakt o tym statusie",
  emptyOrgTitle: "Nie ma jeszcze próśb o kontakt",
  emptyOrgDescription:
    "Wyślij prośbę o kontakt z karty pracownika w wyszukiwarce pracowników. Pracownik zdecyduje, czy udostępnić ci swoje imię i nazwisko.",
  findWorkers: "Znajdź pracowników",
  older: "Pokaż starsze prośby",
  newest: "Wróć do najnowszych",
} satisfies Translation<typeof en>;
