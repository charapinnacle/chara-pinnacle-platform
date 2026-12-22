import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-pricing";

export default {
  from: (price: string) => `Od ${price}`,
  thenPrice: (price: string, per: string) => `Poté ${price} ${per} bez DPH.`,
  limits: {
    activeJobs: (count: number) => `Aktivní nabídky práce: ${formatCount(count, "cs")}`,
    members: (count: number) => `Členové týmu: ${formatCount(count, "cs")}`,
    activeRequirements: (count: number) => `Aktivní požadavky na pracovní sílu: ${formatCount(count, "cs")}`,
    partnerInvitations: (count: number) => `Pozvánky partnerů na jeden požadavek: ${formatCount(count, "cs")}`,
    markets: (count: number) => `Obsluhované země: ${formatCount(count, "cs")}`,
    unlimitedMarkets: "Obsluhované země: bez omezení",
    occupations: (count: number) => `Profese: ${formatCount(count, "cs")}`,
    unlimitedOccupations: "Profese: bez omezení",
    workforceListings: (count: number) => `Nabídky pracovní síly: ${formatCount(count, "cs")}`,
    unlimitedWorkforceListings: "Nabídky pracovní síly: bez omezení",
    jobOrderResponses: (count: number) => `Nabídky na náborové zakázky měsíčně: ${formatCount(count, "cs")}`,
    unlimitedJobOrderResponses: "Nabídky na náborové zakázky měsíčně: bez omezení",
    workforceRequestResponses: (count: number) => `Nabídky na poptávky pracovní síly měsíčně: ${formatCount(count, "cs")}`,
    unlimitedWorkforceRequestResponses: "Nabídky na poptávky pracovní síly měsíčně: bez omezení",
    candidateSubmissions: (count: number) => `Předložení kandidátů měsíčně: ${formatCount(count, "cs")}`,
    unlimitedCandidateSubmissions: "Předložení kandidátů měsíčně: bez omezení",
  },
  features: {
    shortlisting: "Užší výběr uchazečů",
    csv_export: "Export seznamu uchazečů do CSV",
    advanced_partner_search: "Pokročilé filtry hledání partnerů",
    available_workforce_search: "Hledání dostupné pracovní síly",
    chara_match: "CHARA Match",
    job_order_access: "Přístup k náborovým zakázkám",
    employer_discovery: "Hledání zaměstnavatelů podle cílové země a odvětví",
    advanced_employer_discovery: "Hledání zaměstnavatelů podle profese a velikosti, s uloženými hledáními",
  },
  contactSales: (plan: string) => `Kontaktovat obchod ohledně tarifu ${plan}`,
  signUpFor: (plan: string) => `Zaregistrovat se k tarifu ${plan}`,
  choose: (plan: string) => `Vybrat tarif ${plan}`,
  plansForCompanies: "Tarify jsou určeny pro společnosti. Pracovníci nikdy neplatí.",
  plansForEmployers: "Tarify jsou určeny pro zaměstnavatele. Pracovníci nikdy neplatí.",
  ownerManages: "Tarif vaší organizace spravuje vlastník nebo správce.",
  finishSetup: "Chcete-li vybrat tarif, dokončete nastavení účtu.",
  continueSetup: "Pokračovat v nastavení",
} satisfies Translation<typeof en>;
