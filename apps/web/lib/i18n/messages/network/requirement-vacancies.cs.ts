import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-vacancies";

export default {
  button: "Vytvořit nabídky práce pro přímé žádosti",
  failure: "Nabídky práce nebyly vytvořeny",
  created: (count: number) => `Vytvořené koncepty nabídek práce: ${formatCount(count, "cs")}. Každý zkontrolujte a zveřejněte.`,
  askTitle: "Vytvořit další nabídky práce?",
  more: (linked: number, occupations: number) =>
    `Tento požadavek už má propojené nabídky práce: ${formatCount(linked, "cs")}. Přibudou koncepty nabídek: ${formatCount(occupations, "cs")}, jeden na každou profesi.`,
  cancel: "Zrušit",
  create: "Vytvořit nabídky práce",
} satisfies Translation<typeof en>;
