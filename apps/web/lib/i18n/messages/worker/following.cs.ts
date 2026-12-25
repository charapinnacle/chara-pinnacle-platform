import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./following";

export default {
  title: "Sledované společnosti",
  description: "Společnosti, které sledujete, od nejnovějších. Společnosti vidí jen to, kolik lidí je sleduje, nikdy ne kdo.",
  emptyTitle: "Zatím nesledujete žádné společnosti",
  emptyWorker: "Sledujte společnost na její stránce a dozvíte se o jejích nových nabídkách práce.",
  emptyOther: "Sledujte zaměstnavatele na jeho stránce a dozvíte se o jeho nových nabídkách práce, nebo partnera na jeho profilu, abyste ho měli po ruce.",
  findPartners: "Najít náborové partnery",
} satisfies Translation<typeof en>;
