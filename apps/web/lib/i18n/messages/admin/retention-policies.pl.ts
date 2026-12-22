import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention-policies";

export default {
  document_access_log: {
    label: "Dziennik dostępu do dokumentów",
    description: "Dni przechowywania zapisu o tym, kto otworzył dokument kandydata.",
  },
  notifications: {
    label: "Powiadomienia",
    description: "Dni przechowywania powiadomienia i zapisu jego e-maila od ich utworzenia.",
  },
  billing_provider_events: {
    label: "Zdarzenia dostawcy płatności",
    description: "Dni przechowywania wiadomości otrzymanych od dostawcy płatności.",
  },
  security_events: {
    label: "Zdarzenia bezpieczeństwa",
    description: "Dni przechowywania zdarzenia bezpieczeństwa, np. odrzuconego żądania.",
  },
  audit_log: {
    label: "Dziennik audytu",
    description: "Dni przechowywania wpisu audytu: sześć lat ustawowego przechowywania, zmiana tylko przez zweryfikowaną migrację.",
  },
  organization_invitations: {
    label: "Zaproszenia do firmy",
    description: "Dni przechowywania zaproszenia po jego przyjęciu lub wygaśnięciu.",
  },
  deleted_worker_documents: {
    label: "Usunięte dokumenty kandydatów",
    description: "Dni przechowywania zapisu dokumentu usuniętego przez kandydata po usunięciu pliku.",
  },
  login_failures: {
    label: "Liczniki nieudanych logowań",
    description: "Dni przechowywania licznika nieudanych logowań od ostatniej nieudanej próby.",
  },
  cron_job_run_details: {
    label: "Historia harmonogramu",
    description: "Dni przechowywania historii zaplanowanych zadań.",
  },
  account_ops_archive: {
    label: "Nieudane zadania kont",
    description: "Dni przechowywania nieudanego zadania konta do przeglądu.",
  },
  closed_reports: {
    label: "Zamknięte zgłoszenia",
    description: "Dni przechowywania zgłoszenia po podjęciu działań lub jego odrzuceniu.",
  },
  inactive_worker_data: {
    label: "Nieaktywne konta kandydatów",
    description: "Dni bez aktywności, po których konto kandydata jest przeznaczane do usunięcia: zmiana tylko przez zweryfikowaną migrację.",
  },
  saved_jobs: {
    label: "Zapisane oferty pracy",
    description: "Dni przechowywania zapisanej oferty pracy po jej zamknięciu, obsadzeniu lub usunięciu.",
  },
  conversations: {
    label: "Rozmowy",
    description: "Dni przechowywania rozmowy wraz z wiadomościami od ostatniej wiadomości (24 miesiące, decyzja 5.4). Rozmowa z wiadomością objętą otwartym zgłoszeniem czeka na rozpatrzenie zgłoszenia.",
  },
  partner_responses: {
    label: "Odpowiedzi partnerów",
    description: "Dni przechowywania odpowiedzi partnera wraz z wersjami i dokumentami uzupełniającymi po zamknięciu lub realizacji zapotrzebowania.",
  },
  candidate_submissions: {
    label: "Zgłoszenia kandydatów",
    description: "Dni przechowywania zgłoszenia kandydata wraz z udostępnieniem CHARA Passport i historią po zamknięciu lub realizacji zapotrzebowania albo po jego wycofaniu, odrzuceniu lub wygaśnięciu.",
  },
  closed_requirements: {
    label: "Zamknięte zapotrzebowania",
    description: "Dni przechowywania zapotrzebowania kadrowego wraz z zaproszeniami, odpowiedziami i zgłoszeniami po jego zamknięciu lub realizacji.",
  },
  contact_requests: {
    label: "Prośby o kontakt",
    description: "Dni przechowywania prośby o kontakt po jej przyjęciu, wycofaniu lub wygaśnięciu albo od wysłania, dopóki oczekuje. Przyjęta prośba jest przechowywana tak długo jak jej rozmowa. Nigdy krócej niż okres, w którym firma nie może ponownie poprosić o kontakt.",
  },
  licence_evidence: {
    label: "Zastąpione dowody licencji",
    description: "Dni przechowywania pliku dowodu licencji po jego zastąpieniu lub usunięciu wpisu.",
  },
  partner_document_access_log: {
    label: "Dziennik dostępu do dowodów licencji",
    description: "Dni przechowywania zapisu o tym, kto otworzył dowody licencji partnera.",
  },
  profile_view_events: {
    label: "Zdarzenia wyświetleń profilu",
    description: "Dni przechowywania zapisu o wyświetleniu profilu partnera przez firmę. Pokazywane są tylko utworzone z niego liczby dzienne.",
  },
  org_analytics: {
    label: "Analityka firm",
    description: "Dni przechowywania dziennych liczb analityki firm, np. wyświetleń profilu.",
  },
  partner_searches: {
    label: "Statystyki wyszukiwania partnerów",
    description: "Dni przechowywania zapisu wyszukiwania partnerów (użyte filtry, kraj docelowy, liczba wyników; bez danych osobowych).",
  },
  closed_appeals: {
    label: "Rozpatrzone odwołania",
    description: "Dni przechowywania rozpatrzonego odwołania od decyzji moderacyjnej (uzasadnienie, wynik i powody) od wydania decyzji.",
  },
  data_exports: {
    label: "Eksporty danych",
    description: "Dni, przez które kopię danych użytkownika można pobrać od jej przygotowania; potem plik i żądanie są usuwane.",
  },
  job_order_metrics: {
    label: "Statystyki zleceń rekrutacyjnych",
    description: "Dni przechowywania tygodniowego zapisu partnerów korzystających ze zleceń rekrutacyjnych i odrzuconych odpowiedzi (liczby na firmę; bez danych osobowych).",
  },
  worker_search_log: {
    label: "Dziennik wyszukiwań w „Znajdź pracowników”",
    description: "Dni przechowywania zapisu wyszukiwania w „Znajdź pracowników” (organizacja, użytkownik, nazwy użytych filtrów i liczba wyników; bez danych pracowników).",
  },
  contact_request_declines: {
    label: "Odrzucone prośby o kontakt",
    description: "Dni przechowywania odrzuconej prośby o kontakt od odpowiedzi pracownika. Nigdy krócej niż okres, w którym firma nie może ponownie poprosić o kontakt.",
  },
  saved_worker_cards: {
    label: "Zapisane karty z „Znajdź pracowników”",
    description: "Dni przechowywania karty zapisanej przez organizację, gdy pracownik przestał ją pokazywać w „Znajdź pracowników”, licząc od zapisania lub od ukrycia karty przez pracownika, w zależności od tego, co nastąpiło później.",
  },
  match_runs: {
    label: "Uruchomienia CHARA Match",
    description: "Dni przechowywania uruchomienia CHARA Match pracodawcy (o co pytano, podsumowanie i dopasowania z uzasadnieniem).",
  },
} satisfies Translation<typeof en>;
