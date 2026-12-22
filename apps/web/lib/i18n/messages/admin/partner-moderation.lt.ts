import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-moderation";

export default {
  availabilityListings: "Turimos darbo jėgos skelbimai",
  noListings: "Šis partneris neturi turimos darbo jėgos skelbimų.",
  listingsCaption: "Turimos darbo jėgos skelbimai, įskaitant pasenusius",
  listingColumns: { occupation: "Profesija", sourceCountry: "Kilmės šalis", workers: "Darbuotojai", confirmed: "Patvirtinta" },
  workers: (available: string, monthly: string, from: string) => `Turima: ${available}, per mėnesį: ${monthly}, nuo ${from}`,
  stale: "Pasenęs",
  decisions: "Sprendimai dėl šio partnerio",
  noDecisions: "Dėl šio partnerio sprendimų nepriimta.",
  decisionsCaption: "Sprendimai dėl šio partnerio, naujausi pirmiau",
  decisionColumns: { time: "Laikas", decision: "Sprendimas", reasons: "Motyvai", report: "Pranešimas" },
  history: {
    content_hidden: "Partnerio profilis paslėptas",
    content_unhidden: "Partnerio profilis vėl rodomas",
    organization_suspended: "Organizacija sustabdyta",
    organization_reinstated: "Organizacija atkurta",
  },
  ownFinding: "Pačių nustatyta",
} satisfies Translation<typeof en>;
