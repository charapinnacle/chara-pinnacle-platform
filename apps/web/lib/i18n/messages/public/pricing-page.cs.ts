import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./pricing-page";

const B = BRAND_NAME;

export default {
  title: `Vyberte si, jak chcete růst s ${B}`,
  workers: "Pracovníci",
  alwaysFree: "Vždy zdarma",
  workersNeverPay: "Pracovníci nikdy neplatí za vytvoření profilu, hledání nabídek ani podání žádosti.",
  workerFeatures: ["Profil pracovníka", "CHARA Passport", "Hledání práce", "Podávání žádostí", "Ukládání nabídek", "Správa žádostí"],
  createWorkerProfile: "Vytvořit profil pracovníka",
  companies: "Společnosti",
  types: {
    employer: { tab: "Zaměstnavatelé", list: "Tarify pro zaměstnavatele" },
    recruitment_company: { tab: "Náborové společnosti", list: "Tarify pro náborové společnosti" },
    staffing_company: { tab: "Agentury práce", list: "Tarify pro agentury práce" },
  },
  tabsLabel: "Tarify podle typu společnosti",
  unavailableTitle: "Ceník momentálně není k dispozici",
  unavailableText: "Kontaktujte nás kvůli aktuálním tarifům a cenám.",
  startHiring: "Začněte nabírat",
  createCompanyAccount: "Vytvořit firemní účet",
  contactUs: "Kontaktujte nás",
  goodToKnow: "Dobré vědět",
  freeVacancies: (count: number) =>
    `Každý zaměstnavatel zveřejní ${plural("cs", count, {
      one: "svou první nabídku",
      few: `první ${count} nabídky`,
      many: `prvních ${count} nabídky`,
      other: `prvních ${count} nabídek`,
    })} zdarma. Zveřejnění dalších vyžaduje placený tarif.`,
  pricesExcludeVat: "Všechny ceny jsou uvedeny bez DPH.",
  paidPlanNotVerified: "Placený tarif neznamená, že je organizace ověřená, ani neposouvá její nabídky výš ve výsledcích hledání.",
  partnerPlans:
    "Placený tarif neznamená, že je náborová společnost nebo agentura práce ověřená, ani ji neposouvá výš v partnerských adresářích. Tarify pro společnosti mají jedno bezplatné zkušební období pro každou právnickou osobu bez ohledu na typ společnosti.",
  subscriptionTerms: (document: string) => `Podmínky předplatného najdete v dokumentu <link>${document}</link>.`,
} satisfies Translation<typeof en>;
