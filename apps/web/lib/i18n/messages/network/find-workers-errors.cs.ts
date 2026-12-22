import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-errors";

export default {
  workers: "Pracovníky se nepodařilo načíst",
  employers: "Zaměstnavatele se nepodařilo načíst",
  page: "Stránku se nepodařilo načíst",
} satisfies Translation<typeof en>;
