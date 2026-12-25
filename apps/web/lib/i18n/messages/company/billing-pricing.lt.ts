import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-pricing";

export default {
  from: (price: string) => `Nuo ${price}`,
  thenPrice: (price: string, per: string) => `Vėliau ${price} ${per} be PVM.`,
  limits: {
    activeJobs: (count: number) => `Aktyvūs darbo skelbimai: ${formatCount(count, "lt")}`,
    members: (count: number) => `Komandos nariai: ${formatCount(count, "lt")}`,
    activeRequirements: (count: number) => `Aktyvūs darbo jėgos poreikiai: ${formatCount(count, "lt")}`,
    partnerInvitations: (count: number) => `Partnerių kvietimai vienam poreikiui: ${formatCount(count, "lt")}`,
    markets: (count: number) => `Aptarnaujamos šalys: ${formatCount(count, "lt")}`,
    unlimitedMarkets: "Aptarnaujamos šalys: neribotai",
    occupations: (count: number) => `Profesijos: ${formatCount(count, "lt")}`,
    unlimitedOccupations: "Profesijos: neribotai",
    workforceListings: (count: number) => `Darbo jėgos skelbimai: ${formatCount(count, "lt")}`,
    unlimitedWorkforceListings: "Darbo jėgos skelbimai: neribotai",
    jobOrderResponses: (count: number) => `Atsakymai į darbo užsakymus per mėnesį: ${formatCount(count, "lt")}`,
    unlimitedJobOrderResponses: "Atsakymai į darbo užsakymus per mėnesį: neribotai",
    workforceRequestResponses: (count: number) => `Atsakymai į darbo jėgos užklausas per mėnesį: ${formatCount(count, "lt")}`,
    unlimitedWorkforceRequestResponses: "Atsakymai į darbo jėgos užklausas per mėnesį: neribotai",
    candidateSubmissions: (count: number) => `Kandidatų pateikimai per mėnesį: ${formatCount(count, "lt")}`,
    unlimitedCandidateSubmissions: "Kandidatų pateikimai per mėnesį: neribotai",
  },
  features: {
    shortlisting: "Kandidatų įtraukimas į atrinktųjų sąrašą",
    csv_export: "Kandidatų sąrašo eksportas CSV formatu",
    advanced_partner_search: "Išplėstiniai partnerių paieškos filtrai",
    available_workforce_search: "Laisvos darbo jėgos paieška",
    chara_match: "CHARA Match",
    job_order_access: "Prieiga prie darbo užsakymų",
    employer_discovery: "Darbdavių paieška pagal paskirties šalį ir sektorių",
    advanced_employer_discovery: "Darbdavių paieška pagal profesiją ir dydį, su išsaugotomis paieškomis",
  },
  contactSales: (plan: string) => `Susisiekti su pardavimų komanda dėl plano „${plan}“`,
  signUpFor: (plan: string) => `Užsiregistruoti planui „${plan}“`,
  choose: (plan: string) => `Pasirinkti planą „${plan}“`,
  plansForCompanies: "Planai skirti įmonėms. Darbuotojai niekada nemoka.",
  plansForEmployers: "Planai skirti darbdaviams. Darbuotojai niekada nemoka.",
  ownerManages: "Jūsų organizacijos planą tvarko savininkas arba administratorius.",
  finishSetup: "Norėdami pasirinkti planą, užbaikite paskyros nustatymą.",
  continueSetup: "Tęsti nustatymą",
} satisfies Translation<typeof en>;
