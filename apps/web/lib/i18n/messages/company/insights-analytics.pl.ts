import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-analytics";

export default {
  title: "Analityka",
  description: {
    employer: "Jak twoja firma współpracuje z partnerami w sieci: tylko liczby, bez wskazywania, który partner podjął działanie.",
    partner: "Jak radzi sobie twoja firma w sieci partnerów: tylko liczby, bez wskazywania, kto wyświetlił twój profil lub podjął działanie.",
  },
  periodLabel: "Okres",
  periods: { "7d": "Ostatnie 7 dni", "30d": "Ostatnie 30 dni", "90d": "Ostatnie 90 dni", "12m": "Ostatnie 12 miesięcy" },
  metrics: {
    partner: {
      profile_views: "Wyświetlenia profilu",
      inquiries: "Otrzymane zapytania",
      invitations: "Otrzymane zaproszenia",
      responses: "Wysłane odpowiedzi",
      selections: "Liczba wyborów",
      submissions: "Zgłoszeni kandydaci",
      hires: "Zatrudnienia",
    },
    employer: {
      profile_views: "Wyświetlenia profilu",
      inquiries: "Wysłane zapytania",
      invitations: "Wysłane zaproszenia",
      responses: "Otrzymane odpowiedzi",
      selections: "Wybrani partnerzy",
      submissions: "Otrzymani kandydaci",
      hires: "Zatrudnienia",
    },
  },
  fewerThan: (threshold: number) => `mniej niż ${threshold}`,
  comparePlans: "Porównaj plany",
  notInPlan: {
    title: "Twój plan nie obejmuje analityki",
    partner: "Płatne plany zliczają wyświetlenia profilu, zaproszenia i odpowiedzi.",
    employer: "Płatne plany zliczają wysyłane zaproszenia, otrzymywane odpowiedzi i kandydatów zgłaszanych przez partnerów.",
    ownerCanChange: "Plan może zmienić właściciel lub administrator twojej firmy.",
  },
  noActivity: {
    title: "Brak aktywności",
    partner: "Dane pojawiają się dzień po tym, jak pracodawcy lub partnerzy zainteresują się twoim profilem.",
    employer: "Dane pojawiają się dzień po tym, jak zaprosisz partnerów lub partnerzy odpowiedzą na twoje zapotrzebowania.",
    updateProfile: "Zaktualizuj profil",
  },
  downloadCsv: "Pobierz CSV",
  breakdownsInProfessional: "Podział według kraju i zawodu jest dostępny w planie Professional.",
  byCountry: {
    title: "Według kraju",
    partner: "Kraj firmy, która wyświetliła twój profil lub współpracowała z tobą.",
    employer: "Kraj partnera, który współpracował z tobą.",
    rowHeader: "Kraj",
  },
  byOccupation: {
    title: "Według zawodu",
    description: "Zawody z zapotrzebowania kadrowego. Zapotrzebowanie na kilka zawodów liczy się w każdym z nich.",
    rowHeader: "Zawód",
  },
  profileViewNote: "Wyświetlenie profilu jest liczone raz dziennie dla każdej firmy. Nikt nie widzi, kto wyświetlił twój profil.",
  thresholdNote: (threshold: number, fewerThan: string) =>
    `Liczba poniżej ${threshold} jest pokazywana jako „${fewerThan}”, więc nie da się na jej podstawie rozpoznać żadnej firmy.`,
  totals: "Łącznie",
  periodRange: (from: string, to: string) => `${from} – ${to}`,
  metric: "Wskaźnik",
  count: "Liczba",
  nothingToBreakDown: "W tym okresie nie ma danych do podziału.",
  exportRefusals: {
    notFound: "Nie znaleziono",
    notInPlan: "Twój plan nie obejmuje eksportu analityki. Obejmuje go plan Enterprise.",
  },
} satisfies Translation<typeof en>;
