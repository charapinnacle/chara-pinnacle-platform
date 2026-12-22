import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-moderation";

export default {
  availabilityListings: "Verfügbarkeitseinträge",
  noListings: "Dieser Partner hat keine Verfügbarkeitseinträge.",
  listingsCaption: "Verfügbarkeitseinträge, veraltete eingeschlossen",
  listingColumns: { occupation: "Beruf", sourceCountry: "Herkunftsland", workers: "Arbeitskräfte", confirmed: "Bestätigt" },
  workers: (available: string, monthly: string, from: string) => `${available} verfügbar, ${monthly} pro Monat, ab ${from}`,
  stale: "Veraltet",
  decisions: "Entscheidungen zu diesem Partner",
  noDecisions: "Zu diesem Partner wurde noch keine Entscheidung getroffen.",
  decisionsCaption: "Entscheidungen zu diesem Partner, neueste zuerst",
  decisionColumns: { time: "Zeit", decision: "Entscheidung", reasons: "Begründung", report: "Meldung" },
  history: {
    content_hidden: "Partnerprofil ausgeblendet",
    content_unhidden: "Partnerprofil wieder angezeigt",
    organization_suspended: "Organisation gesperrt",
    organization_reinstated: "Organisation wieder freigegeben",
  },
  ownFinding: "Eigene Feststellung",
} satisfies Translation<typeof en>;
