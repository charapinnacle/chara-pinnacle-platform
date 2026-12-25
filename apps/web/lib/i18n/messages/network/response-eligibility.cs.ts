import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-eligibility";

export default {
  heading: "Můžete podat nabídku?",
  responded: "Vaše společnost na tuto náborovou zakázku podala nabídku.",
  seeResponse: "Zobrazit vaši nabídku",
  canRespondUsage: (used: number, limit: number) =>
    `Můžete podat nabídku: tento měsíc využito ${formatCount(used, "cs")} z ${formatCount(limit, "cs")} ${plural("cs", limit, { one: "nabídky", few: "nabídek", many: "nabídky", other: "nabídek" })}`,
  canRespond: "Na tuto náborovou zakázku můžete podat nabídku.",
  offerUpTo: (count: number) =>
    `Můžete nabídnout až ${formatCount(count, "cs")} ${plural("cs", count, { one: "pracovníka", few: "pracovníky", many: "pracovníka", other: "pracovníků" })}.`,
  respond: "Podat nabídku",
  usedThisMonth: (used: number, limit: number) =>
    `Tento měsíc jste využili ${formatCount(used, "cs")} z ${formatCount(limit, "cs")} ${plural("cs", limit, { one: "nabídky", few: "nabídek", many: "nabídky", other: "nabídek" })}.`,
  countRestarts: (date: string) => `Počítání začne znovu ${date}.`,
  commitmentOwner: "Než bude vaše společnost moci podávat nabídky, musí její vlastník přijmout závazek „platí zaměstnavatel“.",
  plan: "Podávání nabídek na náborové zakázky vyžaduje placený tarif pro partnery.",
  choosePlan: "Vybrat tarif",
  ownersChoosePlan: "Tarif vybírají vlastníci a správci vaší společnosti.",
  licence: (country: string) => `K podání nabídky na tuto náborovou zakázku je potřeba licence pro tuto zemi: ${country}.`,
  addLicence: "Přidat licenci",
  ownersAddLicences: "Licence přidávají v profilu pracovní síly vlastníci a správci vaší společnosti.",
  cannotRespond: "Vaše společnost teď nemůže na tuto náborovou zakázku podat nabídku.",
  notOpen: "Na tuto náborovou zakázku teď nelze podávat nabídky.",
} satisfies Translation<typeof en>;
