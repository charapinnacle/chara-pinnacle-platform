import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-settings";

export default {
  title: "Ustawienia powiadomień",
  description: "Wszystkie powiadomienia są widoczne na platformie. Wybierz, które mają też trafiać do ciebie e-mailem.",
  newApplications: {
    title: "Nowe aplikacje",
    description: "Wybierz, jak chcesz dowiadywać się o aplikacjach na twoje oferty pracy. Dotyczy to tylko ciebie.",
    onlyWhileOn: "Ten wybór obowiązuje tylko wtedy, gdy e-maile „Nowe aplikacje” są włączone w sekcji Powiadomienia e-mail.",
  },
  applicationUpdates: {
    title: "Aktualizacje aplikacji",
    description: "Wysyłamy ci e-mail za każdym razem, gdy zmienia się etap aplikacji, z wyjątkiem jej otwarcia przez pracodawcę.",
    alwaysSent: "E-maile o statusie aplikacji są wysyłane zawsze. Nie można ich wyłączyć.",
  },
  emailNotifications: {
    title: "Powiadomienia e-mail",
    description: "Wszystkie powiadomienia są widoczne na platformie. Wybierz, które mają być też wysyłane do ciebie e-mailem.",
  },
  alwaysSent: "Wysyłane zawsze",
  alwaysSentDescription: "Te e-maile dotyczą twojego konta lub twoich obowiązków i nie można ich wyłączyć.",
  delivery: {
    legend: "E-maile o nowych aplikacjach",
    immediate: { label: "Natychmiast", description: "Jeden e-mail o każdej nowej aplikacji, zaraz po jej wpłynięciu." },
    daily_summary: { label: "Podsumowanie dzienne", description: "Jeden e-mail dziennie o 08:00 czasu środkowoeuropejskiego, tylko gdy są nowe aplikacje." },
  },
  save: "Zapisz",
  notSaved: "Ustawienia nie zostały zapisane",
  saved: "Zapisano ustawienia powiadomień",
  errors: {
    chooseDelivery: "Wybierz, jak otrzymywać e-maile o nowych aplikacjach.",
    chooseKind: "Wybierz co najmniej jeden rodzaj.",
    onlyEmployers: "Tylko konta pracodawców mogą wybrać sposób wysyłania e-maili o nowych aplikacjach.",
    mandatoryKind: "E-maili wysyłanych zawsze nie można wyłączyć.",
  },
} satisfies Translation<typeof en>;
