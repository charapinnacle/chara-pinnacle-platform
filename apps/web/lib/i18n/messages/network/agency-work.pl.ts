import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./agency-work";

export default {
  heading: "Zanim skorzystasz tu z agencji pracy tymczasowej",
  source: "Źródło",
  sourceFor: (title: string) => `: ${title} (otwiera się w nowej karcie)`,
  checked: (date: string) => `, sprawdzono ${date}`,
  disclaimer: "Informacje ogólne, nie porada prawna. Zanim podejmiesz decyzję, skonsultuj się z właściwym urzędem lub prawnikiem.",
} satisfies Translation<typeof en>;
