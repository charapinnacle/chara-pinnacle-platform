import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-moderation";

export default {
  availabilityListings: "Nabídky dostupných pracovníků",
  noListings: "Tento partner nemá žádné nabídky dostupných pracovníků.",
  listingsCaption: "Nabídky dostupných pracovníků včetně zastaralých",
  listingColumns: { occupation: "Profese", sourceCountry: "Zdrojová země", workers: "Pracovníci", confirmed: "Potvrzeno" },
  workers: (available: string, monthly: string, from: string) => `K dispozici: ${available}, měsíčně: ${monthly}, od ${from}`,
  stale: "Zastaralé",
  decisions: "Rozhodnutí o tomto partnerovi",
  noDecisions: "O tomto partnerovi zatím nebylo rozhodnuto.",
  decisionsCaption: "Rozhodnutí o tomto partnerovi, nejnovější první",
  decisionColumns: { time: "Čas", decision: "Rozhodnutí", reasons: "Odůvodnění", report: "Nahlášení" },
  history: {
    content_hidden: "Profil partnera skryt",
    content_unhidden: "Profil partnera znovu zobrazen",
    organization_suspended: "Organizace pozastavena",
    organization_reinstated: "Organizace obnovena",
  },
  ownFinding: "Vlastní zjištění",
} satisfies Translation<typeof en>;
