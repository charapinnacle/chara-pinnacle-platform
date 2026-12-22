import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspensions";

export default {
  title: "Pozastavení a obnovení",
  intro: "Chcete-li uživatele nebo organizaci pozastavit či obnovit, otevřete je z vyhledávání. Toto je záznam, od nejnovějších.",
  buttons: {
    user: { suspend: "Pozastavit uživatele", reinstate: "Obnovit uživatele" },
    organization: { suspend: "Pozastavit organizaci", reinstate: "Obnovit organizaci" },
  },
  done: {
    user: { suspended: "Účet je pozastaven", reinstated: "Účet je obnoven" },
    organization: { suspended: "Organizace je pozastavena", reinstated: "Organizace je obnovena" },
  },
  notSaved: "Změna nebyla uložena",
  statement: "Odůvodnění",
  suspendHint: "Povinné, 10 až 2000 znaků. Osoba se důvody dozví e-mailem.",
  reinstateHint: "Povinné, 10 až 2000 znaků. Důvody se odešlou e-mailem.",
  empty: "Zatím žádná pozastavení ani obnovení",
  caption: "Pozastavení a obnovení, od nejnovějších",
  columns: ["Čas", "Akce", "Cíl", "Důvody"],
  actions: {
    account_suspended: "Účet pozastaven",
    account_reinstated: "Účet obnoven",
    organization_suspended: "Organizace pozastavena",
    organization_reinstated: "Organizace obnovena",
  },
  older: "Zobrazit starší záznamy",
  already: {
    user: { suspended: "Tento účet je již pozastaven", active: "Tento účet je již aktivní" },
    organization: { suspended: "Tato organizace je již pozastavena", active: "Tato organizace je již aktivní" },
  },
  reasonLength: "Uveďte důvod o délce 10 až 2000 znaků.",
  staffAccount: "Tento účet má roli na platformě. Správce platformy musí roli nejprve odebrat.",
} satisfies Translation<typeof en>;
