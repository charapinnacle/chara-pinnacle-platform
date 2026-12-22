import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-connections";

export default {
  matching: {
    fewerThan: {
      employer: (count: number) => `Pracownicy pasujący do twoich zapotrzebowań: mniej niż ${formatCount(count, "pl")}.`,
      partner: (count: number) => `Pracownicy pasujący do obsługiwanych przez ciebie zawodów i krajów: mniej niż ${formatCount(count, "pl")}.`,
    },
    none: {
      employer:
        "Żaden widoczny pracownik nie pasuje jeszcze do twoich otwartych zapotrzebowań i ofert pracy. Spróbuj innych filtrów w wyszukiwarce pracowników.",
      partner:
        "Żaden widoczny pracownik nie pasuje jeszcze do obsługiwanych przez ciebie zawodów i krajów. Spróbuj innych filtrów w wyszukiwarce pracowników.",
    },
    count: {
      employer: (count: number) =>
        `Pracownicy, którzy zdecydowali się być widoczni i pasują do twoich zapotrzebowań: ${formatCount(count, "pl")}.`,
      partner: (count: number) =>
        `Pracownicy, którzy zdecydowali się być widoczni i pasują do obsługiwanych przez ciebie zawodów i krajów: ${formatCount(count, "pl")}.`,
    },
  },
  unavailable: {
    feature_not_in_plan: "Wyszukiwarka pracowników jest dostępna w planach płatnych.",
    not_listed: "Wyszukiwarka pracowników będzie dostępna, gdy twoja firma zostanie zatwierdzona i umieszczona w katalogu.",
    profile_hidden: "Wyszukiwarka pracowników jest niedostępna, dopóki nasz zespół ukrywa twój profil.",
    organization_suspended: "Wyszukiwarka pracowników jest niedostępna, dopóki twoja organizacja jest zawieszona.",
  },
  matchingWorkers: "Pasujący pracownicy",
  upgradeYourPlan: "Zmień plan na wyższy",
  askOwnerToUpgrade: "Poproś właściciela lub administratora firmy o zmianę planu na wyższy.",
  visibleWorkersWhoMatch: "Widoczni pasujący pracownicy",
  findWorkers: "Znajdź pracowników",
  unreadMessages: "Nieprzeczytane wiadomości",
  ownersReadAfterCheck: "Właściciele i administratorzy czytają wiadomości firmy po weryfikacji dwuetapowej.",
  noUnread: "Brak nieprzeczytanych wiadomości. Rozmowy zaczynają się od aplikacji, zaproszeń, odpowiedzi i zapytań.",
  openMessages: "Otwórz wiadomości",
  readUnreadOne: "Przeczytaj nieprzeczytaną wiadomość",
  readUnreadMany: "Przeczytaj nieprzeczytane wiadomości",
  inquiriesAndRequests: "Zapytania i prośby o pracowników",
  sendInquiry: "Wyślij zapytanie lub poproś o pracowników z profilu partnera.",
  findPartners: "Znajdź partnerów",
  waitingForPartner: "Czeka na odpowiedź partnera",
  answeredByPartner: "Partner odpowiedział",
  readPartnersAnswers: "Przeczytaj odpowiedzi partnerów",
  seeConversations: "Zobacz swoje rozmowy",
} satisfies Translation<typeof en>;
