import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./page-errors";

export default {
  applications: "Ihre Bewerbungen konnten nicht geladen werden",
  following: "Die Unternehmen, denen Sie folgen, konnten nicht geladen werden",
  apply: "Das Bewerbungsformular konnte nicht geladen werden",
  saved: "Ihre gespeicherten Stellen konnten nicht geladen werden",
} satisfies Translation<typeof en>;
