import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-load-errors";

export default {
  analytics: "Nepavyko įkelti jūsų analitikos",
  boosts: "Nepavyko įkelti iškėlimų",
  matches: "Nepavyko įkelti atitikmenų",
} satisfies Translation<typeof en>;
