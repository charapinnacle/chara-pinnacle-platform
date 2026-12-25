import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspensions";

export default {
  title: "Zawieszenia i przywrócenia",
  intro: "Aby zawiesić lub przywrócić użytkownika albo organizację, otwórz ich stronę z wyszukiwania. To jest rejestr, od najnowszych.",
  buttons: {
    user: { suspend: "Zawieś użytkownika", reinstate: "Przywróć użytkownika" },
    organization: { suspend: "Zawieś organizację", reinstate: "Przywróć organizację" },
  },
  done: {
    user: { suspended: "Konto zostało zawieszone", reinstated: "Konto zostało przywrócone" },
    organization: { suspended: "Organizacja została zawieszona", reinstated: "Organizacja została przywrócona" },
  },
  notSaved: "Zmiana nie została zapisana",
  statement: "Uzasadnienie",
  suspendHint: "Wymagane, od 10 do 2000 znaków. Ta osoba otrzyma powody e-mailem.",
  reinstateHint: "Wymagane, od 10 do 2000 znaków. Powody zostaną wysłane e-mailem.",
  empty: "Nie ma jeszcze zawieszeń ani przywróceń",
  caption: "Zawieszenia i przywrócenia, od najnowszych",
  columns: ["Czas", "Działanie", "Cel", "Powody"],
  actions: {
    account_suspended: "Konto zawieszone",
    account_reinstated: "Konto przywrócone",
    organization_suspended: "Organizacja zawieszona",
    organization_reinstated: "Organizacja przywrócona",
  },
  older: "Pokaż starsze wpisy",
  already: {
    user: { suspended: "To konto jest już zawieszone", active: "To konto jest już aktywne" },
    organization: { suspended: "Ta organizacja jest już zawieszona", active: "Ta organizacja jest już aktywna" },
  },
  reasonLength: "Podaj powód o długości od 10 do 2000 znaków.",
  staffAccount: "To konto ma rolę na platformie. Najpierw administrator platformy musi odebrać tę rolę.",
} satisfies Translation<typeof en>;
