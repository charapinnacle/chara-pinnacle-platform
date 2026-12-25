import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-limits";

// The texts of one plan limit: its label, the counted noun, the usage, the refusal at the limit, the line of a limit of 0,
// and the comparison with the higher plans.
type LimitTexts = {
  label: string;
  noun: (count: number) => string;
  usage: (used: number, limit: number) => string;
  refused: string;
  notIncluded: string;
  notIncludedIn: (plan: string) => string;
  includes: (plan: string, value: number) => string;
  comparison: (parts: string) => string;
};

// The other languages name the limit as a label before the figures ("Aptarnaujamos šalys: 2 iš 3"), so that no counted
// noun changes its case inside a sentence. name is the label as it reads after a colon.
function lithuanian(label: string, base = label): LimitTexts {
  const name = label.charAt(0).toLowerCase() + label.slice(1);
  return {
    label,
    noun: (count) => plural("lt", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
    refused: `${label}: pasiektas jūsų plano limitas.`,
    notIncluded: `${base}: neįeina į jūsų planą.`,
    notIncludedIn: (plan) => `${base}: neįeina į jūsų planą „${plan}“.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "lt")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

export default {
  limits: {
    active_jobs: lithuanian("Atviri darbo skelbimai"),
    members: lithuanian("Komandos nariai"),
    markets: lithuanian("Aptarnaujamos šalys"),
    listed_occupations: lithuanian("Nurodytos profesijos"),
    workforce_listings: lithuanian("Darbo jėgos skelbimai"),
    candidate_submissions_per_month: lithuanian("Kandidatų pateikimai šį mėnesį", "Kandidatų pateikimai"),
    messages_per_month: lithuanian("Žinutės šį mėnesį", "Žinutės"),
    active_requirements: lithuanian("Atviri darbo jėgos poreikiai"),
    partner_invitations_per_requirement: lithuanian("Kvietimai"),
  },
  responses: {
    jobOrders: lithuanian("Atsakymai į darbo užsakymus šį mėnesį", "Atsakymai į darbo užsakymus"),
    workforceRequests: lithuanian("Atsakymai į darbo jėgos užklausas šį mėnesį", "Atsakymai į darbo jėgos užklausas"),
  },
  items: lithuanian("Elementai"),
  genericLimit: "Pasiektas jūsų plano limitas.",
  onPlan: (usage: string, plan: string) => `${usage} pagal jūsų planą „${plan}“.`,
  onYourPlan: (usage: string) => `${usage} pagal jūsų planą.`,
  resetsOn: (date: string) => `Skaičiavimas prasidės iš naujo ${date}.`,
  noLimit: (plan: string) => `${plan} – be apribojimų`,
  separator: "; ",
  unlimited: "Neribota",
  usedOf: (used: number, limit: number) => `${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
  upgradeToAddMore: "<link>Pasirinkite aukštesnį planą</link>, kad galėtumėte pridėti daugiau.",
} satisfies Translation<typeof en>;
