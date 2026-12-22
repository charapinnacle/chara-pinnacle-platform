import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-load-errors";

export default {
  profile: "Profil se nepodařilo načíst",
  recruitment: "Náborové partnery se nepodařilo načíst",
  staffing: "Partnery pro agenturní zaměstnávání se nepodařilo načíst",
} satisfies Translation<typeof en>;
