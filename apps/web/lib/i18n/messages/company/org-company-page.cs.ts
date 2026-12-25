import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-company-page";

export default {
  failed: "Stránka společnosti nebyla změněna",
  live: "Stránka vaší společnosti je zveřejněna",
  view: "Zobrazit stránku společnosti",
  off: "Stránka vaší společnosti je vypnutá",
  offDescription: "Stránky nabídek práce zobrazují název vaší společnosti bez odkazu.",
  publicPage: "Veřejná stránka společnosti",
  confirmTitle: "Zapnout veřejnou stránku společnosti?",
  turnOffAnyTime: "Kdykoli ji můžete vypnout; stránka pak okamžitě zmizí.",
  cancel: "Zrušit",
  turnOn: "Zapnout",
} satisfies Translation<typeof en>;
