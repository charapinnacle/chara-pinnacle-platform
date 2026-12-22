import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-moderation";

export default {
  availabilityListings: "Ogłoszenia o dostępnych pracownikach",
  noListings: "Ten partner nie ma ogłoszeń o dostępnych pracownikach.",
  listingsCaption: "Ogłoszenia o dostępnych pracownikach, także nieaktualne",
  listingColumns: { occupation: "Zawód", sourceCountry: "Kraj pochodzenia", workers: "Pracownicy", confirmed: "Potwierdzono" },
  workers: (available: string, monthly: string, from: string) => `Dostępni: ${available}, miesięcznie: ${monthly}, od ${from}`,
  stale: "Nieaktualne",
  decisions: "Decyzje dotyczące tego partnera",
  noDecisions: "Nie podjęto żadnej decyzji dotyczącej tego partnera.",
  decisionsCaption: "Decyzje dotyczące tego partnera, od najnowszych",
  decisionColumns: { time: "Czas", decision: "Decyzja", reasons: "Uzasadnienie", report: "Zgłoszenie" },
  history: {
    content_hidden: "Profil partnera ukryty",
    content_unhidden: "Profil partnera ponownie widoczny",
    organization_suspended: "Organizacja zawieszona",
    organization_reinstated: "Organizacja przywrócona",
  },
  ownFinding: "Własne ustalenia",
} satisfies Translation<typeof en>;
