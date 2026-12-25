import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-errors";

export default {
  workers: "Die Arbeitskräfte konnten nicht geladen werden",
  employers: "Die Arbeitgeber konnten nicht geladen werden",
  page: "Die Seite konnte nicht geladen werden",
} satisfies Translation<typeof en>;
