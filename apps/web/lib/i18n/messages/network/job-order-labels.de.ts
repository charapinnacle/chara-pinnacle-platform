import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-labels";

export default {
  companyNotNamed: "Unternehmen nicht genannt",
  fewerThanResponses: (count: number) => `Weniger als ${formatCount(count, "de")} Angebote`,
  responses: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Angebot", other: "Angebote" })}`,
  reasons: {
    servedCountryMissing: (country: string) => `Fügen Sie ${country} zu den Ländern hinzu, die Sie bedienen, um diesen Personalauftrag zu sehen.`,
    editCountries: "Bediente Länder bearbeiten",
    occupationMissing: "Nehmen Sie einen der Berufe dieses Personalauftrags in Ihr Personalprofil auf, um ihn zu sehen.",
    editOccupations: "Angegebene Berufe bearbeiten",
    planRequired: "Personalaufträge werden mit einem kostenpflichtigen Partner-Tarif vollständig angezeigt.",
    choosePlan: "Tarif wählen",
  },
  shown: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Personalauftrag", other: "Personalaufträge" })} angezeigt`,
  shownMore: (count: number) =>
    `${formatCount(count, "de")} ${plural("de", count, { one: "Personalauftrag", other: "Personalaufträge" })} angezeigt, weitere auf der nächsten Seite`,
} satisfies Translation<typeof en>;
