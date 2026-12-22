import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-load-errors";

export default {
  profile: "Das Profil konnte nicht geladen werden",
  recruitment: "Die Vermittlungspartner konnten nicht geladen werden",
  staffing: "Die Zeitarbeitspartner konnten nicht geladen werden",
} satisfies Translation<typeof en>;
