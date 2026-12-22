import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-labels";

export default {
  companyNotNamed: "Společnost neuvedena",
  fewerThanResponses: (count: number) => `Nabídky: méně než ${formatCount(count, "cs")}`,
  responses: (count: number) =>
    `${formatCount(count, "cs")} ${plural("cs", count, { one: "nabídka", few: "nabídky", many: "nabídky", other: "nabídek" })}`,
  reasons: {
    servedCountryMissing: (country: string) => `Chcete-li tuto náborovou zakázku vidět, přidejte tuto zemi mezi obsluhované země: ${country}.`,
    editCountries: "Upravit obsluhované země",
    occupationMissing: "Chcete-li tuto náborovou zakázku vidět, uveďte jednu z jejích profesí ve svém profilu pracovní síly.",
    editOccupations: "Upravit uvedené profese",
    planRequired: "Náborové zakázky se v plném rozsahu zobrazují v placeném tarifu pro partnery.",
    choosePlan: "Vybrat tarif",
  },
  shown: (count: number) => `Zobrazené náborové zakázky: ${formatCount(count, "cs")}`,
  shownMore: (count: number) => `Zobrazené náborové zakázky: ${formatCount(count, "cs")}, další na následující stránce`,
} satisfies Translation<typeof en>;
