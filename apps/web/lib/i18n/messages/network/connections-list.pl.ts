import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-list";

export default {
  visitorFollow: "Obserwuj",
  visitorLogInToFollow: "Zaloguj się, aby obserwować",
  toggle: {
    save: {
      on: "Zapisano",
      off: "Zapisz partnera",
      failure: "Zapisani partnerzy nie zostali zmienieni",
      added: (name: string) => `Zapisano: ${name}`,
      removed: (name: string) => `Usunięto z zapisanych partnerów: ${name}`,
    },
    follow: {
      on: "Obserwujesz",
      off: "Obserwuj",
      failure: "Obserwowane firmy nie zostały zmienione",
      added: (name: string) => `Obserwujesz: ${name}`,
      removed: (name: string) => `Już nie obserwujesz: ${name}`,
    },
  },
  rows: {
    saved: {
      remove: "Usuń",
      at: "Zapisano",
      failure: "Nie usunięto partnera",
      removed: (name: string) => `Usunięto z zapisanych partnerów: ${name}`,
    },
    following: {
      remove: "Przestań obserwować",
      at: "Obserwujesz od",
      failure: "Nie udało się przestać obserwować firmy",
      removed: (name: string) => `Już nie obserwujesz: ${name}`,
    },
  },
  nothingMore: "Na tej stronie nie ma nic więcej",
  backToFirst: "Wróć do pierwszej strony",
  nextPage: "Następna strona",
} satisfies Translation<typeof en>;
