import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspensions";

export default {
  title: "Sperrungen und Wiederherstellungen",
  intro:
    "Öffnen Sie einen Nutzer oder eine Organisation über die Suche, um sie zu sperren oder wiederherzustellen. Dies ist das Protokoll, neueste zuerst.",
  buttons: {
    user: { suspend: "Nutzer sperren", reinstate: "Nutzer wiederherstellen" },
    organization: { suspend: "Organisation sperren", reinstate: "Organisation wiederherstellen" },
  },
  done: {
    user: { suspended: "Das Konto ist gesperrt", reinstated: "Das Konto ist wiederhergestellt" },
    organization: { suspended: "Die Organisation ist gesperrt", reinstated: "Die Organisation ist wiederhergestellt" },
  },
  notSaved: "Die Änderung wurde nicht gespeichert",
  statement: "Begründung",
  suspendHint: "Pflichtfeld, 10 bis 2000 Zeichen. Die Person erhält die Gründe per E-Mail.",
  reinstateHint: "Pflichtfeld, 10 bis 2000 Zeichen. Die Gründe werden per E-Mail versendet.",
  empty: "Noch keine Sperrungen oder Wiederherstellungen",
  caption: "Sperrungen und Wiederherstellungen, neueste zuerst",
  columns: ["Zeit", "Aktion", "Ziel", "Gründe"],
  actions: {
    account_suspended: "Konto gesperrt",
    account_reinstated: "Konto wiederhergestellt",
    organization_suspended: "Organisation gesperrt",
    organization_reinstated: "Organisation wiederhergestellt",
  },
  older: "Ältere Einträge anzeigen",
  already: {
    user: { suspended: "Dieses Konto ist bereits gesperrt", active: "Dieses Konto ist bereits aktiv" },
    organization: { suspended: "Diese Organisation ist bereits gesperrt", active: "Diese Organisation ist bereits aktiv" },
  },
  reasonLength: "Geben Sie einen Grund mit 10 bis 2000 Zeichen an.",
  staffAccount: "Dieses Konto hat eine Plattformrolle. Ein Plattform-Administrator muss die Rolle zuerst entziehen.",
} satisfies Translation<typeof en>;
