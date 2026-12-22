import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-labels";

export default {
  companyNotNamed: "Įmonė nenurodyta",
  fewerThanResponses: (count: number) => `Atsakymų: mažiau nei ${formatCount(count, "lt")}`,
  responses: (count: number) =>
    `${formatCount(count, "lt")} ${plural("lt", count, { one: "atsakymas", few: "atsakymai", many: "atsakymo", other: "atsakymų" })}`,
  reasons: {
    servedCountryMissing: (country: string) => `Kad matytumėte šį darbo užsakymą, įtraukite šią šalį į aptarnaujamų šalių sąrašą: ${country}.`,
    editCountries: "Redaguoti aptarnaujamas šalis",
    occupationMissing: "Kad matytumėte šį darbo užsakymą, įtraukite vieną iš jo profesijų į savo darbo jėgos profilį.",
    editOccupations: "Redaguoti nurodytas profesijas",
    planRequired: "Visa darbo užsakymų informacija rodoma su mokamu partnerio planu.",
    choosePlan: "Pasirinkti planą",
  },
  shown: (count: number) => `Rodoma darbo užsakymų: ${formatCount(count, "lt")}`,
  shownMore: (count: number) => `Rodoma darbo užsakymų: ${formatCount(count, "lt")}, daugiau kitame puslapyje`,
} satisfies Translation<typeof en>;
