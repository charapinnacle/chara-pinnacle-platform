import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-page";

export default {
  checkoutTitle: "Potwierdź plan",
  checkout: "Płatność",
  beforeYouContinue: "Zanim przejdziesz dalej",
  cardOnProvider: `Dane karty podajesz na stronie naszego operatora płatności. ${BRAND_NAME} nigdy nie widzi ani nie przechowuje danych twojej karty.`,
  changingPlanSoon: "Zmiana planu online będzie możliwa po uruchomieniu płatności.",
  subscribingSoon: "Poniżej możesz porównać plany. Subskrypcja online będzie możliwa po uruchomieniu płatności.",
  contactToStart: "Aby zacząć już teraz, <link>skontaktuj się z nami</link>.",
  identifier: {
    heading: "Identyfikator firmy",
    fallbackKind: "Identyfikator",
    recorded: (kind: string, identifier: string) => `${kind}: <id>${identifier}</id>.`,
    decides: "Decyduje o tym, czy twoja firma może skorzystać z bezpłatnego okresu próbnego. Został zapisany wraz z danymi firmy.",
    locked: "Nie można go zmienić po rozpoczęciu płatności przez firmę.",
    correctOnProfile: "<link>Popraw go w profilu firmy</link>.",
    recordedEditable: (kind: string, identifier: string) => `Zapisano: ${kind} <id>${identifier}</id>.`,
    explain:
      "Identyfikator twojej firmy decyduje o tym, czy może ona skorzystać z bezpłatnego okresu próbnego. Zapisz go tutaj albo podaj przy wyborze planu.",
  },
  summary: {
    heading: "Obecny plan",
    plan: "Plan",
    status: "Status",
    noActivePlan: "Brak aktywnego planu",
    freePlan: "Plan bezpłatny",
    noSubscription: "Brak subskrypcji",
    freePlanPartner: "Plan bezpłatny. Profil twojej firmy pozostaje bez zmian i żadne wprowadzone dane nie zostaną usunięte.",
    freePlanEmployer: "Plan bezpłatny z dostępem tylko do odczytu do wcześniejszych kandydatów.",
  },
  choices: {
    heading: "Wybierz plan",
    firstPaymentAtOnce: "Pierwsza płatność od razu",
    firstPaymentOn: (date: string) => `Pierwsza płatność: ${date}`,
    freeMonthRan: (date: string) => `Twój bezpłatny pierwszy miesiąc trwał do ${date} i nic nie zostało pobrane. Wybierz plan, aby kontynuować.`,
    freeMonthUntil: (date: string) =>
      `Twój pierwszy miesiąc jest bezpłatny do ${date} i nic nie zostało pobrane. Wybierz plan, aby kontynuować po tym terminie.`,
    noSubscription: "Nie masz aktywnej subskrypcji i nic nie zostało pobrane.",
    chooseThisPlan: "Wybierz ten plan",
    startTrial: (days: number) => `Rozpocznij ${days}-dniowy bezpłatny okres próbny`,
    subscribe: "Subskrybuj",
    noFreeTrial: "Bez bezpłatnego okresu próbnego",
    chooseNamed: (plan: string) => `Wybierz plan ${plan}`,
    startTrialOf: (days: number, plan: string) => `Rozpocznij ${days}-dniowy bezpłatny okres próbny planu ${plan}`,
    subscribeTo: (plan: string) => `Subskrybuj plan ${plan}`,
  },
  actions: {
    heading: "Plan, dane podatkowe i faktury",
    provider: `Zarządzasz nimi na stronie naszego operatora płatności. ${BRAND_NAME} nigdy nie widzi ani nie przechowuje danych twojej karty.`,
    changeTaxDetails: "Zmień dane podatkowe",
    viewInvoices: "Zobacz faktury",
  },
  usage: {
    heading: "Wykorzystanie",
    notIncluded: "Brak w twoim planie",
    limitReached: "Osiągnięto limit",
    overLimit: "Przekroczono limit",
    upgrade: "Zmień plan na wyższy",
    upgradeNamed: (name: string) => `Zmień plan na wyższy (${name})`,
    overLimitNotEnforced: "To więcej, niż obejmuje twój plan. Obecnie nic nie jest blokowane.",
    overLimitKept: {
      active_jobs: "Istniejące oferty pracy pozostają otwarte. Nie można otworzyć kolejnych, dopóki wykorzystanie nie spadnie poniżej limitu.",
      members: "Obecni członkowie pozostają. Nie można zapraszać kolejnych, dopóki wykorzystanie nie spadnie poniżej limitu.",
      markets: "Obsługiwane kraje pozostają w twoim profilu. Nie można dodać kolejnych, dopóki wykorzystanie nie spadnie poniżej limitu.",
      listed_occupations:
        "Wymienione zawody pozostają w twoim profilu. Nie można dodać kolejnych, dopóki wykorzystanie nie spadnie poniżej limitu.",
      workforce_listings: "Twoje ogłoszenia pozostają. Nie można dodać kolejnych, dopóki wykorzystanie nie spadnie poniżej limitu.",
      active_requirements:
        "Otwarte zapotrzebowania pozostają otwarte. Nie można publikować ani ponownie otwierać kolejnych, dopóki wykorzystanie nie spadnie poniżej limitu.",
    },
  },
  pastDue: {
    paymentFailedOn: (date: string) => `Płatność nie powiodła się <time>${date}</time>.`,
    graceEnded: "Okres karencji się skończył. Zaktualizuj metodę płatności teraz.",
    updateBefore: (date: string) => `Zaktualizuj metodę płatności przed <time>${date}</time>, aby zachować swój plan.`,
    updatePaymentMethod: "Zaktualizuj metodę płatności",
  },
} satisfies Translation<typeof en>;
