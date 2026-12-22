import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./access-log";

export default {
  couldNotLoad: "Nie udało się wczytać dziennika dostępu",
  notLoaded: "Twojego dziennika dostępu nie udało się wczytać",
  retry: "Spróbuj ponownie",
  previousPage: "Poprzednia strona",
  nextPage: "Następna strona",
  page: (page: number) => `Strona ${page}`,
  emptyTitle: "Żadna organizacja nie otworzyła jeszcze twoich dokumentów",
  emptyDescription: "Gdy organizacja otworzy dokument udostępniony przez ciebie w aplikacji, pojawi się on tutaj.",
  formerOrganisation: "Była organizacja",
  deletedDocument: "Usunięty dokument",
  fullProfile: "Twój pełny profil",
  purposes: {
    application_review: "Przegląd aplikacji",
    submission_review: "Zgłoszenie kandydata",
    full_profile: "Pełny profil w wyszukiwarce pracowników",
    full_profile_view: "Pełny profil w wyszukiwarce pracowników",
  },
  caption: "Otwarcia twoich dokumentów przez organizacje, od najnowszych",
  columns: { organisation: "Organizacja", document: "Dokument", dateTime: "Data i godzina", purpose: "Cel" },
  report: "Zgłoszenie",
  reportSuspicious: "Zgłoś podejrzany dostęp",
  reportTarget: (document: string, organisation: string) => `(${document}, ${organisation})`,
} satisfies Translation<typeof en>;
