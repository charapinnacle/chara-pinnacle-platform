import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-status";

export default {
  failure: "Požadavek se nezměnil",
  heading: "Změna stavu",
  buttons: { publish: "Zveřejnit", reopen: "Znovu otevřít", pause: "Pozastavit", close: "Uzavřít", fill: "Označit jako obsazený" },
  extendBy: (days: number) =>
    `Prodloužit o ${formatCount(days, "cs")} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
  done: {
    reopened: "Požadavek je znovu otevřený",
    paused: "Požadavek je pozastavený",
    extended: "Datum uzávěrky je posunuté",
    filled: "Požadavek je označen jako obsazený",
    published: "Požadavek je zveřejněn",
    closed: "Požadavek je uzavřen",
  },
  notOpened: "Tento požadavek nebyl otevřen.",
  notOpenedMakeRoom: "Tento požadavek nebyl otevřen. Pozastavte nebo uzavřete otevřený požadavek, abyste uvolnili místo.",
  notOpenedFeature: "Tento požadavek nebyl otevřen. Upravte ho tak, aby měl jednu cílovou zemi, nebo <link>přejděte na vyšší tarif</link>.",
  cancel: "Zrušit",
  publishTitle: "Zveřejnit tento požadavek",
  closeTitle: "Uzavřít tento požadavek",
  fillTitle: "Označit tento požadavek jako obsazený?",
  fillBody: "Tento krok je konečný. Obsazený požadavek nelze znovu otevřít ani změnit a partneři už na něj nemohou podávat nabídky.",
  publishFailure: "Požadavek nebyl zveřejněn",
  whoCanSeeIt: "Kdo ho uvidí?",
  visibility: { private: "Jen partneři, které pozvu", job_order_marketplace: "Burza náborových zakázek" },
  visibilityDescriptions: {
    private: "Uvidí ho jen náborové společnosti a agentury práce, které pozvete.",
    job_order_marketplace: "Partneři v katalogu, kteří obsluhují danou zemi a profese, ho uvidí jako náborovou zakázku a mohou podat nabídku.",
  },
  showIdentity: "Zobrazit název naší společnosti",
  showIdentityMeta: "Vypnuto: partneři vidí jen vaše odvětví a zemi, dokud je nepozvete nebo nezařadíte do užšího výběru.",
  closesOn: (date: string, days: number) =>
    `Při dnešním zveřejnění se uzavře ${date}, pokud ho neprodloužíte, a to vždy o ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}.`,
  publishSubmit: "Zveřejnit požadavek",
  closeFailure: "Požadavek nebyl uzavřen",
  closeBody: "Uzavřený požadavek nelze znovu otevřít. Partneři už nemohou podávat nabídky a to, co poslali, zůstane k přečtení.",
  closeLegend: "Proč ho uzavíráte?",
  reasons: {
    filled: { label: "Obsazený", description: "Pracovníky jste našli. Tento krok je konečný." },
    cancelled: { label: "Zrušený", description: "Pracovníky už nepotřebujete. Tento krok je konečný." },
  },
  closeSubmit: "Uzavřít požadavek",
  chooseVisibility: "Vyberte, kdo může tento požadavek vidět.",
  chooseCloseReason: "Vyberte, proč tento požadavek uzavíráte.",
} satisfies Translation<typeof en>;
