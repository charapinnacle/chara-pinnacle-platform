import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-load-errors";

export default {
  analytics: "Vaši analytiku se nepodařilo načíst",
  boosts: "Zvýraznění se nepodařilo načíst",
  matches: "Shody se nepodařilo načíst",
} satisfies Translation<typeof en>;
