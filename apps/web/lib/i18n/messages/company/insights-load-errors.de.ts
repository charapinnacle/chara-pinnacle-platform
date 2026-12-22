import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-load-errors";

export default {
  analytics: "Ihre Analysen konnten nicht geladen werden",
  boosts: "Die Hervorhebungen konnten nicht geladen werden",
  matches: "Die Treffer konnten nicht geladen werden",
} satisfies Translation<typeof en>;
