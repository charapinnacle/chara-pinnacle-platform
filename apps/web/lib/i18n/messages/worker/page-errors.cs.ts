import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./page-errors";

export default {
  applications: "Vaše žádosti se nepodařilo načíst",
  following: "Sledované společnosti se nepodařilo načíst",
  apply: "Formulář žádosti se nepodařilo načíst",
  saved: "Uložené nabídky práce se nepodařilo načíst",
} satisfies Translation<typeof en>;
