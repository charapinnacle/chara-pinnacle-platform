import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notifications";

export default {
  title: "Oznámení",
  description: "Novinky o vašem účtu a vaší práci na platformě, od nejnovějších.",
  settingsLink: "Nastavení oznámení",
  undeliverableTitle: "Na vaši adresu se nepodařilo doručit e-mail",
  undeliverableBody: "Zkontrolujte, zda je vaše e-mailová adresa správná. Dokud se nezmění, oznámení se zobrazují pouze zde.",
  loadError: "Vaše oznámení se nepodařilo načíst",
  notMarked: "Oznámení nebyla označena jako přečtená",
  markedRead: "Označeno jako přečtené",
  allMarkedRead: "Všechna oznámení označena jako přečtená",
  noMoreOnPage: "Na této stránce už nejsou žádná oznámení",
  backToFirst: "Zpět na první stránku",
  empty: "Zatím žádná oznámení",
  emptyDescription: "Zde se zobrazují novinky o vašem účtu a vaší práci na platformě.",
  unreadOnPage: (count: number) => `Nepřečtená na této stránce: ${formatCount(count, "cs")}`,
  allRead: "Vše na této stránce je přečtené",
  markAllRead: "Označit vše jako přečtené",
  older: "Starší oznámení",
  unread: "Nepřečtené: ",
  markRead: "Označit jako přečtené",
} satisfies Translation<typeof en>;
