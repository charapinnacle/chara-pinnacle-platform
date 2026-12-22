import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-company-page";

export default {
  failed: "Strona firmy nie została zmieniona",
  live: "Strona twojej firmy jest już widoczna",
  view: "Zobacz stronę firmy",
  off: "Strona twojej firmy jest wyłączona",
  offDescription: "Strony ofert pracy pokazują nazwę firmy bez linku.",
  publicPage: "Publiczna strona firmy",
  confirmTitle: "Włączyć publiczną stronę firmy?",
  turnOffAnyTime: "Możesz ją wyłączyć w dowolnym momencie; strona wtedy od razu zniknie.",
  cancel: "Anuluj",
  turnOn: "Włącz",
} satisfies Translation<typeof en>;
