import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-pricing";

export default {
  from: (price: string) => `Od ${price}`,
  thenPrice: (price: string, per: string) => `Następnie ${price} ${per} netto (bez VAT).`,
  limits: {
    activeJobs: (count: number) => `Aktywne oferty pracy: ${formatCount(count, "pl")}`,
    members: (count: number) => `Członkowie zespołu: ${formatCount(count, "pl")}`,
    activeRequirements: (count: number) => `Aktywne zapotrzebowania kadrowe: ${formatCount(count, "pl")}`,
    partnerInvitations: (count: number) => `Zaproszenia partnerów na jedno zapotrzebowanie: ${formatCount(count, "pl")}`,
    markets: (count: number) => `Obsługiwane kraje: ${formatCount(count, "pl")}`,
    unlimitedMarkets: "Obsługiwane kraje: bez limitu",
    occupations: (count: number) => `Zawody: ${formatCount(count, "pl")}`,
    unlimitedOccupations: "Zawody: bez limitu",
    workforceListings: (count: number) => `Ogłoszenia kadrowe: ${formatCount(count, "pl")}`,
    unlimitedWorkforceListings: "Ogłoszenia kadrowe: bez limitu",
    jobOrderResponses: (count: number) => `Odpowiedzi na zlecenia rekrutacyjne miesięcznie: ${formatCount(count, "pl")}`,
    unlimitedJobOrderResponses: "Odpowiedzi na zlecenia rekrutacyjne miesięcznie: bez limitu",
    workforceRequestResponses: (count: number) => `Odpowiedzi na zapytania o pracowników miesięcznie: ${formatCount(count, "pl")}`,
    unlimitedWorkforceRequestResponses: "Odpowiedzi na zapytania o pracowników miesięcznie: bez limitu",
    candidateSubmissions: (count: number) => `Zgłoszenia kandydatów miesięcznie: ${formatCount(count, "pl")}`,
    unlimitedCandidateSubmissions: "Zgłoszenia kandydatów miesięcznie: bez limitu",
  },
  features: {
    shortlisting: "Krótka lista kandydatów",
    csv_export: "Eksport listy kandydatów do pliku CSV",
    advanced_partner_search: "Zaawansowane filtry wyszukiwania partnerów",
    available_workforce_search: "Wyszukiwanie dostępnych pracowników",
    chara_match: "CHARA Match",
    job_order_access: "Dostęp do zleceń rekrutacyjnych",
    employer_discovery: "Wyszukiwanie pracodawców według kraju docelowego i branży",
    advanced_employer_discovery: "Wyszukiwanie pracodawców według zawodu i wielkości, z zapisanymi wyszukiwaniami",
  },
  contactSales: (plan: string) => `Skontaktuj się z działem sprzedaży w sprawie planu ${plan}`,
  signUpFor: (plan: string) => `Zarejestruj się w planie ${plan}`,
  choose: (plan: string) => `Wybierz plan ${plan}`,
  plansForCompanies: "Plany są przeznaczone dla firm. Pracownicy nigdy nie płacą.",
  plansForEmployers: "Plany są przeznaczone dla pracodawców. Pracownicy nigdy nie płacą.",
  ownerManages: "Planem twojej organizacji zarządza właściciel lub administrator.",
  finishSetup: "Dokończ konfigurację konta, aby wybrać plan.",
  continueSetup: "Kontynuuj konfigurację",
} satisfies Translation<typeof en>;
