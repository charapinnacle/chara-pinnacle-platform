import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./pricing-page";

const B = BRAND_NAME;

export default {
  title: `Pasirinkite, kaip norite augti su ${B}`,
  workers: "Darbuotojai",
  alwaysFree: "Visada nemokamai",
  workersNeverPay: "Darbuotojai niekada nemoka už profilio sukūrimą, darbo skelbimų paiešką ar paraiškų teikimą.",
  workerFeatures: ["Darbuotojo profilis", "CHARA Passport", "Darbo paieška", "Paraiškų teikimas", "Darbo skelbimų išsaugojimas", "Paraiškų valdymas"],
  createWorkerProfile: "Sukurti darbuotojo profilį",
  companies: "Įmonės",
  types: {
    employer: { tab: "Darbdaviai", list: "Darbdavių planai" },
    recruitment_company: { tab: "Įdarbinimo agentūros", list: "Įdarbinimo agentūrų planai" },
    staffing_company: { tab: "Laikinojo įdarbinimo įmonės", list: "Laikinojo įdarbinimo įmonių planai" },
  },
  tabsLabel: "Planai pagal įmonės tipą",
  unavailableTitle: "Kainos šiuo metu nepasiekiamos",
  unavailableText: "Susisiekite su mumis dėl dabartinių planų ir kainų.",
  startHiring: "Pradėti samdyti",
  createCompanyAccount: "Sukurti įmonės paskyrą",
  contactUs: "Susisiekite su mumis",
  goodToKnow: "Verta žinoti",
  freeVacancies: (count: number) => `Nemokamų darbo skelbimų kiekvienam darbdaviui: ${count}. Norint paskelbti daugiau, reikia mokamo plano.`,
  pricesExcludeVat: "Visos kainos nurodytos be PVM.",
  paidPlanNotVerified: "Mokamas planas nepadaro organizacijos patvirtintos ir nekelia jos darbo skelbimų aukščiau paieškos rezultatuose.",
  partnerPlans:
    "Mokamas planas nepadaro įdarbinimo agentūros ar laikinojo įdarbinimo įmonės patvirtintos ir nekelia jos aukščiau partnerių kataloguose. Įmonių planams taikomas vienas nemokamas bandomasis laikotarpis kiekvienam juridiniam asmeniui, nesvarbu, koks įmonės tipas.",
  subscriptionTerms: (document: string) => `Prenumeratos sąlygos pateiktos dokumente <link>${document}</link>.`,
} satisfies Translation<typeof en>;
