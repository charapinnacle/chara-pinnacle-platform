import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./following";

export default {
  title: "Obserwowane firmy",
  description: "Firmy, które obserwujesz, od najnowszych. Firmy widzą tylko, ile osób je obserwuje, nigdy kto.",
  emptyTitle: "Nie obserwujesz jeszcze żadnych firm",
  emptyWorker: "Obserwuj firmę na jej stronie, aby dowiadywać się o jej nowych ofertach pracy.",
  emptyOther: "Obserwuj pracodawcę na jego stronie, aby dowiadywać się o jego nowych ofertach, albo partnera na jego profilu, aby mieć go pod ręką.",
  findPartners: "Znajdź partnerów rekrutacyjnych",
} satisfies Translation<typeof en>;
