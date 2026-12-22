import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-analytics";

export default {
  title: "Analytika",
  description: {
    employer: "Jak vaše společnost spolupracuje s partnery v síti: pouze počty, nikdy který partner jednal.",
    partner: "Jak se vaší společnosti daří v síti partnerů: pouze počty, nikdy kdo si zobrazil váš profil nebo jednal.",
  },
  periodLabel: "Období",
  periods: { "7d": "Posledních 7 dní", "30d": "Posledních 30 dní", "90d": "Posledních 90 dní", "12m": "Posledních 12 měsíců" },
  metrics: {
    partner: {
      profile_views: "Zobrazení profilu",
      inquiries: "Přijaté dotazy",
      invitations: "Přijaté pozvánky",
      responses: "Odeslané nabídky",
      selections: "Počet výběrů",
      submissions: "Předložení kandidáti",
      hires: "Najmutí",
    },
    employer: {
      profile_views: "Zobrazení profilu",
      inquiries: "Odeslané dotazy",
      invitations: "Odeslané pozvánky",
      responses: "Přijaté nabídky",
      selections: "Vybraní partneři",
      submissions: "Obdržení kandidáti",
      hires: "Najmutí",
    },
  },
  fewerThan: (threshold: number) => `méně než ${threshold}`,
  comparePlans: "Porovnat tarify",
  notInPlan: {
    title: "Váš tarif nezahrnuje analytiku",
    partner: "Placené tarify počítají zobrazení profilu, pozvánky a nabídky.",
    employer: "Placené tarify počítají pozvánky, které odešlete, nabídky, které obdržíte, a kandidáty, které předloží partneři.",
    ownerCanChange: "Tarif může změnit vlastník nebo správce vaší společnosti.",
  },
  noActivity: {
    title: "Zatím žádná aktivita",
    partner: "Údaje se objeví den poté, co zaměstnavatelé nebo partneři začnou s vaším profilem pracovat.",
    employer: "Údaje se objeví den poté, co pozvete partnery nebo partneři odpoví na vaše požadavky.",
    updateProfile: "Aktualizovat profil",
  },
  downloadCsv: "Stáhnout CSV",
  breakdownsInProfessional: "Rozpis podle země a povolání je součástí tarifu Professional.",
  byCountry: {
    title: "Podle země",
    partner: "Země společnosti, která si zobrazila váš profil nebo s vámi jednala.",
    employer: "Země partnera, který s vámi jednal.",
    rowHeader: "Země",
  },
  byOccupation: {
    title: "Podle povolání",
    description: "Povolání požadavku na pracovní sílu. Požadavek na více povolání se započítá u každého z nich.",
    rowHeader: "Povolání",
  },
  profileViewNote: "Zobrazení profilu se počítá jednou denně za každou společnost. Nikdo nevidí, kdo si váš profil zobrazil.",
  thresholdNote: (threshold: number, fewerThan: string) =>
    `Počet nižší než ${threshold} se zobrazí jako „${fewerThan}“, takže podle něj nelze žádnou společnost rozpoznat.`,
  totals: "Celkem",
  periodRange: (from: string, to: string) => `${from} – ${to}`,
  metric: "Ukazatel",
  count: "Počet",
  nothingToBreakDown: "V tomto období není co rozepsat.",
  exportRefusals: {
    notFound: "Nenalezeno",
    notInPlan: "Váš tarif nezahrnuje export analytiky. Tarif Enterprise ano.",
  },
} satisfies Translation<typeof en>;
