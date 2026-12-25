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

function czech(label: string, base = label): LimitTexts {
  const name = label.charAt(0).toLowerCase() + label.slice(1);
  return {
    label,
    noun: (count) => plural("cs", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")}`,
    refused: `${label}: limit vašeho tarifu je vyčerpán.`,
    notIncluded: `${base}: nejsou součástí vašeho tarifu.`,
    notIncludedIn: (plan) => `${base}: nejsou součástí vašeho tarifu ${plan}.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "cs")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

export default {
  limits: {
    active_jobs: czech("Otevřené nabídky práce"),
    members: czech("Členové týmu"),
    markets: czech("Obsluhované země"),
    listed_occupations: czech("Uvedené profese"),
    workforce_listings: czech("Nabídky pracovní síly"),
    candidate_submissions_per_month: czech("Předložení kandidátů tento měsíc", "Předložení kandidátů"),
    messages_per_month: czech("Zprávy tento měsíc", "Zprávy"),
    active_requirements: czech("Otevřené požadavky na pracovní sílu"),
    partner_invitations_per_requirement: czech("Pozvánky"),
  },
  responses: {
    jobOrders: czech("Nabídky na náborové zakázky tento měsíc", "Nabídky na náborové zakázky"),
    workforceRequests: czech("Nabídky na poptávky pracovní síly tento měsíc", "Nabídky na poptávky pracovní síly"),
  },
  items: czech("Položky"),
  genericLimit: "Limit vašeho tarifu je vyčerpán.",
  onPlan: (usage: string, plan: string) => `${usage} ve vašem tarifu ${plan}.`,
  onYourPlan: (usage: string) => `${usage} ve vašem tarifu.`,
  resetsOn: (date: string) => `Počítání začne znovu ${date}.`,
  noLimit: (plan: string) => `${plan} – bez omezení`,
  separator: "; ",
  unlimited: "Neomezeně",
  usedOf: (used: number, limit: number) => `${formatCount(used, "cs")} z ${formatCount(limit, "cs")}`,
  upgradeToAddMore: "<link>Přejděte na vyšší tarif</link> a přidejte další.",
} satisfies Translation<typeof en>;
