import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  title: "Dokumenty prawne",
  filter: "Filtruj dokumenty prawne",
  documents: "Dokumenty",
  applyFilter: "Zastosuj filtr",
  groups: { all: "Wszystkie dokumenty", partner: "Sieć partnerów" },
  currentTitle: "Bieżące wersje",
  currentDescription: "Wersja 0 to szkic zastępczy do czasu opublikowania pierwszego zatwierdzonego tekstu.",
  caption: "Bieżące wersje dokumentów prawnych",
  columns: ["Dokument", "Tytuł", "Wersja", "Status", "Opublikowano", "Na bieżącej wersji", "Nowa wersja"],
  draft: "Szkic",
  approved: "Zatwierdzony",
  published: "Opublikowany",
  notInSignUp: "Nie ma na liście rejestracji",
  publish: (slug: string) => `Opublikuj<sr> nową wersję dokumentu ${slug}</sr>`,
  publishTitle: "Opublikuj nową wersję",
  publishDescription:
    "Nowa wersja jest od razu publiczna. Każdy, kto zaakceptował dokument, dostaje e-mail; nową wersję umowy trzeba też ponownie zaakceptować przy następnym logowaniu, o Polityce prywatności tylko się powiadamia.",
  audiences: {
    worker: "Pracownicy",
    company: "Pracodawcy",
    recruitment_company: "Agencje rekrutacyjne",
    staffing_company: "Agencje pracy tymczasowej",
    "org:recruitment_company": "Organizacje agencji rekrutacyjnych",
    "org:staffing_company": "Organizacje agencji pracy tymczasowej",
  },
  acceptance: (audience: string, accepted: number, total: number) => `${audience}: ${formatCount(accepted, "pl")} z ${formatCount(total, "pl")}`,
  exportAll: "Eksportuj wszystkie wersje",
  exportFailed: "Eksport się nie powiódł",
  exported: "Plik eksportu został pobrany",
  form: {
    failure: "Dokument nie został opublikowany",
    publishedVersion: (version: number) => `Opublikowano wersję ${version}`,
    document: (slug: string) => `Dokument ${slug}`,
    slug: "Nazwa dokumentu",
    slugHint: "Małe litery, cyfry i łączniki, na przykład privacy-policy. Nowa nazwa zaczyna się od wersji 1.",
    title: "Tytuł",
    body: "Tekst dokumentu",
    changeSummary: "Podsumowanie zmian",
    changeSummaryHint:
      "Wymagane, od 10 do 1000 znaków. Zostanie wysłane e-mailem do każdego, kto zaakceptował dokument. Umowy trzeba ponownie zaakceptować przy następnym logowaniu; o Polityce prywatności tylko się powiadamia.",
    isDraft:
      "Ten tekst jest szkicem: prawnik go jeszcze nie zatwierdził. Strona pokazuje baner szkicu. Szkic od razu staje się bieżącą wersją i prosi każdego, kto zaakceptował dokument, o ponowną akceptację, więc publikuj szkice tylko dla dokumentów, których nikt jeszcze nie zaakceptował.",
    submit: "Opublikuj nową wersję",
  },
  overview: {
    manage: "Zarządzaj dokumentami prawnymi",
    version: (version: number) => `Wersja ${version}`,
  },
} satisfies Translation<typeof en>;
