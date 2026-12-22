import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved";

export default {
  title: "Zapisane oferty pracy",
  description:
    "Twoja krótka lista, od najnowszych. Oferta, która nie jest już otwarta, jest tu oznaczona i znika z listy jakiś czas po zamknięciu.",
  notRemoved: "Oferta nie została usunięta",
  removed: "Oferta usunięta z zapisanych",
  open: "Otwarta",
  noLongerOpen: "Już nieaktualna",
  applied: "Aplikacja wysłana",
  unavailable: "Ta oferta pracy nie jest już dostępna",
  savedOn: (date: string) => `Zapisano <time>${date}</time>`,
  viewApplication: (title: string) => `Zobacz swoją aplikację<sr>: ${title}</sr>`,
  quickApply: (title: string) => `Szybka aplikacja<sr>: ${title}</sr>`,
  unsave: (title: string) => `Usuń z zapisanych<sr>, oferta: ${title}</sr>`,
  noLongerAvailable: "już niedostępna",
  noMoreOnPage: "Na tej stronie nie ma więcej zapisanych ofert",
  backToFirstPage: "Wróć do pierwszej strony",
  emptyTitle: "Nie masz jeszcze zapisanych ofert",
  emptyDescription: "Zapisz ofertę, aby ją tu mieć.",
  findJobs: "Znajdź pracę",
  nextPage: "Następna strona",
} satisfies Translation<typeof en>;
