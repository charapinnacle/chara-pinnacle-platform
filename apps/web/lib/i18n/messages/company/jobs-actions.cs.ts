import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  checkValue: "Zkontrolujte tuto hodnotu.",
  notAllowed: "Nemáte oprávnění vytvářet ani upravovat nabídky práce této společnosti.",
  notFound: "Tuto nabídku práce se nepodařilo najít.",
  filled: "Obsazená nabídka práce je konečná a nelze ji změnit.",
  tooManyChanges: "Dnes bylo provedeno příliš mnoho změn. Zkuste to znovu zítra.",
  salaryTerms: "Když zadáte mzdu, vyberte měnu a období výplaty.",
  changedElsewhere: "Tuto nabídku práce změnil někdo jiný, načtěte stránku znovu.",
  changedElsewhereNow: (status: string) => `Tuto nabídku práce změnil někdo jiný, načtěte stránku znovu. Aktuální stav: ${status}.`,
  limitReached: "Dosáhli jste limitu otevřených nabídek ve svém tarifu. Pozastavte nebo uzavřete nabídku, abyste uvolnili místo.",
  allowanceUsed: "Všechny nabídky zdarma ve vašem tarifu jsou už zveřejněné. Chcete-li zveřejnit další, přejděte na vyšší tarif.",
  statusNotAllowed: "Nemáte oprávnění měnit stav této nabídky práce.",
} satisfies Translation<typeof en>;
